/* v1.20 - Decorating Guin's cottage. David: "add the option to customize the
   decor of your home."

   Five kinds of look (the wallpaper, the floor, the rug, the quilt on her bed
   and the curtains at the window) and a box of things she can put down on the
   floor or hang on the wall. The FIRST option in each look list is the
   cottage exactly as it was before v1.20, so nothing changes until she
   decorates. Prices are in sparkles, the same ones she spends on her tanks.

   Things are sized off Guin at about 45 px to the metre, like the rest of the
   room (see "The cottage is small on purpose" in the build notes):
     fw   footprint width on the floor (px)      fd  footprint depth (px)
     ht   how tall it stands (px)                solid  she walks round it
     wall hangs on the back wall instead (fw x ht is its size there)
   Save.data.home = { wall, floor, rug, quilt, curtain, owned: [...], items: [{id, x, y}] }
   and null means the cottage as it always was. */
(function (GG) {
  'use strict';

  var D = GG.HOME_DECOR = {
    kinds: ['wall', 'floor', 'rug', 'quilt', 'curtain'],
    names: { wall: 'Walls', floor: 'Floor', rug: 'Rug', quilt: 'Bed', curtain: 'Window', item: 'Things' },

    wall: [
      { id: 'cream', name: 'Cream boards', price: 0 },
      { id: 'mint', name: 'Mint green', price: 0, base: '#bfeccf', line: '#aee0c1' },
      { id: 'sky', name: 'Sky blue', price: 20, base: '#b9e2fb', line: '#a6d5f2' },
      { id: 'sunny', name: 'Sunny stripes', price: 30, base: '#fff1a8', stripe: '#ffd766' },
      { id: 'candy', name: 'Candy stripes', price: 30, base: '#ffe0ec', stripe: '#ffb3cd' },
      { id: 'dots', name: 'Polka dots', price: 35, base: '#ffd1e0', dot: '#ffffff' },
      { id: 'flowers', name: 'Flowers', price: 45, base: '#fff6dc' },
      { id: 'stars', name: 'Starry night', price: 50, base: '#3f4fa3', dot: '#ffe36b' },
      { id: 'leaves', name: 'Leafy', price: 40, base: '#e3f6cf' },
      { id: 'gingham', name: 'Gingham', price: 35, base: '#fff7f2', check: 'rgba(240,96,110,0.30)' },
      { id: 'rainbow', name: 'Rainbow', price: 60 },
      { id: 'panel', name: 'Wood panels', price: 40, base: '#b77a4b', line: '#9a6238' }
    ],

    floor: [
      { id: 'honey', name: 'Honey boards', price: 0 },
      { id: 'dark', name: 'Dark boards', price: 25, base: '#8d5a36', line: '#734627' },
      { id: 'pale', name: 'Pale boards', price: 20, base: '#ecd3a8', line: '#dcbd8c' },
      { id: 'checker', name: 'Checker tiles', price: 35, a: '#ffffff', b: '#ff9fb6' },
      { id: 'bluecheck', name: 'Blue tiles', price: 35, a: '#f3fbff', b: '#7fc6ee' },
      { id: 'hex', name: 'Honeycomb tiles', price: 45, a: '#ffd76a', b: '#f5b93a' },
      { id: 'carpet', name: 'Soft carpet', price: 30, base: '#b8a3e8' },
      { id: 'grass', name: 'Grass carpet', price: 40, base: '#86cf6a' },
      { id: 'stone', name: 'Stone flags', price: 35, base: '#c9c3b6' }
    ],

    rug: [
      { id: 'blue', name: 'Blue oval', price: 0 },
      { id: 'none', name: 'No rug', price: 0 },
      { id: 'rag', name: 'Round rag rug', price: 20 },
      { id: 'rainbow', name: 'Rainbow stripes', price: 35 },
      { id: 'flower', name: 'Flower rug', price: 35 },
      { id: 'ladybug', name: 'Ladybird rug', price: 45 },
      { id: 'bee', name: 'Bumblebee rug', price: 45 },
      { id: 'leaf', name: 'Leaf rug', price: 30 },
      { id: 'star', name: 'Star rug', price: 40 }
    ],

    quilt: [
      { id: 'pink', name: 'Pink quilt', price: 0 },
      { id: 'sunny', name: 'Sunshine', price: 15, a: '#ffcf4a', b: '#ffe58c' },
      { id: 'sky', name: 'Sky blue', price: 15, a: '#63b7ee', b: '#94d2f7' },
      { id: 'patch', name: 'Patchwork', price: 30 },
      { id: 'gingham', name: 'Green gingham', price: 25 },
      { id: 'stars', name: 'Starry', price: 30 },
      { id: 'rainbow', name: 'Rainbow', price: 35 },
      { id: 'ladybug', name: 'Ladybird', price: 35 }
    ],

    curtain: [
      { id: 'none', name: 'No curtains', price: 0 },
      { id: 'redcheck', name: 'Red gingham', price: 15, a: '#ef5a64', b: '#ffffff' },
      { id: 'yellow', name: 'Buttercup', price: 15, a: '#ffd23f', b: '#ffe98f' },
      { id: 'pink', name: 'Pink frills', price: 20, a: '#ff8fb4', b: '#ffc2d6' },
      { id: 'starry', name: 'Starry blue', price: 25, a: '#4a64c8', b: '#ffe36b' },
      { id: 'leafy', name: 'Leafy green', price: 20, a: '#5cbf62', b: '#a6e38d' },
      { id: 'lace', name: 'White lace', price: 20, a: '#ffffff', b: '#e8eef7' }
    ],

    /* things to put down (ht ~ real height at 45 px/m) */
    item: [
      { id: 'plant', name: 'Potted plant', price: 0, fw: 26, fd: 12, ht: 38 },
      { id: 'teddy', name: 'Teddy bear', price: 0, fw: 22, fd: 12, ht: 26 },
      { id: 'cushions', name: 'Cushion pile', price: 0, fw: 38, fd: 16, ht: 22 },
      { id: 'fern', name: 'Big fern', price: 15, fw: 34, fd: 14, ht: 48 },
      { id: 'sunflower', name: 'Sunflower', price: 20, fw: 24, fd: 12, ht: 56 },
      { id: 'lamp', name: 'Tall lamp', price: 25, fw: 22, fd: 10, ht: 64, glow: 1 },
      { id: 'starlamp', name: 'Star lamp', price: 30, fw: 20, fd: 10, ht: 30, glow: 1 },
      { id: 'beanbag', name: 'Bean bag', price: 20, fw: 38, fd: 20, ht: 26 },
      { id: 'flowertable', name: 'Table of flowers', price: 25, fw: 30, fd: 14, ht: 40 },
      { id: 'fishbowl', name: 'Fish bowl', price: 35, fw: 22, fd: 12, ht: 44 },
      { id: 'globe', name: 'Globe', price: 30, fw: 22, fd: 12, ht: 44 },   // v1.331.1: it turns (GG.HomeArt.globeLive)
      { id: 'piano', name: 'Toy piano', price: 35, fw: 36, fd: 14, ht: 28 },
      { id: 'stool', name: 'Ladybird stool', price: 10, fw: 20, fd: 12, ht: 16 },
      { id: 'easel', name: 'Painting easel', price: 25, fw: 30, fd: 14, ht: 58 },
      { id: 'toychest', name: 'Toy chest', price: 30, fw: 38, fd: 18, ht: 26, solid: 1 },
      { id: 'gameshelf', name: 'Shelf of games', price: 40, fw: 42, fd: 14, ht: 54, solid: 1 },
      { id: 'rocker', name: 'Rocking chair', price: 45, fw: 30, fd: 22, ht: 44, solid: 1 },
      { id: 'dollhouse', name: 'Doll’s house', price: 50, fw: 44, fd: 20, ht: 42, solid: 1 },
      { id: 'bunting', name: 'Bunting', price: 15, wall: 1, fw: 96, ht: 22 },
      { id: 'poster', name: 'Butterfly poster', price: 20, wall: 1, fw: 34, ht: 44 },
      { id: 'clock', name: 'Cuckoo clock', price: 30, wall: 1, fw: 26, ht: 40 },
      { id: 'rainbowpic', name: 'Rainbow picture', price: 20, wall: 1, fw: 42, ht: 32 },
      { id: 'garland', name: 'Star garland', price: 25, wall: 1, fw: 80, ht: 22 },
      { id: 'mirror', name: 'Round mirror', price: 25, wall: 1, fw: 32, ht: 32 },
      /* v1.315.1: seven more, for a girl whose garden is full of science */
      { id: 'telescope', name: 'Telescope', price: 40, fw: 32, fd: 16, ht: 46 },
      { id: 'microscope', name: 'Microscope', price: 35, fw: 20, fd: 12, ht: 34 },
      { id: 'rockshelf', name: 'Rock and gem shelf', price: 45, fw: 42, fd: 14, ht: 54, solid: 1 },
      { id: 'moonlamp', name: 'Moon lamp', price: 35, fw: 22, fd: 12, ht: 34, glow: 1 },
      { id: 'crabcushion', name: 'Crab cushion', price: 20, fw: 34, fd: 14, ht: 18 },
      { id: 'starmap', name: 'Star map', price: 25, wall: 1, fw: 40, ht: 36 },
      { id: 'fossil', name: 'Fossil shell', price: 30, wall: 1, fw: 30, ht: 30 },
      /* v1.319.1: a tall clock whose hands show the time in the garden and
         whose pendulum swings (drawn live over its case: GG.HomeArt.clockLive) */
      { id: 'grandclock', name: 'Pendulum clock', price: 50, fw: 26, fd: 14, ht: 66, solid: 1 },
      /* v1.322.1: a model of the solar system on a stand, its planets (and
         a little Pluto, far out) going round the Sun (drawn live over its
         stand: GG.HomeArt.orreryLive) */
      { id: 'orrery', name: 'Model solar system', price: 45, fw: 42, fd: 18, ht: 46, solid: 1 },
      /* v1.326.1: a telegraph key on a little desk, which taps out GUIN in
         Morse code, its lamp lighting with each tap (drawn live over the
         desk: GG.HomeArt.telegraphLive) */
      { id: 'telegraph', name: 'Telegraph key', price: 35, fw: 30, fd: 16, ht: 34, solid: 1, fresh: 1 },
      /* v1.327.1: four postcards pinned to the wall, one from each of the
         landmarks board's places: the Grand Canyon, Uluru, Ha Long Bay and
         Mount Fuji */
      { id: 'postcards', name: 'Landmark postcards', price: 20, wall: 1, fw: 46, ht: 34, fresh: 1 },
      /* v1.328.1: a snow globe with a little polar bear inside, standing
         on the ice while the snow falls round it (drawn live over the
         globe: GG.HomeArt.snowGlobeLive) */
      { id: 'snowglobe', name: 'Snow globe', price: 25, fw: 24, fd: 12, ht: 34, fresh: 1 },
      /* v1.332.1: a ship in a bottle on a little stand, its sailing ship
         rocking gently on the waves inside (drawn live over the bottle:
         GG.HomeArt.shipBottleLive) */
      { id: 'shipbottle', name: 'Ship in a bottle', price: 25, fw: 40, fd: 12, ht: 24, fresh: 1 },
      /* v1.333.1: a lava lamp, after the lava landscapes board, whose warm
         blobs rise slowly up the glass and sink again, and which glows at
         night like the other lamps (drawn live over the glass:
         GG.HomeArt.lavaLampLive) */
      { id: 'lavalamp', name: 'Lava lamp', price: 30, fw: 18, fd: 10, ht: 42, glow: 1, fresh: 1 },
      /* v1.334.1: a weather house, after the weather records board: when
         the garden is dry the girl stands out in front of her door, and
         when it rains or snows she goes in and the boy comes out with his
         umbrella (drawn live over the house: GG.HomeArt.weatherHouseLive,
         from GG.Time.rain and GG.Time.snow) */
      { id: 'weatherhouse', name: 'Weather house', price: 30, fw: 30, fd: 12, ht: 44, fresh: 1 },
      /* v1.339.1: a sand timer, after the sand colours board, with pink
         sand like Bermuda's: for a minute its sand runs from the top bulb
         to the bottom, and then it turns over and starts again (drawn live:
         GG.HomeArt.sandTimerLive) */
      { id: 'sandtimer', name: 'Sand timer', price: 25, fw: 18, fd: 10, ht: 40, fresh: 1 },
      /* v1.347.1: a model lighthouse, after the lighthouse board, on a
         little rock, painted with Bodie Island's daymark of broad black and
         white bands, whose lamp keeps Bodie Island's own flash pattern: 5
         seconds on, 5 off, 5 on, then 22.5 off (its tower painted once;
         the lamp drawn live: GG.HomeArt.lighthouseLive) */
      { id: 'lighthouse', name: 'Model lighthouse', price: 30, fw: 22, fd: 14, ht: 54, fresh: 1 },
      /* v1.349.1: a counting frame, after the counting tools board, whose
         beads show the day it is in her garden: the top row hundreds, the
         middle row tens and the bottom row ones, the counted beads pushed
         to the left (its frame painted once; the beads drawn live:
         GG.HomeArt.abacusLive, from GG.Time.day) */
      { id: 'abacus', name: 'Counting frame', price: 25, fw: 46, fd: 12, ht: 40, fresh: 1 },
      /* v1.352.1: after the meteorites board, a polished slice of a
         stony-iron meteorite, its green crystals catching the light */
      { id: 'meteorite', name: 'Meteorite slice', price: 35, fw: 26, fd: 12, ht: 42, fresh: 1 },
      /* v1.354.1: after the drylands board, a little cactus in a pot, which
         flowers on a day it rains in her garden and the day after (its pot
         and stem painted once; the flower drawn live: GG.HomeArt.cactusLive,
         from GG.Time.rain and Save.data.rainDay) */
      { id: 'cactus', name: 'Potted cactus', price: 20, fw: 22, fd: 14, ht: 46, fresh: 1 },
      /* v1.356.1: after the motion board, a wooden cam toy: its handle goes
         round, and a cam inside lifts a wooden bird up and down (its box
         painted once; the cam, the rod, the bird and the handle drawn live:
         GG.HomeArt.camToyLive) */
      { id: 'camtoy', name: 'Wooden cam toy', price: 30, fw: 38, fd: 14, ht: 40, fresh: 1 },
      /* v1.357.1: after the world winds board, a framed map of the Earth's
         wind belts for the wall, with little arrows blowing along them (the
         map painted once; the arrows drawn live: GG.HomeArt.windMapLive) */
      { id: 'windmap', name: 'World winds map', price: 25, wall: 1, fw: 44, ht: 40, fresh: 1 },
      /* v1.358.1: after the number bases board, a binary clock whose two
         rows of lights show the garden's hour and minutes in base 2 (its
         panel painted once; the lit lights drawn live:
         GG.HomeArt.binClockLive, from GG.Time) */
      { id: 'binclock', name: 'Binary clock', price: 30, fw: 34, fd: 12, ht: 32, fresh: 1 },
      /* v1.359.1: after the river loads board, a settling jar of river
         water, sand, silt and clay that turns itself over every so often
         and settles again, the sand first, the silt next and the clay
         last (drawn live: GG.HomeArt.settleJarLive) */
      { id: 'settlejar', name: 'Settling jar', price: 25, fw: 22, fd: 10, ht: 38, fresh: 1 },
      /* v1.360.1: after the spine board, a model spine on a stand, its
         parts in four colours, bending gently from side to side (drawn
         live: GG.HomeArt.spineModelLive) */
      { id: 'spinemodel', name: 'Model spine', price: 25, fw: 20, fd: 12, ht: 50, fresh: 1 },
      /* v1.361.1: after the nature patterns board, a kaleidoscope on a
         stand, with a round picture of what you would see through it, a
         pattern with six mirrored parts that slowly changes as its cell
         turns (drawn live: GG.HomeArt.kaleidoscopeLive) */
      { id: 'kaleidoscope', name: 'Kaleidoscope', price: 30, fw: 26, fd: 12, ht: 48, fresh: 1 },
      /* v1.362.1: after the electric travel board, a toy train set, a
         little electric train running round an oval of track on the floor
         (drawn live: GG.HomeArt.trainSetLive) */
      { id: 'trainset', name: 'Toy train set', price: 30, fw: 60, fd: 26, ht: 28, fresh: 1 },
      /* v1.363.1: after the high peaks board, a mountain height chart for
         the wall, four of the continents' highest mountains to the same
         scale, with a flag that climbs each in turn (its flag drawn live:
         GG.HomeArt.peakChartLive) */
      { id: 'peakchart', name: 'Mountain height chart', price: 25, wall: 1, fw: 48, ht: 40, fresh: 1 },
      /* v1.364.1: after the deep time board, an Earth history clock for the
         wall, its face split into the four eons as big as the time each
         lasted, with a hand that sweeps through them all every 24 seconds
         (its hand drawn live: GG.HomeArt.eonClockLive) */
      { id: 'eonclock', name: 'Earth history clock', price: 25, wall: 1, fw: 40, ht: 44, fresh: 1 },
      /* v1.365.1: after the camel cousins board, a wooden rocking camel, a
         two-humped toy camel on curved rockers that gently rocks to and
         fro (drawn live: GG.HomeArt.rockCamelLive) */
      { id: 'rockcamel', name: 'Rocking camel', price: 30, fw: 50, fd: 14, ht: 40, fresh: 1 },
      /* v1.366.1: after the named winds board, wind chimes for the wall,
         five tubes that swing gently on their strings, the longer ones
         more slowly (drawn live: GG.HomeArt.windChimesLive) */
      { id: 'windchimes', name: 'Wind chimes', price: 20, wall: 1, fw: 30, ht: 50, fresh: 1 },
      /* v1.367.1: after the note lengths board, a metronome whose arm swings
         to the beat, slower as its weight slides up (drawn live:
         GG.HomeArt.metronomeLive) */
      { id: 'metronome', name: 'Metronome', price: 25, fw: 34, fd: 14, ht: 46, fresh: 1 },
      /* v1.368.1: after the friction board, a marble run, its marble rolling
         down four ramps and riding a lift back up (drawn live:
         GG.HomeArt.marbleRunLive) */
      { id: 'marblerun', name: 'Marble run', price: 30, fw: 52, fd: 14, ht: 52, fresh: 1 },
      /* v1.369.1: after the weights board, a balance scale, where sixteen
         ounce weights go on one by one until they balance a pound (drawn
         live: GG.HomeArt.balanceScaleLive) */
      { id: 'balancescale', name: 'Balance scale', price: 25, fw: 52, fd: 14, ht: 50, fresh: 1 },
      /* v1.370.1: after the coast waters board, a tide clock for the wall,
         its hand going round once every 12 hours and 25 minutes of her
         garden's time, from high tide at the top to low tide at the
         bottom, with the sea rising and falling in a little window
         (drawn live: GG.HomeArt.tideClockLive) */
      { id: 'tideclock', name: 'Tide clock', price: 25, wall: 1, fw: 40, ht: 50, fresh: 1 },
      /* v1.371.1: after the circuit parts board, a blinking light kit, its
         capacitor charging slowly through a resistor and then flashing an
         LED, about every 2 seconds (drawn live: GG.HomeArt.blinkerLive) */
      { id: 'blinker', name: 'Blinking light kit', price: 25, fw: 44, fd: 14, ht: 30, fresh: 1 },
      /* v1.372.1: after the maths makers board, a gear drawing set, a little
         toothed wheel rolling round inside a ring of 96 teeth while its pen
         draws 8, 12 or 4 loops (drawn live: GG.HomeArt.gearDrawLive) */
      { id: 'geardraw', name: 'Gear drawing set', price: 25, fw: 40, fd: 14, ht: 50, fresh: 1 },
      /* v1.374.1: after the hiccup or yawn board, model lungs, a clear bottle
         whose rubber sheet is pulled down, so air comes in and fills two
         balloons, 15 times a minute (drawn live: GG.HomeArt.lungModelLive) */
      { id: 'lungmodel', name: 'Model lungs', price: 25, fw: 34, fd: 14, ht: 50, fresh: 1 },
      /* v1.376.1: after the quartz or mica board, a clear crystal of
         calcite on a turning stand: through it one dot looks like two, and
         as it turns one stays and the other goes round it (drawn live:
         GG.HomeArt.iceSparLive) */
      { id: 'icespar', name: 'Iceland spar', price: 25, fw: 34, fd: 14, ht: 32, fresh: 1 },
      /* v1.377.1: after the bronze or brass board, a Newton’s cradle of
         five steel balls: one swings in, and the one at the far end swings
         out; let two go and two swing out (drawn live:
         GG.HomeArt.newtonCradleLive) */
      { id: 'newtoncradle', name: 'Newton’s cradle', price: 25, fw: 66, fd: 14, ht: 42, fresh: 1 },
      /* v1.378.1: after the hematite or bauxite board, a rock tumbler
         whose barrel turns, its stones rounder and shinier each garden week
         (drawn live: GG.HomeArt.rockTumblerLive) */
      { id: 'rocktumbler', name: 'Rock tumbler', price: 25, fw: 44, fd: 16, ht: 42, fresh: 1 },
      /* v1.379.1: after the force finders board, a Galileo thermometer
         whose glass bulbs sink one by one as the cottage warms and float up
         as it cools (drawn live: GG.HomeArt.galileoThermoLive) */
      { id: 'galileothermo', name: 'Galileo thermometer', price: 25, fw: 22, fd: 10, ht: 66, fresh: 1 },
      /* v1.380.1: after the balloon or radar board, a rain radar screen
         for the wall, its beam going round and round, and the garden's rain
         or snow drifting across it in colours for how heavy it is (drawn
         live: GG.HomeArt.rainRadarLive) */
      { id: 'rainradar', name: 'Rain radar screen', price: 25, wall: 1, fw: 40, ht: 44, fresh: 1 },
      /* v1.381.1: after the sky or sunset board, a cyanometer for the wall,
         a ring of blue squares from white to the darkest blue, its needle
         pointing to the one that matches the garden's sky (drawn live:
         GG.HomeArt.cyanometerLive) */
      { id: 'cyanometer', name: 'Cyanometer', price: 25, wall: 1, fw: 40, ht: 44, fresh: 1 },
      /* v1.382.1: after the famous canals board, a model canal lock whose
         little boat goes up through the lock as it fills, and back down as
         it empties (drawn live: GG.HomeArt.canalLockLive) */
      { id: 'canallock', name: 'Model canal lock', price: 25, fw: 72, fd: 16, ht: 40, fresh: 1 },
      /* v1.383.1: after the animal tails board, a seahorse tank whose two
         seahorses hold on to the seagrass with their tails and take turns to
         swim across to another blade (drawn live: GG.HomeArt.seahorseTankLive) */
      { id: 'seahorsetank', name: 'Seahorse tank', price: 25, fw: 52, fd: 16, ht: 50, fresh: 1 },
      /* v1.384.1: after the crow family board, a mobile for the wall with a
         crow, a raven, a magpie and a jay that swing and turn on their
         threads, the raven rolling over now and then (drawn live:
         GG.HomeArt.corvidMobileLive) */
      { id: 'corvidmobile', name: 'Crow family mobile', price: 25, wall: 1, fw: 60, ht: 52, fresh: 1 },
      /* v1.385.1: after the cone slices board, an ellipse board for the wall,
         whose pencil goes round on a string tied to two pins and draws an
         ellipse, rounder each time the pins move closer, and a circle when
         they meet (drawn live: GG.HomeArt.ellipseBoardLive) */
      { id: 'ellipseboard', name: 'Ellipse board', price: 25, wall: 1, fw: 58, ht: 52, fresh: 1 },
      /* v1.386.1: after the sensors board, a night lamp that lights up at
         night when she walks near it, and stays off in the daytime (drawn
         live: GG.HomeArt.sensorLampLive, by GG.HomeArt.sensorLampStep) */
      { id: 'sensorlamp', name: 'Sensor night lamp', price: 25, fw: 20, fd: 10, ht: 30, fresh: 1 },
      /* v1.387.1: after the voice board, a singing bird box whose tiny bird rises and sings */
      { id: 'birdbox', name: 'Singing bird box', price: 25, fw: 32, fd: 12, ht: 48, fresh: 1 },
      /* v1.388.1: after the codes board, four ships' signal flags on a cord that spell G, U, I and N */
      { id: 'signalflags', name: 'Signal flags', price: 25, wall: 1, fw: 70, ht: 36, fresh: 1 },
      /* v1.389.1: after the hill shapes board, a layered hill model whose peg walker hops up to the top */
      { id: 'hillmodel', name: 'Layered hill model', price: 25, fw: 46, fd: 16, ht: 34, fresh: 1 },
      /* v1.390.1: after the star patterns board, a planisphere whose star disc turns with the garden clock */
      { id: 'planisphere', name: 'Planisphere', price: 25, wall: 1, fw: 40, ht: 44, fresh: 1 },
      /* v1.391.1: after the snow crystals board, a frame whose snow crystals fade one into the next */
      { id: 'snowframe', name: 'Snowflake photo frame', price: 25, wall: 1, fw: 34, ht: 40, fresh: 1 },
      /* v1.392.1: after the fibres board, a frame loom whose striped cloth is woven row by row */
      { id: 'loom', name: 'Little weaving loom', price: 25, wall: 1, fw: 38, ht: 50, fresh: 1 },
      /* v1.393.1: after the looking tools board, a pinhole camera box whose screen shows the garden upside down */
      { id: 'pinbox', name: 'Pinhole camera box', price: 25, fw: 46, fd: 16, ht: 38, fresh: 1 },
      /* v1.394.1: after the springs board, a walking spring toy that walks down its little steps, end over end */
      { id: 'walkspring', name: 'Walking spring toy', price: 25, fw: 50, fd: 14, ht: 42, fresh: 1 },
      /* v1.395.1: after the spiny animals board, a wind-up hedgehog toy that walks across its mat, rolls into a ball and rolls back */
      { id: 'windhog', name: 'Wind-up hedgehog', price: 25, fw: 56, fd: 14, ht: 24, fresh: 1 },
      /* v1.396.1: after the horse family board, a toy carousel whose horses go round, rising and falling as if galloping */
      { id: 'carousel', name: 'Toy carousel', price: 25, fw: 50, fd: 16, ht: 54, fresh: 1 },
      /* v1.397.1: after the puzzles board, a sliding picture puzzle for the wall whose tiles slide until the picture comes right */
      { id: 'slidepuzzle', name: 'Sliding picture puzzle', price: 25, wall: 1, fw: 40, ht: 50, fresh: 1 },
      /* v1.399.1: after the electric music board, a record player whose record turns while its arm plays it from the outside edge in */
      { id: 'recordplayer', name: 'Record player', price: 25, fw: 54, fd: 16, ht: 44, fresh: 1 },
      /* v1.400.1: after the ocean currents board, a wave bottle whose water rolls from end to end under clear oil as it rocks */
      { id: 'wavebottle', name: 'Wave bottle', price: 25, fw: 56, fd: 14, ht: 30, fresh: 1 },
      /* v1.401.1: after the drawing tools board, a drawing pantograph for the wall whose pencil draws each shape twice the size */
      { id: 'pantograph', name: 'Drawing pantograph', price: 25, wall: 1, fw: 44, ht: 46, fresh: 1 },
      /* v1.402.1: after the astronomers board, glow-in-the-dark stars for the wall, which glow green at night and fade slowly till morning */
      { id: 'glowstars', name: 'Glow-in-the-dark stars', price: 25, wall: 1, fw: 48, ht: 42, fresh: 1 },
      /* v1.403.1: after the famous caves board, an amethyst geode on a little stand, which turns to show its rough outside and its crystal-lined hollow */
      { id: 'geode', name: 'Amethyst geode', price: 25, fw: 36, fd: 14, ht: 40, fresh: 1 },
      /* v1.404.1: after the mineral powers board, a magnetic field tray, where iron filings show the field round a bar magnet and a little compass goes round it */
      { id: 'magnettray', name: 'Magnetic field tray', price: 25, fw: 46, fd: 20, ht: 32, fresh: 1 },
      /* v1.406.1: after the plant materials board, a bamboo water fountain, whose tube fills from a trickle, tips, pours into a stone basin and swings back with a clack */
      { id: 'bamboofount', name: 'Bamboo water fountain', price: 25, fw: 52, fd: 18, ht: 40, fresh: 1 },
      /* v1.407.1: after the world instruments board, a music box whose turning cylinder's pins pluck the teeth of a steel comb */
      { id: 'musicbox', name: 'Music box', price: 25, fw: 44, fd: 16, ht: 44, fresh: 1 },
      /* v1.408.1: after the spinning things board, a thaumatrope, a disc on two strings with a bare tree on one side and its leaves on the other, which blend into a tree in full leaf as it twirls */
      { id: 'thaumatrope', name: 'Thaumatrope', price: 25, fw: 46, fd: 14, ht: 32, fresh: 1 },
      /* v1.410.1: after the world boats board, a model junk on a stand, whose battened sails are pulled up one panel at a time, held up and let down again */
      { id: 'modeljunk', name: 'Model junk', price: 25, fw: 52, fd: 16, ht: 58, fresh: 1 },
      /* v1.412.1: after the record trees board, a coast redwood sapling in a pot, which grows a little each day for ten days from the day she gets it */
      { id: 'sapling', name: 'Redwood sapling', price: 25, fw: 28, fd: 14, ht: 62, fresh: 1, grows: 10 },
      /* v1.415.1: after the chances board, a bean machine, where beads drop through rows of pegs, bouncing left or right, and pile up into a hump in the slots at the bottom */
      { id: 'beanmachine', name: 'Bean machine', price: 25, fw: 46, fd: 14, ht: 64, fresh: 1 },
      /* v1.417.1: after the knots board, a knotted plant hanger for the wall, a little pot plant held in cords tied in rows of square knots, which sways gently (drawn live: GG.HomeArt.plantHangerLive) */
      { id: 'planthanger', name: 'Knotted plant hanger', price: 25, wall: 1, fw: 48, ht: 70, fresh: 1 },
      /* v1.418.1: after the famous gardens board, a pot of tulips whose flowers open wide in the warm of the day and close up again in the cool of the evening (drawn live: GG.HomeArt.tulipPotLive) */
      { id: 'tulippot', name: 'Pot of tulips', price: 25, fw: 32, fd: 14, ht: 46, fresh: 1 },
      /* v1.420.1: after the chemists board, a periodic table poster for the wall, all 118 elements coloured by block, where a soft light goes through them one by one in order of atomic number (drawn live: GG.HomeArt.ptableLive) */
      { id: 'ptable', name: 'Periodic table poster', price: 25, wall: 1, fw: 58, ht: 44, fresh: 1 },
      /* v1.421.1: after the famous tunnels board, an ant farm, two panes of glass with sand between them, where the ants dig their tunnels a little further each day for ten days from the day she gets it (drawn live: GG.HomeArt.antFarmLive) */
      { id: 'antfarm', name: 'Ant farm', price: 25, fw: 44, fd: 14, ht: 42, fresh: 1, grows: 10 },
      /* v1.422.1: after the navigation board, a ship’s compass, a brass bowl hung in a gimbal ring in a little wooden box, its card floating in liquid; now and then the card swings and settles back on north (drawn live: GG.HomeArt.shipCompassLive) */
      { id: 'shipcompass', name: 'Ship’s compass', price: 25, fw: 32, fd: 14, ht: 24, fresh: 1 },
      /* v1.423.1: after the composers board, a four seasons picture for the wall, a tree on a hill in whatever season it is now, with singing birds in spring, a warm sun in summer, leaves drifting down in autumn and snow falling in winter (drawn live: GG.HomeArt.seasonsPicLive) */
      { id: 'seasonspic', name: 'Four seasons picture', price: 25, wall: 1, fw: 48, ht: 40, fresh: 1 },
      /* v1.425.1: after the painters board, a dot painting for the wall, all tiny dots of colour, painted a little more each day for ten days from the day she gets it (drawn live: GG.HomeArt.dotPicLive) */
      { id: 'dotpic', name: 'Dot painting', price: 25, wall: 1, fw: 48, ht: 40, fresh: 1, grows: 10 },
      /* v1.427.1: after the bits and bytes board, a little sign that spells out her name in lights, a letter at a time, each with its byte in a row of eight lights (drawn live: GG.HomeArt.nameLightsLive) */
      { id: 'namelights', name: 'Name in lights', price: 25, wall: 1, fw: 56, ht: 40, fresh: 1 },
      /* v1.429.1: after the famous aircraft board, a model of the Wright Flyer on a little wooden stand, whose two propellers now and then spin up, turning opposite ways, and slow down again (drawn live: GG.HomeArt.modelFlyerLive) */
      { id: 'modelflyer', name: 'Model Wright Flyer', price: 25, fw: 56, fd: 16, ht: 42, fresh: 1 },
      /* v1.430.1: after the famous ships board, a ship’s bell for the wall, which keeps ship’s time by the garden clock: at every half hour it strikes a bell for each half hour of the watch, up to eight bells, in pairs (drawn live: GG.HomeArt.shipBellLive) */
      { id: 'shipbell', name: 'Ship’s bell', price: 25, wall: 1, fw: 38, ht: 46, fresh: 1 },
      /* v1.431.1: after the famous astronauts board, a model of the Moon landing on a little wooden plinth, whose tiny astronaut now and then climbs down the Eagle’s ladder and walks out across the dust (drawn live: GG.HomeArt.moonLanderLive) */
      { id: 'moonlander', name: 'Model Moon landing', price: 25, fw: 58, fd: 16, ht: 46, fresh: 1 },
      /* v1.432.1: after the plants that move board, a potted Mimosa, the sensitive plant, whose leaves fold shut when she comes close, and in the dark (drawn live: GG.HomeArt.mimosaPotLive) */
      { id: 'mimosapot', name: 'Potted Mimosa', price: 20, fw: 42, fd: 14, ht: 46, fresh: 1 },
      /* v1.433.1: after the invented materials board, a little cork board for the wall, with a yellow sticky note on it for each thing she has done that day, up to twelve, clear again each morning (drawn live: GG.HomeArt.noteBoardLive) */
      { id: 'noteboard', name: 'Sticky note board', price: 20, wall: 1, fw: 64, ht: 46, fresh: 1 },
      /* v1.434.1: after the Platonic solids board, all five Platonic solids on a little wooden shelf for the wall, each turning slowly at its own pace (drawn live: GG.HomeArt.solidShelfLive) */
      { id: 'solidshelf', name: 'Platonic solids shelf', price: 25, wall: 1, fw: 74, ht: 24, fresh: 1 },
      /* v1.435.1: after the static machines board, a plasma ball whose tendrils of light wander, and reach out towards her when she comes close (drawn live: GG.HomeArt.plasmaBallLive) */
      { id: 'plasmaball', name: 'Plasma ball', price: 20, fw: 30, fd: 12, ht: 46, glow: 1, fresh: 1 },
      /* v1.436.1: after the parrots board, a play stand with a tame budgerigar that hops along its perch, rings its bell and turns to look at her (drawn live: GG.HomeArt.budgieStandLive) */
      { id: 'budgiestand', name: 'Budgie play stand', price: 25, fw: 34, fd: 12, ht: 58, fresh: 1 },
      /* v1.437.1: after the nerve cells board, a fibre optic lamp whose strands branch out like dendrites, with coloured lights at their tips that drift round the rainbow and shine brighter when she comes close (drawn live: GG.HomeArt.fibreLampLive) */
      { id: 'fibrelamp', name: 'Fibre optic lamp', price: 20, fw: 38, fd: 12, ht: 48, glow: 1, fresh: 1 },
      /* v1.438.1: after the rock marks board, a little rock garden whose rake draws fresh ripples in the sand when she comes close (drawn live: GG.HomeArt.rockGardenLive) */
      { id: 'rockgarden', name: 'Little rock garden', price: 25, fw: 44, fd: 16, ht: 28, fresh: 1 },
      /* v1.439.1: after the frozen ground board, a northern lights lamp whose curtains of green and purple light ripple above it, brighter at night and when she comes close (drawn live: GG.HomeArt.northLampLive) */
      { id: 'northlamp', name: 'Northern lights lamp', price: 25, fw: 40, fd: 14, ht: 58, glow: 1, fresh: 1 },
      /* v1.440.1: after the unusual clouds board, a rain cloud planter whose little cloud gives its plant a shower when she comes close (drawn live: GG.HomeArt.rainCloudLive) */
      { id: 'raincloud', name: 'Rain cloud planter', price: 25, fw: 30, fd: 12, ht: 56, fresh: 1 },
      /* v1.441.1: after the logic gates board, a two-switch lamp wired like an AND gate, whose switches flick when she comes close (drawn live: GG.HomeArt.twoLampLive) */
      { id: 'twolamp', name: 'Two-switch lamp', price: 25, fw: 36, fd: 12, ht: 44, fresh: 1 },
      /* v1.442.1: after the surprising rocks board, a crystal jar whose seed crystal grows a little bigger each day for seven days from the day she gets it (drawn live: GG.HomeArt.crystalJarLive) */
      { id: 'crystaljar', name: 'Crystal jar', price: 25, fw: 32, fd: 12, ht: 38, fresh: 1, grows: 7 },
      /* v1.443.1: after the keeping count board, a counting rods tray whose bamboo rods show, as rod numerals, how many bugs she has caught (drawn live: GG.HomeArt.countRodsLive) */
      { id: 'countrods', name: 'Counting rods tray', price: 25, fw: 44, fd: 12, ht: 34, fresh: 1 },
      /* v1.444.1: after the weather wonders board, a rainstick on a little post that turns over when she comes close (drawn live: GG.HomeArt.rainstickLive) */
      { id: 'rainstick', name: 'Rainstick', price: 25, fw: 40, fd: 10, ht: 50, fresh: 1 },
      /* v1.447.1: after the poems board, a haiku scroll for the wall, with a little painting of the season it is now and three lines of poem; each garden day, the first time she walks up to it, a note shows the day's haiku (drawn live: GG.HomeArt.haikuScrollLive; the note: GG.House.haikuUpdate) */
      { id: 'haikuscroll', name: 'Haiku scroll', price: 25, wall: 1, fw: 32, ht: 60, fresh: 1 },
      /* v1.448.1: after the craters board, a crater tray of fine grey sand, where three glass marbles drop one by one when she comes close, each leaving a crater with a rim and rays (drawn live: GG.HomeArt.craterTrayLive) */
      { id: 'cratertray', name: 'Crater tray', price: 25, fw: 44, fd: 14, ht: 40, fresh: 1 },
      /* v1.449.1: after the paints board, a paint box of watercolours, whose brush paints three see-through washes onto the paper in its lid when she comes close, making new colours where they cross (drawn live: GG.HomeArt.paintBoxLive) */
      { id: 'paintbox', name: 'Paint box', price: 25, fw: 40, fd: 14, ht: 44, fresh: 1 },
      /* v1.452.1: after the deltas board, a delta tray of sand sloping down to a pool, where a stream runs from its tank when she comes close and builds a little delta into the pool (drawn live: GG.HomeArt.deltaTrayLive) */
      { id: 'deltatray', name: 'Delta tray', price: 25, fw: 48, fd: 14, ht: 30, fresh: 1 },
      /* v1.453.1: after the rings board, a Saturn lamp, a glowing banded ball with a ring round it, whose ring tilts shut until it is edge on and almost vanishes, then open again, when she comes close (drawn live: GG.HomeArt.saturnLampLive) */
      { id: 'saturnlamp', name: 'Saturn lamp', price: 25, fw: 40, fd: 14, ht: 40, fresh: 1 },
      /* v1.454.1: after the printing board, a little letterpress that prints three cards, each with a star on it, one by one, when she comes close (drawn live: GG.HomeArt.letterpressLive) */
      { id: 'letterpress', name: 'Little letterpress', price: 25, fw: 50, fd: 14, ht: 34, fresh: 1 },
      /* v1.455.1: after the paper crafts board, a marbling tray whose colours are dropped on the water, swirled and taken up on a sheet of paper when she comes close, in a new pattern each garden day (drawn live: GG.HomeArt.marblingTrayLive) */
      { id: 'marblingtray', name: 'Marbling tray', price: 25, fw: 46, fd: 14, ht: 28, fresh: 1 },
      /* v1.456.1: after the quartz board, a rainbow crystal whose little rainbows lie round it on a sunny day and drift round it when she comes close (drawn live: GG.HomeArt.rainbowCrystalLive) */
      { id: 'rainbowcrystal', name: 'Rainbow crystal', price: 25, fw: 36, fd: 14, ht: 34, fresh: 1 }
      /* v1.330.1: fresh marks the things that came most lately, which wear
         a New label in Things the first time she looks (GG.HomeDecor); any
         thing added after that is new to her until she has seen it */
    ],

    MAX_ITEMS: 24,

    byId: {}
  };

  D.kinds.concat(['item']).forEach(function (k) {
    D.byId[k] = {};
    D[k].forEach(function (o) { D.byId[k][o.id] = o; });
  });
})(window.GG = window.GG || {});
