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
   v1.176.1: and for the versions before 1.170. */
(function (GG) {
  'use strict';

  GG.VERSION = '1.189.0';

  GG.CHANGELOG = [
    {
      v: '1.189.0', title: 'Rain, snow, freezing rain or hail?',
      lines: [
        'A new table in the garden: a little weather window on a stand, with a cloud over a tiny puddle and a patch of snow.',
        'Each day three cards come up, like air that is cold all the way down, frosty graupel, icy roads or a ball of ice as big as a golf ball. Say whether it is rain, snow, freezing rain or hail, then watch it fall, and see where the air is above or below freezing on the way down.'
      ]
    },
    {
      v: '1.188.1', title: 'A tidier notebook, part two',
      lines: [
        'The Earth and space part of your science notebook had grown to 25 pages, far more than any other part.',
        'Now it is three parts: Rocks and the land, Rivers and oceans, and Space. The layers of the sky have moved to Weather and ice. Every page is still there, and the quiz of the day, which takes its three questions from different parts, has more parts to choose from.'
      ]
    },
    {
      v: '1.188.0', title: 'Spiral, elliptical or irregular?',
      lines: [
        'A new table in the garden: a little star chart on a stand, a dark blue board with a tiny spiral of stars on it.',
        'Each day three cards come up, like our own Milky Way, the giant galaxy Messier 87, the Magellanic Clouds or a galaxy pulled out of shape. Say whether it is a spiral, an elliptical or an irregular galaxy, then watch it turn, glow or twinkle, and see what that kind looks like.'
      ]
    },
    {
      v: '1.187.1', title: 'The notebook opens sooner',
      lines: [
        'Your science notebook has 115 pages now, with over 900 facts, and it wrote every one of them out each time it opened, even with every page shut.',
        'Now a page\u2019s facts are written out the first time you open that page, and the notebook keeps its pages between visits until a new one is added. It opens about twice as fast the first time and much faster after that. Every page reads just as before.'
      ]
    },
    {
      v: '1.187.0', title: 'Spring tide or neap tide?',
      lines: [
        'A new table in the garden: a little tide post standing in a dish of water, with a pale Moon on a wire above it.',
        'Each day three cards come up, like a full moon, a half moon rising at midnight, an eclipse day or rock pools left by a very low tide. Say whether it brings a spring tide or a neap tide, then watch the sea rise and fall on the shore, far or only a little, and see from far above where the Sun and the Moon are pulling.'
      ]
    },
    {
      v: '1.186.1', title: 'The bee hotel rests in winter',
      lines: [
        'Bees were moving into the bee hotel even with deep snow on the ground. Real bees that live alone nest in spring and summer, and their young spend the winter in the sealed tunnels, as the hotel\u2019s own notes say.',
        'Now, in December, January and February (the months that bring snow to the garden), nobody moves in, nobody builds, and young ones that are ready wait inside until March. The first time you pass by in winter, a note says why it is quiet. You can still swap in fresh tunnels.'
      ]
    },
    {
      v: '1.186.0', title: 'Who carries the pollen?',
      lines: [
        'A new table in the garden: a little box of flowers on a stand, with a red flower, a yellow one and a tuft of grass.',
        'Each day three cards come up, like grass flowers, a pale flower with a sweet smell at night, a red tube with no smell or the giant saguaro cactus. Say whether the wind, insects, birds or bats carry its pollen, then watch a gust of pollen blow by, or a bee, a butterfly, a moth, a hummingbird or a bat come to the flower.'
      ]
    },
    {
      v: '1.185.1', title: 'The Decoration Box opens sooner',
      lines: [
        'The Decoration Box drew all 134 of its little pictures before it showed anything, which took about a quarter of a second, and drew every one of them again each time something was bought. Now the first pictures are drawn at once and the rest a few at a time just after, so it opens about ten times sooner.',
        'Buying something no longer draws the pictures again, because only the words under them change: that went from about a quarter of a second to a hundredth. The pictures look exactly as before.'
      ]
    },
    {
      v: '1.185.0', title: 'Soft, medium or hard?',
      lines: [
        'A new table in the garden: a little kit for scratch-testing minerals, with a glass plate and three coloured pieces.',
        'Each day three cards come up, like talc, purple fluorite, quartz or diamond. Say whether it is soft (a fingernail scratches it), medium (a knife blade scratches it) or hard (it scratches glass), then watch the scratch test and see where it sits on Mohs scale, from 1 to 10.'
      ]
    },
    {
      v: '1.184.1', title: 'Words that fit, part two',
      lines: [
        'Every card on every table was drawn once more, before, during and after its answer, to look for words squeezed narrow to fit their space. Out of more than 1,300 pictures, three still had squashed words: the river\u2019s mouth (\u201cWhere it joins the sea\u201d), the name on the Alaska glacier card, and North American Plate on the Iceland card. All three now fit.'
      ]
    },
    {
      v: '1.184.0', title: 'Which phase of the Moon?',
      lines: [
        'A new table in the garden: a little dark blue board with a crescent, a half and a full Moon on it.',
        'Each day three cards come up, like a thin curve of Moon before sunrise, a Moon that rises at midday, a nearly round Moon or one that is up all night. Say whether it is a new moon, a crescent, a quarter, a gibbous or a full moon, then watch from far above to see where the Moon is on its way round Earth.'
      ]
    },
    {
      v: '1.183.1', title: 'Signs you can read',
      lines: [
        'The wooden signs round the garden, like Home, Pond and Dog\u2019s Paradise, had very small words, hard to read on a phone. The words are now about half as big again, and each board grows wider to fit them.',
        'The name on the sign by each habitat\u2019s gate is bigger too. A long name still gets smaller to fit the fence, as before.'
      ]
    },
    {
      v: '1.183.0', title: 'Solar or lunar eclipse?',
      lines: [
        'A new table in the garden: a little model of the Sun, the Moon and Earth on wires.',
        'Each day three cards come up, like the sky going dark in the middle of the day, a ring of Sun round the Moon, a coppery red Moon or special glasses. Say whether it is about a solar eclipse or a lunar eclipse, then watch the picture come alive and see why.'
      ]
    },
    {
      v: '1.182.1', title: 'Words that fit',
      lines: [
        'On twelve of the tables, the little line under each answer in the key was too long for its space, so the letters were squashed together to fit. Thirty of those lines are now shorter, like \u201cA bar on a pivot\u201d for a lever and \u201cCold catches warm\u201d for an occluded front, so every letter is its proper width. They still say the same thing.',
        'The Europe card on the continents table is now called \u201cDanube and Rhine\u201d, so its name fits on the card once it has its tick.'
      ]
    },
    {
      v: '1.182.0', title: 'Which kind of metamorphosis?',
      lines: [
        'A new table in the garden: a little board with pictures of an insect growing up.',
        'Each day three cards come up, like a butterfly, a ladybird, a grasshopper or a dragonfly whose young live under water. Say whether it grows up by complete metamorphosis (egg, larva, pupa, adult) or incomplete metamorphosis (egg, nymph, adult), then watch its stages come up one after another.'
      ]
    },
    {
      v: '1.181.1', title: 'Quicker to check where the tables stand',
      lines: [
        'Each table keeps clear of all the tables before it. Whenever any of them became ready, every table used to check every table before it again, which with more than a hundred tables meant over five thousand checks in one go. Now each table only asks the table just before it, which already knows where all the earlier ones stand.',
        'Working out where the tables go on the title takes about a third less time, and checking them all again after a change is about ten times quicker. Every table stands exactly where it did.'
      ]
    },
    {
      v: '1.181.0', title: 'Which kind of plate boundary?',
      lines: [
        'A new table in the garden: a little model of two pieces of Earth\u2019s crust, with a red glowing crack between them.',
        'Each day three cards come up, like a ridge under the Atlantic, the highest mountains being pushed up, the deepest trench in the ocean or a fence torn in two by an earthquake. Say whether the plates there are pulling apart, pushing together or sliding past each other, then watch the picture come alive.'
      ]
    },
    {
      v: '1.180.1', title: 'A smaller game, part twenty-two',
      lines: [
        'The one-file copy of the game had grown past 4.4 MB with all the new tables. Now most of its lines run on into the next one, and numbers like 0.5 are written .5, so it is about 110 KB smaller (4.48 MB to 4.37 MB). The computer reads exactly the same game from it.',
        'The word Tropic on the desert table\u2019s coast card is a little bigger, like the other words on the cards.'
      ]
    },
    {
      v: '1.180.0', title: 'Which layer of soil?',
      lines: [
        'A new table in the garden: a little model of the ground cut open, with grass on top and the soil\u2019s layers in stripes below.',
        'Each day three cards come up, like fallen leaves, where roots grow, clay building up, broken-up rock or solid rock deep down. Say whether it is the organic layer, topsoil, subsoil, parent material or bedrock, then watch the picture come alive and see where that layer lies.'
      ]
    },
    {
      v: '1.179.1', title: 'The map opens sooner',
      lines: [
        'The first time you opened the map each day, it took about a fifth of a second to colour in the land and water and to find a clear spot for every place name. Now the colours are worked out while the title shows, and each name only looks at the dots close enough to touch it, so the map opens about five times sooner. It looks exactly the same.'
      ]
    },
    {
      v: '1.179.0', title: 'Which kind of weather front?',
      lines: [
        'A new table in the garden: a little weather map board, with a blue line of triangles and a red line of half circles across it.',
        'Each day three cards come up, like cold air pushing in, clouds coming lower before the rain, rain that stays in one place for days or a fast front catching up with a slow one. Say whether it is a cold front, a warm front, a stationary front or an occluded front, then watch the picture come alive.'
      ]
    },
    {
      v: '1.178.1', title: 'Names that never sit on each other',
      lines: [
        'On the map, the names Orchard and Cherry had ended up on top of each other, so you could not read either one. Now a name moves out of the way of another name before it moves out of the way of a dot, and any name still sitting on another one looks again for a clear spot once all the others are in place. No two names on the map overlap now.'
      ]
    },
    {
      v: '1.178.0', title: 'Which kind of desert?',
      lines: [
        'A new table in the garden: a little model of a desert, a sand dune under a hot sun.',
        'Each day three cards come up, like dry winds clearing the clouds, mountains blocking the rain, fog rolling in from a cold sea or cold plains of bare gravel. Say whether it is a trade wind desert, a rain shadow desert, a coastal desert or a polar desert, then watch the picture come alive.'
      ]
    },
    {
      v: '1.177.1', title: 'A smaller game, part twenty-one',
      lines: [
        'Thirty-four tables each had their own copy of the same few lines that choose the day\u2019s three cards. Now they all share one, and every table still picks exactly the same cards on every day.',
        'And the picture frames of 114 tables shared all their styles but the colour, written out again for each one. Now they share them once, and each keeps only its own colour. The style sheet is 14 KB smaller, and every part of every page looks just as it did.'
      ]
    },
    {
      v: '1.177.0', title: 'Which kind of glacier?',
      lines: [
        'A new table in the garden: a little model of a glacier, a tongue of ice between two snowy peaks.',
        'Each day three cards come up, like ice covering Antarctica, a giant tongue of ice, icebergs breaking off into the sea or a fan of ice at the foot of the mountains. Say whether it is an ice sheet, a valley glacier, a tidewater glacier or a piedmont glacier, then watch the picture come alive.'
      ]
    },
    {
      v: '1.176.1', title: 'Less work in dry places',
      lines: [
        'Far from any water, like out in the desert or the woods by the newest tables, the game looked for somewhere to put a fish twice every frame, and tried eighty spots each time. Now, once it finds no water, it waits until you have walked a little way or half a second has gone by. By the pond, the river and the sea the fish are just as they were.',
        'And just as for the older versions, the What\u2019s new card now keeps only the names of versions 1.160 to 1.169, not everything each one said.'
      ]
    },
    {
      v: '1.176.0', title: 'Which kind of coral reef?',
      lines: [
        'A new table in the garden: a little model of a coral reef, a tiny island in a blue dish with a pink ring of coral round it.',
        'Each day three cards come up, like a reef straight from the shore, a lagoon of deep water, a sinking island or a ring of coral with little islands on it. Say whether it is a fringing reef, a barrier reef or an atoll, then watch the picture come alive.'
      ]
    },
    {
      v: '1.175.1', title: 'Easier to tell apart',
      lines: [
        'Out west, two pairs of tables stood close together and looked almost the same: the globe and the Earth layers model, and the sky tower and the ocean zones model. Now the Earth layers model is half a ball cut through, with its layers in rings, the ocean zones model is a wide fish tank with waves on top, and the sky tower has a cloud at its side and a crescent Moon over it.'
      ]
    },
    {
      v: '1.175.0', title: 'Which kind of wetland?',
      lines: [
        'A new table in the garden: a little model of a wetland, with a tiny pond and cattails at its edge.',
        'Each day three cards come up, like cattails and reeds, trees standing in water, a carpet of sphagnum moss or a wetland fed by groundwater. Say whether it is a marsh, a swamp, a bog or a fen, then watch the picture come alive.'
      ]
    },
    {
      v: '1.174.1', title: 'A smaller game, part twenty',
      lines: [
        'Eighty-four of the tables in the garden open the same kind of page, and each of those pages was written out in full in the game\u2019s main file, nearly the same every time. Now that file keeps just the outside of each page, with its title, and the game fills in the rest itself as it starts. The main file is about a third smaller, and every page looks and works exactly as before.'
      ]
    },
    {
      v: '1.174.0', title: 'Which layer of the rainforest?',
      lines: [
        'A new table in the garden: a little model of a rainforest, with a row of green treetops and one tall tree sticking up above them.',
        'Each day three cards come up, like seeds with wings on the wind, leaves with pointed tips, a bright tree frog or fallen leaves breaking down. Say whether it belongs to the emergent layer, the canopy, the understorey or the forest floor, then watch the picture come alive.'
      ]
    },
    {
      v: '1.173.1', title: 'A smaller game, part nineteen',
      lines: [
        'Every table in the garden has the same kind of page, and the look of each part of it, like the buttons, the question and the list of facts, was written out again for every table: about 1,500 copies. Now each one is written once, for all the tables together, so the game\u2019s style sheet is about a quarter smaller. Every page looks exactly the same.',
        'And just as for the older versions, the What\u2019s new card now keeps only the names of versions 1.150 to 1.159, not everything each one said, so there is less for the game to load.'
      ]
    },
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
      lines: []
    },
    {
      v: '1.169.0', title: 'Which kind of energy?',
      lines: []
    },
    {
      v: '1.168.1', title: 'A smaller game, part seventeen',
      lines: []
    },
    {
      v: '1.168.0', title: 'Where is Earth\u2019s water?',
      lines: []
    },
    {
      v: '1.167.1', title: 'Less to do each frame, part three',
      lines: []
    },
    {
      v: '1.167.0', title: 'Which organ?',
      lines: []
    },
    {
      v: '1.166.1', title: 'Less to do each frame, part two',
      lines: []
    },
    {
      v: '1.166.0', title: 'Which continent?',
      lines: []
    },
    {
      v: '1.165.1', title: 'A smaller game, part sixteen',
      lines: []
    },
    {
      v: '1.165.0', title: 'Which orchestra family?',
      lines: []
    },
    {
      v: '1.164.1', title: 'A smaller game, part fifteen',
      lines: []
    },
    {
      v: '1.164.0', title: 'Down through the ocean',
      lines: []
    },
    {
      v: '1.163.1', title: 'No bumps after a quick start',
      lines: []
    },
    {
      v: '1.163.0', title: 'Which kind of bridge?',
      lines: []
    },
    {
      v: '1.162.1', title: 'Less to do each frame',
      lines: []
    },
    {
      v: '1.162.0', title: 'Star, planet or moon?',
      lines: []
    },
    {
      v: '1.161.1', title: 'A smaller game, part fourteen',
      lines: []
    },
    {
      v: '1.161.0', title: 'Inside the Earth',
      lines: []
    },
    {
      v: '1.160.1', title: 'Ready sooner, part five',
      lines: []
    },
    {
      v: '1.160.0', title: 'Renewable or not?',
      lines: []
    },
    {
      v: '1.159.1', title: 'Ready sooner, part four',
      lines: []
    },
    {
      v: '1.159.0', title: 'Which change of state?',
      lines: []
    },
    {
      v: '1.158.1', title: 'A smoother title, part seven',
      lines: []
    },
    {
      v: '1.158.0', title: 'Day, night or dusk?',
      lines: []
    },
    {
      v: '1.157.1', title: 'Smaller and smoother',
      lines: []
    },
    {
      v: '1.157.0', title: 'Which simple machine?',
      lines: []
    },
    {
      v: '1.156.1', title: 'A smaller game, part thirteen',
      lines: []
    },
    {
      v: '1.156.0', title: 'A river\u2019s journey',
      lines: []
    },
    {
      v: '1.155.1', title: 'A smaller game, part twelve',
      lines: []
    },
    {
      v: '1.155.0', title: 'Which sense?',
      lines: []
    },
    {
      v: '1.154.1', title: 'Lighter plant and volcano cards',
      lines: []
    },
    {
      v: '1.154.0', title: 'Inside a volcano',
      lines: []
    },
    {
      v: '1.153.1', title: 'A smaller game, part eleven',
      lines: []
    },
    {
      v: '1.153.0', title: 'Which plant group?',
      lines: []
    },
    {
      v: '1.152.1', title: 'Go from the short list too',
      lines: []
    },
    {
      v: '1.152.0', title: 'Which instrument?',
      lines: []
    },
    {
      v: '1.151.1', title: 'Go there from What\u2019s new',
      lines: []
    },
    {
      v: '1.151.0', title: 'What wore it away?',
      lines: []
    },
    {
      v: '1.150.1', title: 'A smaller game, part ten',
      lines: []
    },
    {
      v: '1.150.0', title: 'How does it help?',
      lines: []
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
