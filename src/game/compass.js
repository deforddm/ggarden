/* Guin's Garden - v1.77: The leaf compass.

   Near the house there is a little table with a bowl of water, a sewing
   needle, a bar magnet and a pile of leaves. She strokes the needle with the
   magnet, always the same way, floats it on a leaf, and watches it turn
   until it points north and south. Then each day the table is seen from a
   different side, a dotted line shows the way to something in the garden,
   and she works out which way that is by her compass.

   Every fact was checked (December 2026):
   - Science Buddies, "Make a Magnetic Compass": "Rub the magnet against the
     sewing needle at least five times"; "Always rub the magnet in the same
     direction against the needle"; this makes it "a weak, temporary magnet";
     floating freely, the needle "aligned itself along the Earth's north and
     south poles".
   - US National Park Service, "How to Make Your Own Compass": rub the needle
     "a few times in one direction only"; it floats so it is "allowed to
     freely rotate in the water in order to align itself with Earth's
     magnetic fields".
   - British Geological Survey, "The Earth's magnetic field": it "is generated
     in the fluid outer core"; "Electrical currents flowing in the slowly
     moving molten iron generate the magnetic field"; "The earliest writings
     about compass navigation are credited to the Chinese and date from 11th
     century A.D."
   - Royal Museums Greenwich, "True north and magnetic north": "True north is
     the direction that points directly towards the geographic North Pole";
     "Magnetic north is the direction that a compass needle points to";
     "Most of the time, compasses don't actually point precisely towards the
     North Pole"; the magnetic North Pole "shifts and changes over time".
   - University of North Carolina at Chapel Hill (2025), loggerhead sea
     turtles "have a magnetic compass sense that enables them to move north,
     south or some other direction".
   The garden's map has north at the top, as the game always has.

   Sparkles: 1 for making the compass, and 1 a day for naming the way to
   the day's place. Saved: Save.data.compass = { made, days, day, pts (the
   ways she has named), hinted }. */
(function (GG) {
  'use strict';
  var day = GG.dr.day, cap = GG.dr.cap;
  var roundRect = GG.dr.qbox;
  /* v1.153.1: drawing helpers shared from util.js (GG.dr) */
  var ell = GG.dr.ell, pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;

  var TAU = Math.PI * 2;
  /* worked out after the rainbow maker (345 garden frames) */
  var WAIT = 375;
  var HINT = 380, CW = 600, CH = 400;
  var PAY_MADE = 1, PAY_DAY = 1, STROKES = 5;

  /* the eight ways, clockwise from north */
  var WAYS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
  /* the other things to do near the house, by the names she knows them by */
  var PLACES = [
    ['IceArt', 'the ice art table'], ['Stash', 'the squirrel\u2019s stash'], ['Compost', 'the compost heap'],
    ['Beaks', 'the beak buffet'], ['Bark', 'the bark rubbing tree'], ['Socks', 'the sock walk'],
    ['Wind', 'the wind watch'], ['Moss', 'the water bear hunt'], ['Bean', 'the bean jar'],
    ['Bottle', 'the cone in a bottle'], ['Prism', 'the rainbow maker'], ['Band', 'the bottle band'], ['Choice', 'the pill bug box'], ['Spores', 'the spore print table'], ['Soil', 'the soil jar'], ['Melt', 'the ice race'], ['Blubber', 'the blubber glove'], ['Cabbage', 'the cabbage colour test'], ['Layers', 'the density tower'], ['Balloon', 'the static balloon'], ['Pendulum', 'the pendulum race'], ['Heli', 'the helicopter drop'], ['Tele', 'the cup telephone'], ['Tub', 'the sink or float tub'], ['Pepper', 'the pepper dish'], ['Chroma', 'the colour detective'], ['Ramp', 'the ramp race'], ['Bulb', 'the bulb tester'], ['Dissolve', 'the dissolving glass'], ['Magnet', 'the magnet test'], ['Soak', 'the soak test'], ['Torch', 'the torch test'], ['Mirror', 'the mirror puzzle'], ['Parts', 'the plant parts game'], ['BugKey', 'the minibeast key'], ['ShapeRace', 'the shape race'], ['States', 'the solid, liquid or gas table'], ['Circuits', 'the circuit detective'], ['Lever', 'the lever lift'], ['Gears', 'the gear train'], ['Pulley', 'the pulley lift'], ['Changes', 'the change-back table'], ['AnimalGroups', 'the animal groups table'], ['Planets', 'the planet line-up'], ['Puppet', 'the shadow puppet'], ['Washing', 'the washing line'], ['Symbols', 'the circuit symbols'], ['Loudness', 'the sound meter'], ['Separate', 'the separating table'], ['WaterCycle', 'the water cycle'], ['Skeleton', 'the skeleton table'], ['Fossil', 'the fossil table'], ['PlantNeeds', 'the plant test'], ['WhereLive', 'the habitat table'], ['Living', 'the living things table'], ['Scales', 'the measuring table'], ['Nature', 'the nature noticeboard'], ['DayNight', 'the spinning globe'], ['Materials', 'the material workbench'], ['Brightness', 'the bulb board'], ['HeartRate', 'the heart rate watch'], ['LifeWheel', 'the life cycle wheel'], ['SeedTravel', 'the seed tray'], ['PushPull', 'the force cards'], ['Inherit', 'the family photos'], ['NewPlants', 'the growing box'], ['RockTypes', 'the rock shelf'], ['BloodTrip', 'the heart chart'], ['LightSource', 'the light box'], ['ForceKind', 'the force finder'], ['FlowerDye', 'the flower vase'], ['ShapeChange', 'the shape tray'], ['Cycles', 'the sky clock'], ['Appliances', 'the gadget shelf'], ['SeasonSigns', 'the season window'], ['Muscles', 'the moving model'], ['Adapt', 'the animal album'], ['Erosion', 'the postcard rack'], ['Gauges', 'the weather station'], ['PlantGroups', 'the plant sorting table'], ['Volcano', 'the volcano model'], ['Senses', 'the senses table'], ['River', 'the river model'], ['Machines', 'the simple machines shelf'], ['Awake', 'the day and night board'], ['StateChange', 'the state changes chart'], ['Renew', 'the energy sources sorting table'], ['EarthLayers', 'the Earth layers model'], ['SkyBodies', 'the space sorting chart'], ['Bridges', 'the bridge model'], ['OceanZones', 'the ocean zones model'], ['Orchestra', 'the orchestra music stand'], ['Continents', 'the globe table'], ['Organs', 'the body model'], ['EarthWater', 'the water model'], ['Energy', 'the energy forms table'], ['SkyLayers', 'the sky tower'], ['Oceans', 'the ocean map'], ['HeatMove', 'the heat table'], ['Storms', 'the storm table'], ['RainLayers', 'the rainforest model'], ['Wetlands', 'the wetland model'], ['Reefs', 'the reef model'], ['Glaciers', 'the glacier model'], ['Deserts', 'the desert model'], ['Fronts', 'the weather map board'], ['SoilLayers', 'the soil layers model'], ['PlateEdges', 'the plate boundary model'], ['Metamorph', 'the insect stages board'], ['Eclipses', 'the eclipse model'], ['MoonPhases', 'the moon phase board'], ['Hardness', 'the mineral scratch kit'], ['Pollinate', 'the pollen flower box'], ['Tides', 'the tide post'], ['Galaxies', 'the star chart'], ['Precip', 'the weather window'], ['StarColours', 'the star lamp'], ['Mountains', 'the mountain model'], ['Roots', 'the root box'], ['Climate', 'the climate calendar'], ['Weathering', 'the weathering rock'], ['Joints', 'the posing figure'], ['Meteors', 'the space rock dome'], ['Biomes', 'the biome diorama'], ['QuakeWaves', 'the seismograph'], ['SeaMoves', 'the wave tank'], ['BugParts', 'the insect model'], ['LeverClass', 'the lever models'], ['BrainParts', 'the brain model'], ['SunLayers', 'the sun model'], ['AnimalColours', 'the animal colours board'], ['SeriesParallel', 'the wiring board'], ['BloodCells', 'the blood cell model'], ['LeafTypes', 'the leaf sorting board'], ['MoonFeatures', 'the moon map'], ['SkinLayers', 'the skin model'], ['LightPaths', 'the light bench'], ['PlantLives', 'the plant calendar'], ['CellKinds', 'the cell model'], ['Matter', 'the particle viewer'], ['EnergyStores', 'the store tanks'], ['BoneShapes', 'the bone board'], ['SoundMedia', 'the sound lanes'], ['EyeParts', 'the eye model'], ['EarParts', 'the ear model'], ['VolcanoTypes', 'the volcano board'], ['Fingerprints', 'the fingerprint board'], ['MirrorKinds', 'the mirror board'], ['Tropisms', 'the turning board'], ['Triangles', 'the triangle board'], ['Symmetry', 'the symmetry board'], ['BirdFeet', 'the bird foot board'], ['MammalBabies', 'the mammal board'], ['Angles', 'the angle board'], ['Solids', 'the shapes board'], ['LinePairs', 'the lines board'], ['Fractions', 'the fractions board'], ['Measures', 'the measuring board'], ['Transforms', 'the moves board'], ['Polygons', 'the polygon board'], ['Areas', 'the measuring jobs board'], ['Charts', 'the charts board'], ['Chances', 'the chances board'], ['Primes', 'the numbers board'], ['Integers', 'the number line board'], ['PlaceValue', 'the place value board'], ['Spacecraft', 'the space mission board'], ['Patterns', 'the number pattern board'], ['Telescopes', 'the observatory board'], ['Averages', 'the tally board'], ['Spectrum', 'the light wave board'], ['Decimals', 'the decimal board'], ['Microbes', 'the microscope board'], ['Molluscs', 'the shell board'], ['Circles', 'the circle board'], ['StarLife', 'the star board'], ['LandShapes', 'the map board'], ['FishGroups', 'the fish board'], ['Amphibians', 'the pond board'], ['Reptiles', 'the reptile board'], ['MetalKinds', 'the element board'], ['ShapeParts', 'the solid shape board'], ['PlanetKinds', 'the planet board'], ['AtomParts', 'the atom board'], ['WaterShapes', 'the water map board'], ['CometParts', 'the comet board'], ['LatLines', 'the globe board'], ['TimeUnits', 'the clock board'], ['TrunkLayers', 'the trunk board'], ['SeaLife', 'the sea board'], ['GiantMoons', 'the moon board'], ['FlowerParts', 'the flower board'], ['CaveDrips', 'the cave board'], ['DuneShapes', 'the dune board'], ['InnerPlanets', 'the planet board'], ['SeaFloor', 'the sea floor board'], ['HotWater', 'the hot water board'], ['IceCarved', 'the mountain board'], ['FlatTops', 'the flat top board'], ['MapParts', 'the map board'], ['RomanNumerals', 'the Roman numeral board'], ['StarEnds', 'the big star board'], ['EarthSpheres', 'the Earth spheres board'], ['LeafColours', 'the leaf colour board'], ['TempScales', 'the thermometer board'], ['ForceBalance', 'the force arrow board'], ['ColourMix', 'the colour mixing board'], ['WaveParts', 'the wave board'], ['Nets', 'the net board'], ['ElementFamilies', 'the element family board'], ['SkyOptics', 'the rainbow and halo board'], ['InsectOrders', 'the insect group board'], ['Percents', 'the percentage board'], ['FourSides', 'the four-sided shape board'], ['LengthUnits', 'the unit of length board'], ['Venn', 'the Venn diagram board'], ['Mushrooms', 'the mushroom board'], ['LeafParts', 'the leaf board'], ['Lenses', 'the lens board'], ['Arachnids', 'the arachnid board'], ['Reflexes', 'the reflex board'], ['PowerGrid', 'the power grid board'], ['Echinoderms', 'the echinoderm board'], ['Quadrants', 'the coordinate board'], ['ElecUnits', 'the electric units board'], ['ShoreZones', 'the rocky shore board'], ['MineralProps', 'the mineral test bench'], ['FourOps', 'the number story board'], ['Primates', 'the primate board'], ['Karst', 'the karst model'], ['Flightless', 'the flightless bird board'], ['ElecMachines', 'the electric machine board'], ['DinoTimes', 'the dinosaur timeline'], ['SandCoast', 'the sandy coast board'], ['BigRivers', 'the great rivers board'], ['Lamps', 'the lamp board'], ['Whales', 'the whale board'], ['Gems', 'the gem board'], ['FloatIce', 'the floating ice board'], ['SeaHabitats', 'the sea habitat board'], ['RedRocks', 'the red rock board'], ['Crustaceans', 'the crustacean board'], ['ElecSense', 'the electric senses board'], ['LivingLight', 'the living light board'], ['AnimalBuilders', 'the animal builders board'], ['OldClocks', 'the old clocks board'], ['Migrations', 'the migration board'], ['BigNumbers', 'the big numbers board'], ['DwarfPlanets', 'the dwarf planets board'], ['Faults', 'the faults board'], ['Waterfalls', 'the waterfalls board'], ['FogFrost', 'the fog and frost board'], ['Signals', 'the messages board'], ['Landmarks', 'the landmarks board'], ['Bears', 'the bears board'], ['Numerals', 'the numerals board'], ['ElecPioneers', 'the electricity pioneers board'], ['EarthScientists', 'the Earth scientists board'], ['FourSeas', 'the four seas board'], ['LavaLands', 'the lava landscapes board'], ['WeatherRecords', 'the weather records board'], ['BodyMeasures', 'the body measures board'], ['Glands', 'the glands board'], ['Pinnipeds', 'the seals board'], ['Sequences', 'the number lists board'], ['Sands', 'the sand colours board'], ['SeaExplorers', 'the ocean explorers board'], ['Lightning', 'the lightning board'], ['IceAge', 'the ice age board'], ['Penguins', 'the penguin board'], ['FlightForces', 'the flight forces board'], ['SleepStages', 'the sleep stages board'], ['Breezes', 'the breezes board'], ['Lighthouses', 'the lighthouse board'], ['BaseUnits', 'the base units board'], ['CalcTools', 'the counting tools board'], ['FamousLakes', 'the famous lakes board'], ['BigCats', 'the wild cats board'], ['MeteoriteKinds', 'the meteorites board'], ['PowerSources', 'the power board'], ['DesertForms', 'the drylands board'], ['AnimalSounds', 'the animal calls board'], ['Motions', 'the motion board'], ['GlobalWinds', 'the world winds board'], ['NumberBases', 'the number bases board'], ['RiverLoads', 'the river loads board'], ['SpineParts', 'the spine board'], ['NaturePatterns', 'the nature patterns board'], ['ElecTransport', 'the electric travel board'], ['ContinentPeaks', 'the high peaks board'], ['EarthEons', 'the deep time board'], ['Camelids', 'the camel cousins board'], ['NamedWinds', 'the named winds board'], ['NoteValues', 'the note lengths board'], ['FrictionKinds', 'the friction board'], ['WeightUnits', 'the weights board'], ['CoastWaters', 'the coast waters board'], ['CircuitParts', 'the circuit parts board'], ['MathPioneers', 'the maths makers board'], ['HeadGear', 'the headgear board'], ['BodyActions', 'the hiccup or yawn board'], ['Grasslands', 'the prairie or steppe board'], ['RockMinerals', 'the quartz or mica board'], ['Alloys', 'the bronze or brass board'], ['Ores', 'the hematite or bauxite board'], ['ForcePioneers', 'the force finders board'], ['WeatherWatch', 'the balloon or radar board'], ['SkyColours', 'the sky or sunset board'], ['FamousCanals', 'the famous canals board'], ['AnimalTails', 'the animal tails board'], ['Corvids', 'the crow family board'], ['ConeSlices', 'the cone slices board'], ['Sensors', 'the sensors board'], ['VoiceParts', 'the voice board'], ['Codes', 'the codes board'], ['HillShapes', 'the hill shapes board'], ['StarPatterns', 'the star patterns board'], ['SnowCrystals', 'the snow crystals board'], ['Fibres', 'the fibres board'], ['LookingTools', 'the looking tools board'], ['SpringKinds', 'the springs board'], ['SpinyAnimals', 'the spiny animals board'], ['HorseFamily', 'the horse family board'], ['PuzzleKinds', 'the puzzles board'], ['HairNails', 'the hair and nails board'], ['ElecMusic', 'the electric music board'], ['OceanCurrents', 'the ocean currents board'], ['DrawTools', 'the drawing tools board'], ['Astronomers', 'the astronomers board'], ['FamousCaves', 'the famous caves board'], ['MineralPowers', 'the mineral powers board'], ['IceShapes', 'the ice shapes board'], ['PlantMaterials', 'the plant materials board'], ['WorldInstruments', 'the world instruments board'], ['SpinToys', 'the spinning things board'], ['SpeedUnits', 'the speed units board'], ['WorldBoats', 'the world boats board'], ['FamousTrains', 'the famous trains board'], ['RecordTrees', 'the record trees board'], ['FamousCraft', 'the famous spacecraft board'], ['FlyingMachines', 'the flying machines board'], ['FamousTowers', 'the famous towers board'], ['Naturalists', 'the naturalists board'], ['Knots', 'the knots board'], ['FamousGardens', 'the famous gardens board'], ['SeaTurtles', 'the sea turtles board'], ['Chemists', 'the chemists board'], ['Tunnels', 'the famous tunnels board'], ['NavTools', 'the navigation board'], ['Composers', 'the composers board'], ['Forests', 'the famous forests board'], ['Painters', 'the painters board'], ['Kites', 'the kites board'], ['DataUnits', 'the bits and bytes board'], ['Waterfowl', 'the water birds board'], ['Aircraft', 'the famous aircraft board'], ['FamShips', 'the famous ships board'], ['Astronauts', 'the famous astronauts board'], ['PlantMoves', 'the plants that move board'], ['Invented', 'the invented materials board'], ['Platonic', 'the Platonic solids board'], ['StaticMach', 'the static machines board'], ['Parrots', 'the parrots board'], ['Neurons', 'the nerve cells board'], ['SedMarks', 'the rock marks board'], ['FrozenLand', 'the frozen ground board'], ['OddClouds', 'the unusual clouds board'], ['LogicGates', 'the logic gates board'], ['OddRocks', 'the surprising rocks board'], ['KeepCount', 'the keeping count board'], ['WeatherWonders', 'the weather wonders board'], ['Seabirds', 'the seabirds board'], ['Batteries', 'the batteries board'], ['Poems', 'the poems board'], ['Craters', 'the craters board'], ['PaintKinds', 'the paints board'], ['SaltFlats', 'the salt flats board'], ['MathSigns', 'the signs board'], ['Deltas', 'the deltas board'], ['PlanetRings', 'the rings board'], ['Printing', 'the printing board'], ['PaperCraft', 'the paper crafts board'], ['QuartzKinds', 'the quartz board']
  ];

  GG.COMPASS_FACTS = [
    'Stroking a needle with a magnet, always the same way, turns the needle into a weak magnet for a while. Five strokes or more will do.',
    'A magnet that can turn freely, like a needle floating on a leaf, swings round until one end points north and the other points south.',
    'The Earth is magnetic because of what is deep inside it. Far below our feet, in the Earth\u2019s outer core, melted iron is slowly moving, and that makes the Earth\u2019s magnetic field.',
    'True north points straight at the North Pole. A compass points to magnetic north instead, which is usually a little different, and which moves over time.',
    'The oldest writings we have about finding the way with a compass come from China, about a thousand years ago.',
    'Loggerhead sea turtles have a compass sense of their own. They can feel the Earth\u2019s magnetic field and use it to swim north, south or any other way.',
    'Between north, east, south and west are four more ways: north-east, south-east, south-west and north-west. North-east is halfway between north and east.'
  ];

  /* the way from (x0, y0) to (x1, y1) in the garden, as degrees clockwise from north (north is up) */
  function bearing(x0, y0, x1, y1) { var b = Math.atan2(x1 - x0, -(y1 - y0)) * 180 / Math.PI; return (b + 360) % 360; }
  function wayOf(b) { return Math.round(b / 45) % 8; }

  var BX = 300, BY = 200, BR = 118;   // the bowl on the card

  /* ------------------------------------------------------------------ */
  var CP = GG.Compass = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, compass: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    WAYS: WAYS,
    PLACES: PLACES,
    bearing: bearing,
    data: function () {
      var d = GG.Save.data;
      if (!d.compass || typeof d.compass !== 'object') d.compass = {};
      var s = d.compass;
      if (!s.pts || typeof s.pts !== 'object') s.pts = {};
      if (!(s.days >= 0)) s.days = 0;
      return s;
    },
    peek: function () { var s = GG.Save.data.compass; return s && typeof s === 'object' ? s : null; },
    made: function () { var D = this.peek(); return !!D && !!D.made; },
    doneToday: function () { var D = this.peek(); return !!D && D.day === day(); },
    busy: function () { return !this.made() || !this.doneToday(); },

    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    /* a very small table, and the ring round the house is crowded by
         now: it keeps a little over half as far from the others as they do
         from each other (the cone in a bottle and the prism keep 0.72) */
    spot: GG.ringSpot(11, WAIT, 0.6, 1, 24, 16, 40, 56, 80, 1, 16, -700, 300),
    near: GG.dr.near,
    at: function (x, y) {
      var s = this.spot();
      return s && x > s.x - 26 && x < s.x + 26 && y > s.y - 56 && y < s.y + 10 ? s : null;
    },
    front: GG.dr.front,
    labelOf: function () { return ['COMPASS', 'which way?']; },
    promptOf: function () {
      if (!this.made()) return 'Tap to make a compass';
      if (!this.doneToday()) return 'Tap to find today\u2019s way';
      return 'Tap to look at your compass';
    },
    act: GG.dr.act,
    update: function (dt) {
      if (!GG.World) return;
      if (this._ticks < WAIT) { this._ticks++; return; }
      var D = this.peek();
      if (D && (D.hinted || D.made)) return;
      GG.hintNear(this, dt, HINT, 'Near the house there is a bowl of water with a needle and a magnet beside it. Can you make a compass?', 6000);
    },

    /* ---------- the day's place to find ---------- */
    /* the places she could be asked about, with the way to each from the
       table; only ones well inside one of the eight ways (within 15
       degrees of it), so the answer is never a close call */
    places: function () {
      var s = this.spot(), W = GG.World, out = [];
      if (!s || !W) return out;
      var add = function (name, o) {
        if (!o) return;
        var dist = Math.hypot(o.x - s.x, o.y - s.y);
        if (dist < 150) return;
        var b = bearing(s.x, s.y, o.x, o.y), w = wayOf(b), off = Math.abs(((b - w * 45) % 360 + 540) % 360 - 180);
        if (off > 15) return;
        out.push({ name: name, b: b, way: w, x: o.x, y: o.y });
      };
      add('your house', W.DOOR || W.HOUSE);
      for (var i = 0; i < PLACES.length; i++) { var S = GG[PLACES[i][0]]; add(PLACES[i][1], S && S.spot ? S.spot() : null); }
      if (W.BIRDTOWN) add('Bird Town', { x: W.BIRDTOWN.cx, y: W.BIRDTOWN.cy });
      return out;
    },
    /* the day's place, the side the table is seen from, and the four answers */
    today: function () {
      var L = this.places(), n = day();
      if (!L.length) return null;
      var pick = L[Math.floor(GG.hash2(n, 11, 4407) * L.length) % L.length];
      var rot = GG.hash2(n, 13, 9161) * TAU;
      var w = pick.way, opts = [w, (w + 4) % 8], r = GG.hash2(n, 17, 3313);
      while (opts.length < 4) { var o = Math.floor(r * 8) % 8; r = (r * 7.31 + 0.37) % 1; if (opts.indexOf(o) < 0) opts.push(o); }
      /* in an order that changes from day to day */
      var sh = Math.floor(GG.hash2(n, 19, 2207) * 24);
      for (var i = opts.length - 1; i > 0; i--) { var j = sh % (i + 1); sh = Math.floor(sh / (i + 1)) + 7; var tmp = opts[i]; opts[i] = opts[j]; opts[j] = tmp; }
      return { place: pick, rot: rot, opts: opts };
    },

    /* ---------- in the world ---------- */
    collect: GG.collectFn(60, 10, 80),
    /* a little round table with a bowl of water, a leaf and a magnet, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 24, OY = 50;
      cv.width = 48 * S; cv.height = 56 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 19, 4.5);
        /* the leg and the top */
        rect(c, '#7a5434', -2, -16, 4, 18); c.fillRect(-8, 0, 16, 2.5);
        c.fillStyle = '#a87c50'; ell(c, 0, -18, 19, 6);
        c.fillStyle = '#c49a68'; ell(c, 0, -19, 19, 5.4);
        /* the bowl of water */
        c.fillStyle = '#e8e4da'; ell(c, -3, -22, 11, 4.6);
        c.fillStyle = '#6fb0d8'; ell(c, -3, -22.6, 9, 3.4);
        /* the leaf, with the needle on it */
        c.fillStyle = '#5aa84a'; ell(c, -3, -22.8, 4.4, 1.6, -0.15);
        nib(c, '#d8dde4', 0.7); sline(c, -7.5, -22.2, 1.5, -23.4);
        c.fillStyle = '#d83c32'; ell(c, -7.4, -22.2, 0.8, 0.8);
        /* the magnet beside it */
        rect(c, '#d83c32', 8, -22, 5, 2.6);
        rect(c, '#c8ccd2', 13, -22, 5, 2.6);
      }
      this._spr = cv;
      return cv;
    },
    drawEntry: GG.entryFn(24, 50, 48, 56, -3, 34),

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      var D = this.data();
      this.open_ = true;
      this.fit();
      var T = this.today();
      /* the leaf goes in the water pointing some other way, and swings round */
      var start = GG.hash2(day(), 23, 5519) * TAU;
      this.v = { t0: Date.now(), strokes: 0, stroke: -1, wrong: {}, said: null, T: T, floated: D.made ? Date.now() - 6000 : 0, a0: start };
      this.render();
      GG.UI.open('screen-compass');
      var body = document.querySelector('#screen-compass .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: GG.dr.closeCard,
    say: function (s) { var e = GG.$('lfc-say'); if (e) e.textContent = s; },
    fit: function () { GG.dr.fit(this, 'lfc-stage', CW, CH); },
    loop: function () {
      var self = this;
      if (!window.requestAnimationFrame || this._raf) return;
      var step = function () {
        self._raf = 0;
        if (!self.open_) return;
        self.draw();
        self._raf = window.requestAnimationFrame(step);
      };
      this._raf = window.requestAnimationFrame(step);
    },

    /* ---------- what she does ---------- */
    stroke: function () {
      var v = this.v;
      if (!v || this.made() || v.floated) return;
      v.strokes++;
      v.stroke = Date.now();
      if (GG.Sfx.click) GG.Sfx.click();
      v.said = v.strokes < STROKES
        ? 'Stroke ' + v.strokes + '. Always from the eye of the needle to its point, lifting the magnet away each time.'
        : 'Stroke ' + v.strokes + '. That is enough to turn the needle into a weak magnet. Now float it on a leaf.';
      this.render(true);
    },
    float: function () {
      var v = this.v;
      if (!v || this.made() || v.floated || v.strokes < STROKES) return;
      v.floated = Date.now();
      var D = this.data();
      D.made = true;
      GG.Save.data.sparkles += PAY_MADE;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.said = 'Watch the leaf. It swings round until the needle points north and south, and then it stops. We have put a dab of red on the end that points north. \u2726 +' + PAY_MADE + ' for your compass.';
      this.render(true);
    },
    answer: function (k) {
      var v = this.v, T = v && v.T;
      if (!v || !T || !this.made() || this.doneToday()) return;
      var D = this.data(), w = T.opts[k];
      if (w !== T.place.way) {
        v.wrong[k] = 1;
        if (GG.Sfx.click) GG.Sfx.click();
        this.say('Not quite. The red end of the needle points north. If you face north, east is on your right and west on your left. Which way does the dotted line go?');
        this.renderButtons();
        return;
      }
      D.day = day(); D.days++;
      D.pts[WAYS[w]] = 1;
      GG.Save.data.sparkles += PAY_DAY;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.said = 'Yes! ' + cap(T.place.name) + ' is ' + WAYS[w] + ' of the compass table. \u2726 +' + PAY_DAY + '. Come back tomorrow for another place to find.';
      this.render(true);
    },
    render: function (keepSay) {
      var v = this.v;
      if (!this.open_ || !v) return;
      var D = this.data(), T = v.T;
      if (keepSay && v.said) this.say(v.said);
      else if (!this.made()) this.say(v.strokes
        ? 'Keep stroking the needle with the magnet, always the same way.'
        : 'Here is a needle, a magnet, a bowl of water and some leaves. Stroke the needle with the magnet, always the same way, to make it a magnet too.');
      else if (!T) this.say('Your compass is working. The red end of the needle points north.');
      else if (!this.doneToday()) this.say((D.days ? 'Today you are looking at the table from a new side. ' : 'Your compass is working! ') + 'The red end of the needle points north. The dotted line shows the way to ' + T.place.name + '. Which way is that?');
      else this.say('You have found today\u2019s way. Come back tomorrow for another place to find.');
      this.renderButtons();
      var note = GG.$('lfc-note');
      if (note) {
        var got = WAYS.filter(function (w) { return D.pts[w]; });
        note.textContent = (D.made ? 'Days you found the way: ' + D.days + '.' : 'You have not made your compass yet.') + (got.length ? ' Ways you have named: ' + got.join(', ') + '.' : '');
      }
      var fl = GG.$('lfc-facts');
      if (fl && !fl.children.length) GG.COMPASS_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var add = GG.dr.btn;
      var self = this, v = this.v, T = v && v.T;
      var make = GG.$('lfc-make'), pick = GG.$('lfc-pick'), acts = GG.$('lfc-acts');
      [make, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      var making = !this.made(), asking = !making && !!T && !this.doneToday() && !!v.floated;
      if (make) {
        make.classList.toggle('hidden', !making);
        if (making) {
          add(make, 'Stroke the needle (' + v.strokes + ')', v.strokes < STROKES ? 'primary' : '', function () { self.stroke(); });
          var f = add(make, 'Float it on a leaf', v.strokes >= STROKES ? 'primary' : '', function () { self.float(); });
          f.disabled = v.strokes < STROKES;
        }
      }
      if (pick) {
        pick.classList.toggle('hidden', !asking);
        if (asking) T.opts.forEach(function (w, k) {
          var b = add(pick, cap(WAYS[w]), v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', making || asking ? '' : 'primary', function () { GG.UI.close('screen-compass'); self.close(); });
    },
    /* where the needle points on the card now (radians from up, clockwise) */
    needleAngle: function (now) {
      var v = this.v, T = v && v.T, north = T ? T.rot : 0;
      if (!v || !v.floated) return null;
      var s = Math.max(0, ((now || Date.now()) - v.floated) / 1000);
      /* it swings to north and settles, a little past and back */
      var d0 = ((v.a0 - north) % TAU + TAU * 1.5) % TAU - Math.PI;
      return north + d0 * Math.exp(-s * 1.1) * Math.cos(s * 2.6);
    },
    draw: function () {
      var v = this.v, cv = GG.$('lfc-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, T = v.T, i, now = Date.now();
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var t = (now - v.t0) / 1000, Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the table top, seen from above */
      rect(c, '#b88a58', 0, 0, CW, CH);
      nib(c, 'rgba(120,80,40,0.25)', 2);
      for (i = 0; i < 9; i++) { pen(c, 0, 22 + i * 46); c.bezierCurveTo(200, 14 + i * 46, 400, 32 + i * 46, CW, 24 + i * 46); c.stroke(); }
      nib(c, 'rgba(90,60,30,0.35)', 1.5);
      for (i = 1; i < 4; i++) { sline(c, i * 150, 0, i * 150, CH); }
      var north = T ? T.rot : 0;
      /* the dotted way to the day's place: a line from the bowl to the
         place's name, near the edge of the table */
      if (T && this.made() && v.floated) {
        var a = north + T.place.b * Math.PI / 180, dx = Math.sin(a), dy = -Math.cos(a);
        c.font = '700 17px Nunito, sans-serif'; c.textBaseline = 'middle';
        var name = T.place.name, bw = c.measureText(name).width + 16, bh = 26;
        /* the name's box as far out along the way as the table allows */
        var lim = function (d, lo, hi, o) { return d > 1e-6 ? (hi - o) / d : (d < -1e-6 ? (lo - o) / d : 1e9); };
        var L = Math.min(lim(dx, 8 + bw / 2, CW - 8 - bw / 2, BX), lim(dy, 8 + bh / 2, CH - 8 - bh / 2, BY));
        var qx = BX + dx * L, qy = BY + dy * L;
        /* the line stops just short of the box */
        var back = Math.min(Math.abs(dx) > 1e-6 ? (bw / 2) / Math.abs(dx) : 1e9, Math.abs(dy) > 1e-6 ? (bh / 2) / Math.abs(dy) : 1e9);
        var E = Math.max(BR + 40, L - back - 10), hx = BX + dx * E, hy = BY + dy * E;
        nib(c, '#fff8e0', 5); c.setLineDash([10, 9]); c.lineCap = 'round';
        sline(c, BX + dx * (BR + 10), BY + dy * (BR + 10), hx - dx * 10, hy - dy * 10);
        c.setLineDash([]);
        c.fillStyle = '#fff8e0';
        pen(c, hx + dx * 4, hy + dy * 4); c.lineTo(hx - dx * 14 - dy * 10, hy - dy * 14 + dx * 10); c.lineTo(hx - dx * 14 + dy * 10, hy - dy * 14 - dx * 10); shut(c);
        c.fillStyle = 'rgba(70,45,20,0.8)'; roundRect(c, qx - bw / 2, qy - bh / 2, bw, bh, 8); c.fill();
        c.fillStyle = '#fff8e0'; c.fillText(name, qx - bw / 2 + 8, qy + 1);
      }
      /* the bowl of water */
      c.fillStyle = 'rgba(60,40,20,0.25)'; ell(c, BX + 6, BY + 8, BR + 14, BR + 14);
      c.fillStyle = '#ece8de'; ell(c, BX, BY, BR + 14, BR + 14);
      c.fillStyle = '#d6d0c2'; ell(c, BX, BY, BR + 3, BR + 3);
      var g = c.createRadialGradient(BX - 30, BY - 30, 10, BX, BY, BR);
      g.addColorStop(0, '#9fd2ee'); g.addColorStop(1, '#5c9fca');
      c.fillStyle = g; ell(c, BX, BY, BR, BR);
      nib(c, 'rgba(255,255,255,0.35)', 2);
      for (i = 0; i < 3; i++) { var rr = ((t * 18 + i * 40) % 110) + 10; c.globalAlpha = 1 - rr / 120; c.beginPath(); c.arc(BX + 10, BY - 6, rr, 0, TAU); c.stroke(); }
      c.globalAlpha = 1;
      var made = this.made(), ang = this.needleAngle(now);
      if (!made && !v.floated) {
        /* the needle and the magnet, lying on the table beside the bowl */
        var nx0 = 70, ny = 360, nx1 = 230;
        drawNeedle(c, nx0, ny, nx1, ny, false);
        /* while a stroke is going, one end of the magnet slides along the
           needle from its eye to its point; otherwise it lies beside it */
        var sp = v.stroke > 0 ? Math.min(1, (now - v.stroke) / 450) : 1;
        if (sp < 1) drawMagnet(c, nx0 + 8 + (nx1 - nx0 - 16) * sp, ny - 1, -1.05);
        else drawMagnet(c, 330, 364, 0);
        c.font = '700 15px Nunito, sans-serif'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(60,35,15,0.8)';
        c.fillText('eye', nx0 - 6, ny + 22); c.fillText('point', nx1 - 30, ny + 22);
        /* the leaves */
        drawLeaf(c, 520, 70, 0.6, 1.1); drawLeaf(c, 548, 96, -0.4, 1); drawLeaf(c, 506, 112, 1.9, 0.95);
      } else {
        drawMagnet(c, 520, 352, 0);
        drawLeaf(c, 548, 70, -0.4, 1); drawLeaf(c, 520, 96, 1.9, 0.95);
        /* the leaf floating, with the needle on it */
        var A = ang === null ? north : ang;
        c.save(); c.translate(BX, BY); c.rotate(A);
        drawLeaf(c, 0, 0, -Math.PI / 2, 2.6);
        drawNeedle(c, 0, 72, 0, -72, true);
        c.restore();
      }
      if (night) { rect(c, 'rgba(20,24,60,0.35)', 0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.18)'; ell(c, BX, BY, 230, 200); }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      GG.closers('screen-compass').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: GG.dr.init
  };

  /* a sewing needle from its eye (x0, y0) to its point (x1, y1); red: the north end marked */
  function drawNeedle(c, x0, y0, x1, y1, red) {
    var L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L;
    c.lineCap = 'round';
    nib(c, 'rgba(40,40,50,0.35)', 5); sline(c, x0 + 2, y0 + 3, x1 + 2, y1 + 3);
    nib(c, '#9aa2ac', 4.2); sline(c, x0, y0, x1 - ux * 10, y1 - uy * 10);
    nib(c, '#e8edf2', 1.6); sline(c, x0 + ux * 4, y0 + uy * 4 - 0.8, x1 - ux * 12, y1 - uy * 12 - 0.8);
    /* the point */
    c.fillStyle = '#9aa2ac'; pen(c, x1, y1); c.lineTo(x1 - ux * 12 - uy * 2.2, y1 - uy * 12 + ux * 2.2); c.lineTo(x1 - ux * 12 + uy * 2.2, y1 - uy * 12 - ux * 2.2); shut(c);
    /* the eye */
    nib(c, '#7a828c', 1.4); c.beginPath(); c.ellipse(x0 + ux * 6, y0 + uy * 6, 4, 1.6, Math.atan2(uy, ux), 0, TAU); c.stroke();
    if (red) { c.fillStyle = '#e03a30'; c.beginPath(); c.arc(x1 - ux * 16, y1 - uy * 16, 5, 0, TAU); c.fill(); }
    c.lineCap = 'butt';
  }
  /* a bar magnet; tilted (a), it stands on its red end at (x, y) */
  function drawMagnet(c, x, y, a) {
    c.save(); c.translate(x, y);
    if (a) { c.rotate(a); c.translate(40, 0); }
    rect(c, 'rgba(40,30,20,0.3)', -38, -6, 80, 18);
    rect(c, '#d83c32', -40, -9, 40, 16);
    rect(c, '#c8ccd2', 0, -9, 40, 16);
    rect(c, 'rgba(255,255,255,0.35)', -40, -9, 80, 4);
    c.restore();
  }
  function drawLeaf(c, x, y, a, k) {
    c.save(); c.translate(x, y); c.rotate(a); c.scale(k, k);
    c.fillStyle = '#4f9a40';
    pen(c, -32, 0); c.quadraticCurveTo(-6, -17, 30, 0); c.quadraticCurveTo(-6, 17, -32, 0); shut(c);
    nib(c, '#3c7c30', 1.2); sline(c, -36, 0, 26, 0);
    for (var i = -2; i <= 2; i++) { if (!i) continue; pen(c, i * 8, 0); c.lineTo(i * 8 + 6, -8); c.moveTo(i * 8, 0); c.lineTo(i * 8 + 6, 8); c.stroke(); }
    c.restore();
  }
  void CP;
})(window.GG = window.GG || {});
