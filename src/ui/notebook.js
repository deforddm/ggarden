/* Guin's Garden - v1.95: My Science Notebook.

   A page in the Garden Menu that gathers up the facts from each of the
   things to do near the house once she has tried it, so she can read back
   over what she has found out without walking to each table. Things not
   tried yet are counted but stay closed. At the top is one fact to remember
   today, picked afresh each game day from the pages she has. Nothing here
   changes the game: it only reads each thing's own facts and saved notes. */
(function (GG) {
  'use strict';
  var cap = GG.dr.cap;
  var nameOf = GG.placeName;

  /* each thing to do and the list of facts its card shows */
  var FACTS = {
    IceArt: 'ICE_FACTS', Stash: 'STASH_FACTS', Compost: 'COMPOST_FACTS', Beaks: 'BEAK_FACTS',
    Bark: 'BARK_FACTS', Socks: 'SOCK_FACTS', Wind: 'WIND_FACTS', Moss: 'MOSS_FACTS',
    Bean: 'BEAN_FACTS', Bottle: 'BOTTLE_FACTS', Prism: 'PRISM_FACTS', Compass: 'COMPASS_FACTS',
    Band: 'BAND_FACTS', Choice: 'PILLBOX_FACTS', Spores: 'SPORE_FACTS', Soil: 'SOIL_FACTS',
    Melt: 'MELT_FACTS', Blubber: 'BLUBBER_FACTS', Cabbage: 'CABBAGE_FACTS', Layers: 'LAYERS_FACTS',
    Balloon: 'BALLOON_FACTS', Pendulum: 'PENDULUM_FACTS', Heli: 'HELI_FACTS', Tele: 'TELE_FACTS',
    Tub: 'TUB_FACTS', Pepper: 'PEPPER_FACTS', Chroma: 'CHROMA_FACTS', Ramp: 'RAMP_FACTS', Bulb: 'BULB_FACTS', Dissolve: 'DISSOLVE_FACTS', Magnet: 'MAGNET_FACTS', Soak: 'SOAK_FACTS', Torch: 'TORCH_FACTS', Mirror: 'MIRROR_FACTS', Parts: 'PARTS_FACTS', BugKey: 'BUGKEY_FACTS', ShapeRace: 'SHAPE_FACTS', States: 'STATE_FACTS', Circuits: 'CIRCUIT_FACTS', Lever: 'LEVER_FACTS', Gears: 'GEAR_FACTS', Pulley: 'PULLEY_FACTS', Changes: 'CHANGE_FACTS', AnimalGroups: 'GROUP_FACTS', Planets: 'PLANET_FACTS', Puppet: 'PUPPET_FACTS', Washing: 'WASHING_FACTS', Symbols: 'SYMBOL_FACTS', Loudness: 'LOUD_FACTS', Separate: 'SEPARATE_FACTS', WaterCycle: 'WATER_FACTS', Skeleton: 'SKELETON_FACTS', Fossil: 'FOSSIL_FACTS', PlantNeeds: 'PLANTNEEDS_FACTS', WhereLive: 'WHERELIVE_FACTS', Living: 'LIVING_FACTS', Scales: 'SCALES_FACTS', Nature: 'NATURE_FACTS', DayNight: 'DAYNIGHT_FACTS', Materials: 'MATERIAL_FACTS', Brightness: 'BRIGHT_FACTS', HeartRate: 'HEART_FACTS', LifeWheel: 'LIFEWHEEL_FACTS', SeedTravel: 'SEEDTRAVEL_FACTS', PushPull: 'PUSHPULL_FACTS', Inherit: 'INHERIT_FACTS', NewPlants: 'NEWPLANT_FACTS', RockTypes: 'ROCKTYPE_FACTS', BloodTrip: 'BLOODTRIP_FACTS', LightSource: 'LIGHTSRC_FACTS', ForceKind: 'FORCEKIND_FACTS', FlowerDye: 'FLOWERDYE_FACTS', ShapeChange: 'SHAPECHANGE_FACTS', Cycles: 'CYCLES_FACTS', Appliances: 'APPLIANCES_FACTS', SeasonSigns: 'SEASONSIGNS_FACTS', Muscles: 'MUSCLES_FACTS', Adapt: 'ADAPT_FACTS', Erosion: 'EROSION_FACTS', Gauges: 'GAUGES_FACTS', PlantGroups: 'PLANTGROUPS_FACTS', Volcano: 'VOLCANO_FACTS', Senses: 'SENSES_FACTS', River: 'RIVER_FACTS', Machines: 'MACHINES_FACTS', Awake: 'AWAKE_FACTS', StateChange: 'STATECHANGE_FACTS', Renew: 'RENEW_FACTS', EarthLayers: 'EARTHLAYERS_FACTS', SkyBodies: 'SKYBODIES_FACTS', Bridges: 'BRIDGES_FACTS', OceanZones: 'OCEANZONES_FACTS', Orchestra: 'ORCHESTRA_FACTS', Continents: 'CONTINENT_FACTS', Organs: 'ORGAN_FACTS', EarthWater: 'EARTHWATER_FACTS', Energy: 'ENERGY_FACTS', SkyLayers: 'SKYLAYER_FACTS', Oceans: 'OCEAN_FACTS', HeatMove: 'HEATMOVE_FACTS', Storms: 'STORM_FACTS', RainLayers: 'RAINLAYER_FACTS', Wetlands: 'WETLAND_FACTS', Reefs: 'REEF_FACTS', Glaciers: 'GLACIER_FACTS', Deserts: 'DESERT_FACTS', Fronts: 'FRONT_FACTS', SoilLayers: 'SOILLAYER_FACTS', PlateEdges: 'PLATEEDGE_FACTS', Metamorph: 'METAMORPH_FACTS', Eclipses: 'ECLIPSE_FACTS', MoonPhases: 'MOONPHASE_FACTS', Hardness: 'HARDNESS_FACTS', Pollinate: 'POLLINATE_FACTS', Tides: 'TIDE_FACTS', Galaxies: 'GALAXY_FACTS', Precip: 'PRECIP_FACTS', StarColours: 'STARCOLOUR_FACTS', Mountains: 'MOUNTAIN_FACTS', Roots: 'ROOT_FACTS', Climate: 'CLIMATE_FACTS', Weathering: 'WEATHERING_FACTS', Joints: 'JOINT_FACTS', Meteors: 'SPACE_ROCK_FACTS', Biomes: 'BIOME_FACTS', QuakeWaves: 'QUAKE_WAVE_FACTS', SeaMoves: 'SEA_MOVE_FACTS', BugParts: 'INSECT_PART_FACTS', LeverClass: 'LEVER_CLASS_FACTS', BrainParts: 'BRAIN_PART_FACTS', SunLayers: 'SUN_LAYER_FACTS', AnimalColours: 'ANIMAL_COLOUR_FACTS', SeriesParallel: 'SERIES_PARALLEL_FACTS', BloodCells: 'BLOOD_CELL_FACTS', LeafTypes: 'LEAF_TYPE_FACTS', MoonFeatures: 'MOON_FEATURE_FACTS', SkinLayers: 'SKIN_LAYER_FACTS', LightPaths: 'LIGHT_PATH_FACTS', PlantLives: 'PLANT_LIFE_FACTS', CellKinds: 'CELL_KIND_FACTS', Matter: 'MATTER_FACTS', EnergyStores: 'ENERGY_STORE_FACTS', BoneShapes: 'BONE_SHAPE_FACTS', SoundMedia: 'SOUND_MEDIUM_FACTS', EyeParts: 'EYE_PART_FACTS', EarParts: 'EAR_PART_FACTS', VolcanoTypes: 'VOLCANO_TYPE_FACTS', Fingerprints: 'FINGERPRINT_FACTS', MirrorKinds: 'MIRROR_KIND_FACTS', Tropisms: 'TROPISM_FACTS', Triangles: 'TRIANGLE_FACTS', Symmetry: 'SYMMETRY_FACTS', BirdFeet: 'BIRDFEET_FACTS', MammalBabies: 'MAMMALBABIES_FACTS', Angles: 'ANGLES_FACTS', Solids: 'SOLIDS_FACTS', LinePairs: 'LINEPAIRS_FACTS', Fractions: 'FRACTION_FACTS', Measures: 'MEASURE_FACTS', Transforms: 'TRANSFORM_FACTS', Polygons: 'POLYGON_FACTS', Areas: 'AREA_FACTS', Charts: 'CHART_FACTS', Chances: 'CHANCE_FACTS', Primes: 'PRIME_FACTS', Integers: 'INTEGER_FACTS', PlaceValue: 'PLACE_FACTS', Spacecraft: 'CRAFT_FACTS', Patterns: 'PATTERN_FACTS', Telescopes: 'TELESCOPE_FACTS', Averages: 'AVERAGE_FACTS', Spectrum: 'SPECTRUM_FACTS', Decimals: 'DECIMAL_FACTS', Microbes: 'MICROBE_FACTS', Molluscs: 'MOLLUSC_FACTS', Circles: 'CIRCLE_FACTS', StarLife: 'STARLIFE_FACTS', LandShapes: 'LANDSHAPE_FACTS', FishGroups: 'FISHGROUP_FACTS', Amphibians: 'AMPHIBIAN_FACTS', Reptiles: 'REPTILE_FACTS', MetalKinds: 'METAL_KIND_FACTS', ShapeParts: 'SHAPE_PART_FACTS', PlanetKinds: 'PLANET_KIND_FACTS', AtomParts: 'ATOM_PART_FACTS', WaterShapes: 'WATER_SHAPE_FACTS', CometParts: 'COMET_PART_FACTS', LatLines: 'LAT_LINE_FACTS', TimeUnits: 'TIME_UNIT_FACTS', TrunkLayers: 'TRUNK_LAYER_FACTS', SeaLife: 'SEA_LIFE_FACTS', GiantMoons: 'GIANT_MOON_FACTS', FlowerParts: 'FLOWER_PART_FACTS', CaveDrips: 'CAVE_DRIP_FACTS', DuneShapes: 'DUNE_SHAPE_FACTS', InnerPlanets: 'INNER_PLANET_FACTS', SeaFloor: 'SEA_FLOOR_FACTS', HotWater: 'HOT_WATER_FACTS', IceCarved: 'ICE_CARVED_FACTS', FlatTops: 'FLAT_TOP_FACTS', MapParts: 'MAP_PART_FACTS', RomanNumerals: 'ROMAN_NUMERAL_FACTS', ElecPioneers: 'ELECPIONEERS_FACTS', EarthScientists: 'EARTHSCIENTISTS_FACTS', FourSeas: 'FOURSEAS_FACTS', LavaLands: 'LAVALANDS_FACTS', WeatherRecords: 'WEATHERRECORDS_FACTS', BodyMeasures: 'BODYMEASURES_FACTS', Glands: 'GLANDS_FACTS', Pinnipeds: 'PINNIPEDS_FACTS', Sequences: 'SEQUENCES_FACTS', Sands: 'SANDS_FACTS', SeaExplorers: 'SEAEXPLORERS_FACTS', Lightning: 'LIGHTNING_FACTS', IceAge: 'ICEAGE_FACTS', Penguins: 'PENGUINS_FACTS', FlightForces: 'FLIGHTFORCES_FACTS', SleepStages: 'SLEEPSTAGES_FACTS', Breezes: 'BREEZES_FACTS', Lighthouses: 'LIGHTHOUSES_FACTS', BaseUnits: 'BASEUNITS_FACTS', CalcTools: 'CALCTOOLS_FACTS', FamousLakes: 'FAMOUSLAKES_FACTS', BigCats: 'BIGCATS_FACTS', MeteoriteKinds: 'METEORITEKINDS_FACTS', PowerSources: 'POWERSOURCES_FACTS', DesertForms: 'DESERTFORMS_FACTS', AnimalSounds: 'ANIMALSOUNDS_FACTS', Motions: 'MOTIONS_FACTS', GlobalWinds: 'GLOBALWINDS_FACTS', NumberBases: 'NUMBERBASES_FACTS', RiverLoads: 'RIVERLOADS_FACTS', SpineParts: 'SPINEPARTS_FACTS', NaturePatterns: 'NATUREPATTERNS_FACTS', ElecTransport: 'ELECTRANSPORT_FACTS', ContinentPeaks: 'CONTINENTPEAKS_FACTS', EarthEons: 'EARTHEONS_FACTS', Camelids: 'CAMELIDS_FACTS', NamedWinds: 'NAMEDWINDS_FACTS', NoteValues: 'NOTEVALUES_FACTS', FrictionKinds: 'FRICTIONKINDS_FACTS', WeightUnits: 'WEIGHTUNITS_FACTS', CoastWaters: 'COASTWATERS_FACTS', CircuitParts: 'CIRCUITPARTS_FACTS', MathPioneers: 'MATHPIONEERS_FACTS', HeadGear: 'HEADGEAR_FACTS', BodyActions: 'BODYACTIONS_FACTS', Grasslands: 'GRASSLANDS_FACTS', RockMinerals: 'ROCKMINERALS_FACTS', Alloys: 'ALLOYS_FACTS', Ores: 'ORES_FACTS', ForcePioneers: 'FORCEPIONEERS_FACTS', WeatherWatch: 'WEATHERWATCH_FACTS', SkyColours: 'SKYCOLOURS_FACTS', FamousCanals: 'FAMOUSCANALS_FACTS', AnimalTails: 'ANIMALTAILS_FACTS', Corvids: 'CORVIDS_FACTS', ConeSlices: 'CONESLICES_FACTS', Sensors: 'SENSORS_FACTS', VoiceParts: 'VOICEPARTS_FACTS', Codes: 'CODES_FACTS', HillShapes: 'HILLSHAPES_FACTS', StarPatterns: 'STARPATTERNS_FACTS', SnowCrystals: 'SNOWCRYSTALS_FACTS', Fibres: 'FIBRES_FACTS', LookingTools: 'LOOKINGTOOLS_FACTS', SpringKinds: 'SPRINGKINDS_FACTS', SpinyAnimals: 'SPINYANIMALS_FACTS', HorseFamily: 'HORSEFAMILY_FACTS', PuzzleKinds: 'PUZZLEKINDS_FACTS', HairNails: 'HAIRNAILS_FACTS', ElecMusic: 'ELECMUSIC_FACTS', OceanCurrents: 'OCEANCURRENTS_FACTS', DrawTools: 'DRAWTOOLS_FACTS', Astronomers: 'ASTRONOMERS_FACTS', FamousCaves: 'FAMOUSCAVES_FACTS', MineralPowers: 'MINERALPOWERS_FACTS', IceShapes: 'ICESHAPES_FACTS', PlantMaterials: 'PLANTMATERIALS_FACTS', WorldInstruments: 'WORLDINSTRUMENTS_FACTS', SpinToys: 'SPINTOYS_FACTS', SpeedUnits: 'SPEEDUNITS_FACTS', WorldBoats: 'WORLDBOATS_FACTS', FamousTrains: 'FAMOUSTRAINS_FACTS', RecordTrees: 'RECORDTREES_FACTS', FamousCraft: 'FAMOUSCRAFT_FACTS', FlyingMachines: 'FLYINGMACHINES_FACTS', FamousTowers: 'FAMOUSTOWERS_FACTS', Naturalists: 'NATURALISTS_FACTS', Knots: 'KNOTS_FACTS', FamousGardens: 'FAMOUSGARDENS_FACTS', SeaTurtles: 'SEATURTLES_FACTS', Chemists: 'CHEMISTS_FACTS', Tunnels: 'TUNNELS_FACTS', NavTools: 'NAVTOOLS_FACTS', Composers: 'COMPOSERS_FACTS', Forests: 'FORESTS_FACTS', Painters: 'PAINTERS_FACTS', Kites: 'KITES_FACTS', DataUnits: 'DATAUNITS_FACTS', Waterfowl: 'WATERFOWL_FACTS', Aircraft: 'AIRCRAFT_FACTS', FamShips: 'FAMSHIPS_FACTS', Astronauts: 'ASTRONAUTS_FACTS', PlantMoves: 'PLANTMOVES_FACTS', Invented: 'INVENTED_FACTS', Platonic: 'PLATONIC_FACTS', StaticMach: 'STATICMACH_FACTS', Parrots: 'PARROTS_FACTS', Neurons: 'NEURONS_FACTS', SedMarks: 'SEDMARKS_FACTS', FrozenLand: 'FROZENLAND_FACTS', OddClouds: 'ODDCLOUDS_FACTS', LogicGates: 'LOGICGATES_FACTS', OddRocks: 'ODDROCKS_FACTS', KeepCount: 'KEEPCOUNT_FACTS', WeatherWonders: 'WEATHERWONDERS_FACTS', Seabirds: 'SEABIRDS_FACTS', Batteries: 'BATTERIES_FACTS', Poems: 'POEMS_FACTS', Craters: 'CRATERS_FACTS', PaintKinds: 'PAINTKINDS_FACTS', SaltFlats: 'SALTFLATS_FACTS', MathSigns: 'MATHSIGNS_FACTS', Deltas: 'DELTAS_FACTS', PlanetRings: 'PLANETRINGS_FACTS', Printing: 'PRINTING_FACTS', PaperCraft: 'PAPERCRAFT_FACTS', QuartzKinds: 'QUARTZKINDS_FACTS', StarEnds: 'STAR_END_FACTS', EarthSpheres: 'EARTH_SPHERE_FACTS', LeafColours: 'LEAF_COLOUR_FACTS', TempScales: 'TEMP_SCALE_FACTS', ForceBalance: 'FORCE_BALANCE_FACTS', ColourMix: 'COLOUR_MIX_FACTS', WaveParts: 'WAVE_PART_FACTS', Nets: 'NET_FACTS', ElementFamilies: 'ELEMENT_FAMILY_FACTS', SkyOptics: 'SKY_OPTICS_FACTS', InsectOrders: 'INSECT_ORDER_FACTS', Percents: 'PERCENT_FACTS', FourSides: 'FOUR_SIDE_FACTS', LengthUnits: 'LENGTH_UNIT_FACTS', Venn: 'VENN_FACTS', Mushrooms: 'MUSHROOM_FACTS', LeafParts: 'LEAFPART_FACTS', Lenses: 'LENS_FACTS', Arachnids: 'ARACHNID_FACTS', Reflexes: 'REFLEX_FACTS', PowerGrid: 'GRID_FACTS', Echinoderms: 'ECHINO_FACTS', Quadrants: 'QUADRANT_FACTS', ElecUnits: 'UNIT_FACTS', ShoreZones: 'SHORE_FACTS', MineralProps: 'MINERAL_FACTS', FourOps: 'FOUROPS_FACTS', Primates: 'PRIMATE_FACTS', Karst: 'KARST_FACTS', Flightless: 'FLIGHTLESS_FACTS', ElecMachines: 'ELECMACHINE_FACTS', DinoTimes: 'DINOTIME_FACTS', SandCoast: 'SANDCOAST_FACTS', BigRivers: 'BIGRIVER_FACTS', Lamps: 'LAMP_FACTS', Whales: 'WHALE_FACTS', Gems: 'GEM_FACTS', FloatIce: 'FLOATICE_FACTS', SeaHabitats: 'SEAHABITAT_FACTS', RedRocks: 'REDROCK_FACTS', Crustaceans: 'CRUSTACEAN_FACTS', ElecSense: 'ELECSENSE_FACTS', LivingLight: 'LIVINGLIGHT_FACTS', AnimalBuilders: 'ANIMALBUILDERS_FACTS', OldClocks: 'OLDCLOCKS_FACTS', Migrations: 'MIGRATIONS_FACTS', BigNumbers: 'BIGNUMBERS_FACTS', DwarfPlanets: 'DWARFPLANETS_FACTS', Faults: 'FAULTS_FACTS', Waterfalls: 'WATERFALLS_FACTS', FogFrost: 'FOGFROST_FACTS', Signals: 'SIGNALS_FACTS', Landmarks: 'LANDMARKS_FACTS', Bears: 'BEARS_FACTS', Numerals: 'NUMERALS_FACTS'
  };
  /* v1.112.1: the pages grouped by topic, in this order, each topic's pages
     in the order they came to the garden. Anything not listed here goes in
     a last group of its own, so a new page is never lost. */
  var TOPICS = [
    ['Plants and fungi', ['Compost', 'Bark', 'Socks', 'Bean', 'Bottle', 'Spores', 'Parts', 'PlantNeeds', 'SeedTravel', 'NewPlants', 'FlowerDye', 'PlantGroups', 'RainLayers', 'Pollinate', 'Roots', 'LeafTypes', 'PlantLives', 'Tropisms', 'TrunkLayers', 'FlowerParts', 'LeafColours', 'Mushrooms', 'LeafParts', 'RecordTrees', 'FamousGardens', 'Forests', 'PlantMoves']],
    ['Animals', ['Stash', 'Beaks', 'Moss', 'Choice', 'Blubber', 'WhereLive', 'Living', 'Nature', 'LifeWheel', 'Adapt', 'Senses', 'Awake', 'Metamorph', 'AnimalColours', 'CellKinds', 'Symmetry', 'BirdFeet', 'AnimalBuilders', 'Migrations', 'HeadGear', 'AnimalTails', 'SpinyAnimals', 'Naturalists', 'SeaTurtles']],
    /* v1.276.1: Animals had 25 pages again, the most of any topic, so the
       pages that sort animals into their groups (minibeasts, insects,
       backbones, mammals, molluscs, fish, amphibians and reptiles) are a
       topic of their own */
    ['Kinds of animal', ['BugKey', 'AnimalGroups', 'BugParts', 'MammalBabies', 'Molluscs', 'FishGroups', 'Amphibians', 'Reptiles', 'InsectOrders', 'Arachnids', 'Echinoderms', 'Primates', 'Flightless', 'Whales', 'Crustaceans', 'Bears', 'Pinnipeds', 'Penguins', 'BigCats', 'Camelids', 'Corvids', 'HorseFamily', 'Waterfowl', 'Parrots', 'Seabirds']],
    /* v1.202.1: Animals had 24 pages, far more than any other topic, so the
       pages about our own bodies are a topic of their own */
    ['Your body', ['Skeleton', 'HeartRate', 'Inherit', 'BloodTrip', 'Muscles', 'Organs', 'Joints', 'BrainParts', 'BloodCells', 'SkinLayers', 'BoneShapes', 'EyeParts', 'EarParts', 'Fingerprints', 'Microbes', 'Reflexes', 'Glands', 'SleepStages', 'SpineParts', 'BodyActions', 'VoiceParts', 'HairNails', 'Neurons']],
    ['Materials', ['Soil', 'Cabbage', 'Layers', 'Tub', 'Pepper', 'Chroma', 'Dissolve', 'Soak', 'States', 'Changes', 'Washing', 'Separate', 'Materials', 'ShapeChange', 'StateChange', 'HeatMove', 'Matter', 'MetalKinds', 'AtomParts', 'ElementFamilies', 'Alloys', 'Fibres', 'PlantMaterials', 'Chemists', 'Invented', 'PaintKinds', 'Printing', 'PaperCraft']],
    ['Weather and ice', ['IceArt', 'Wind', 'Melt', 'WaterCycle', 'SeasonSigns', 'Gauges', 'Storms', 'Glaciers', 'Fronts', 'SkyLayers', 'Precip', 'Climate', 'TempScales', 'SkyOptics', 'FloatIce', 'FogFrost', 'WeatherRecords', 'Breezes', 'GlobalWinds', 'NamedWinds', 'WeatherWatch', 'SnowCrystals', 'IceShapes', 'OddClouds', 'WeatherWonders']],
    ['Forces and magnets', ['Pendulum', 'Heli', 'Ramp', 'ShapeRace', 'Magnet', 'Compass', 'Lever', 'Gears', 'Pulley', 'Scales', 'PushPull', 'ForceKind', 'Machines', 'Bridges', 'LeverClass', 'EnergyStores', 'ForceBalance', 'FlightForces', 'Motions', 'FrictionKinds', 'ForcePioneers', 'SpringKinds', 'SpinToys', 'FamousTrains', 'FlyingMachines', 'Knots', 'Kites', 'Aircraft']],
    /* v1.229.1: and the four boards of shapes and lines, which had been
       put with the forces, are a topic of their own, with room for more
       about numbers */
    ['Shapes and measures', ['Triangles', 'Angles', 'Solids', 'LinePairs', 'Measures', 'Transforms', 'Polygons', 'Areas', 'Circles', 'ShapeParts', 'TimeUnits', 'MapParts', 'Nets', 'FourSides', 'LengthUnits', 'OldClocks', 'BodyMeasures', 'BaseUnits', 'NaturePatterns', 'WeightUnits', 'ConeSlices', 'DrawTools', 'SpeedUnits', 'FamousTowers', 'Tunnels', 'NavTools', 'Platonic']],
    /* v1.279.1: Shapes and numbers had 22 pages, as many as any topic, so
       the boards about numbers, charts and chances are a topic of their
       own, just after the shapes and measures */
    ['Numbers and data', ['Fractions', 'Charts', 'Chances', 'Primes', 'Integers', 'PlaceValue', 'Patterns', 'Averages', 'Decimals', 'RomanNumerals', 'Percents', 'Venn', 'Quadrants', 'FourOps', 'BigNumbers', 'Numerals', 'Sequences', 'CalcTools', 'NumberBases', 'MathPioneers', 'Codes', 'PuzzleKinds', 'DataUnits', 'KeepCount', 'MathSigns']],
    ['Light and sound', ['Prism', 'Band', 'Tele', 'Torch', 'Mirror', 'Puppet', 'Loudness', 'LightSource', 'Orchestra', 'LightPaths', 'SoundMedia', 'MirrorKinds', 'Spectrum', 'ColourMix', 'WaveParts', 'Lenses', 'LivingLight', 'Lighthouses', 'AnimalSounds', 'NoteValues', 'SkyColours', 'LookingTools', 'WorldInstruments', 'Composers', 'Painters', 'Poems']],
    ['Electricity', ['Balloon', 'Bulb', 'Circuits', 'Symbols', 'Brightness', 'Appliances', 'Renew', 'Energy', 'SeriesParallel', 'PowerGrid', 'ElecUnits', 'ElecMachines', 'Lamps', 'ElecSense', 'Signals', 'ElecPioneers', 'Lightning', 'PowerSources', 'ElecTransport', 'CircuitParts', 'Sensors', 'ElecMusic', 'StaticMach', 'LogicGates', 'Batteries']],
    /* v1.188.1: Earth and space had 25 pages, far more than any other
       topic, so it is three now, and the layers of the sky go with the
       weather */
    ['Rocks and the Earth', ['Fossil', 'RockTypes', 'Volcano', 'EarthLayers', 'SoilLayers', 'PlateEdges', 'Hardness', 'QuakeWaves', 'VolcanoTypes', 'HotWater', 'EarthSpheres', 'MineralProps', 'DinoTimes', 'Gems', 'Faults', 'EarthScientists', 'Sands', 'MeteoriteKinds', 'EarthEons', 'RockMinerals', 'Ores', 'MineralPowers', 'SedMarks', 'OddRocks', 'QuartzKinds']],
    /* v1.281.1: Rocks and the land had 22 pages, the most of any topic, so
       the boards about the shapes of the land (mountains, deserts, dunes,
       caves and what wears the land away) are a topic of their own, just
       after the rocks, volcanoes and the Earth beneath them */
    ['Landscapes', ['Erosion', 'Continents', 'Deserts', 'Mountains', 'Weathering', 'Biomes', 'LandShapes', 'CaveDrips', 'DuneShapes', 'IceCarved', 'FlatTops', 'Karst', 'SandCoast', 'RedRocks', 'Landmarks', 'LavaLands', 'IceAge', 'DesertForms', 'ContinentPeaks', 'Grasslands', 'HillShapes', 'FamousCaves', 'FrozenLand', 'Craters', 'SaltFlats']],
    ['Rivers and oceans', ['River', 'OceanZones', 'EarthWater', 'Oceans', 'Wetlands', 'Reefs', 'Tides', 'SeaMoves', 'WaterShapes', 'SeaLife', 'SeaFloor', 'ShoreZones', 'BigRivers', 'SeaHabitats', 'Waterfalls', 'FourSeas', 'SeaExplorers', 'FamousLakes', 'RiverLoads', 'CoastWaters', 'FamousCanals', 'OceanCurrents', 'WorldBoats', 'FamShips', 'Deltas']],
    ['Space', ['Planets', 'DayNight', 'Cycles', 'SkyBodies', 'Eclipses', 'MoonPhases', 'Galaxies', 'StarColours', 'Meteors', 'SunLayers', 'MoonFeatures', 'Spacecraft', 'Telescopes', 'StarLife', 'PlanetKinds', 'CometParts', 'LatLines', 'GiantMoons', 'InnerPlanets', 'StarEnds', 'DwarfPlanets', 'StarPatterns', 'Astronomers', 'FamousCraft', 'Astronauts', 'PlanetRings']]
  ];
  var OTHER = 'More things to find out';
  function topicOf(k) {
    for (var i = 0; i < TOPICS.length; i++) if (TOPICS[i][1].indexOf(k) >= 0) return TOPICS[i][0];
    return OTHER;
  }
  /* the counts each thing keeps of the goes she has finished */
  var COUNTS = ['days', 'n', 'rounds', 'walks', 'races', 'dips', 'jars'];
  /* lines that tell her how to try it at home, not facts */
  var TRY = /^(Try it|Try this|Only use|Ask a grown-up|Ask an adult)/;
  /* v1.285.1: words for the find box, in small letters, with curly
     apostrophes made straight */
  function fold(t) {
    return String(t || '').toLowerCase().replace(/[\u2018\u2019]/g, "'");
  }

  function factsOf(k) { var F = GG[FACTS[k]]; return Array.isArray(F) ? F : []; }

  /* v1.321.1: a whole number written with commas (1,234), and in words,
     the British way, with "and" after the hundreds and before a last
     group under a hundred: 1,234 is one thousand, two hundred and
     thirty-four; 1,005 is one thousand and five. Up to the trillions, as
     on the big numbers board */
  var ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
    'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  var BIG = ['', 'thousand', 'million', 'billion', 'trillion'];
  function small(n) {
    var h = Math.floor(n / 100), r = n % 100, out = h ? ONES[h] + ' hundred' : '';
    if (r) out += (h ? ' and ' : '') + (r < 20 ? ONES[r] : TENS[Math.floor(r / 10)] + (r % 10 ? '-' + ONES[r % 10] : ''));
    return out;
  }
  function words(n) {
    n = Math.floor(Math.abs(n || 0));
    if (!n) return 'zero';
    var G = [], out = '', first = true;
    while (n > 0) { G.push(n % 1000); n = Math.floor(n / 1000); }
    for (var i = G.length - 1; i >= 0; i--) {
      if (!G[i]) continue;
      if (!first) out += i === 0 && G[i] < 100 ? ' and ' : ', ';
      out += small(G[i]) + (BIG[i] ? ' ' + BIG[i] : '');
      first = false;
    }
    return out;
  }
  function digits(n) { return String(Math.floor(Math.abs(n || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function sum(o) { var t = 0; for (var k in o) if (o[k] && o[k].count > 0) t += o[k].count; return t; }

  GG.Notebook = {
    FACTS: FACTS,
    TOPICS: TOPICS,
    topicOf: topicOf,
    words: words,
    digits: digits,
    /* v1.321.1: her own garden in numbers, each one she has more than none
       of: [number, what it counts (one), (many)] */
    numbers: function (P) {
      var d = (GG.Save && GG.Save.data) || {};
      return [
        [sum(d.caught), 'bug caught', 'bugs caught'],
        [sum(d.caughtFish), 'fish caught', 'fish caught'],
        [sum(d.fruit), 'fruit picked', 'fruits picked'],
        [d.day || 0, 'day in the garden', 'days in the garden'],
        [Math.floor((d.steps | 0) / 2), 'pace walked', 'paces walked'],   // v1.335.1: two steps to a pace
        [P ? P.length : 0, 'page in this notebook', 'pages in this notebook'],
        [d.sparkles || 0, 'sparkle to spend', 'sparkles to spend']
      ].filter(function (r) { return r[0] > 0; });
    },
    fillNumbers: function (P) {
      var box = GG.$('nb-numbers');
      if (!box) return;
      while (box.firstChild) box.removeChild(box.firstChild);
      var N = this.numbers(P), top = 0;
      box.hidden = !N.length; this._nnOn = !!N.length;
      if (!N.length) return;
      box.appendChild(GG.el('b', '', 'Your garden in numbers'));
      N.forEach(function (r) {
        var ln = GG.el('span', 'line');
        ln.appendChild(GG.el('b', 'num', digits(r[0])));
        ln.appendChild(document.createTextNode(' ' + (r[0] === 1 ? r[1] : r[2]) + ': ' + words(r[0]) + '.'));
        box.appendChild(ln);
        if (r[0] > top) top = r[0];
      });
      /* v1.335.1: her paces as Roman miles, a thousand paces each, as on
         the body measures board */
      var pc = Math.floor(((GG.Save && GG.Save.data && GG.Save.data.steps) | 0) / 2), rm = Math.floor(pc / 1000);
      if (rm >= 1) box.appendChild(GG.el('span', 'line miles', 'Your ' + digits(pc) + ' paces make about ' + (rm === 1 ? 'one Roman mile' : digits(rm) + ' Roman miles') + ', at a thousand paces to the mile, the way the Romans counted.'));
      if (top >= 1000) {
        var g = 0, t = top; while (t >= 1000 && g < 4) { t = Math.floor(t / 1000); g++; }
        box.appendChild(GG.el('span', 'line big', 'Your biggest number, ' + digits(top) + ', is in the ' + BIG[g] + 's, like the numbers on the big numbers board.'));
      }
      this.fillWays();
    },
    /* v1.329.1: and her days in the garden written the old ways: in Roman
       numerals, and drawn in Egyptian, Babylonian and Maya numbers, as on
       the numerals board (GG.Numerals.paintWays), from 1 to 3,999 */
    fillWays: function () {
      var box = GG.$('nb-numbers'), N = GG.Numerals, day = Math.floor((GG.Save && GG.Save.data && GG.Save.data.day) || 0);
      if (!box || !N || !N.roman || !N.paintWays || !(day >= 1 && day <= 3999)) return;
      box.appendChild(GG.el('span', 'line ways', 'Day ' + digits(day) + ' in Roman numerals is ' + N.roman(day) + '. Here it is the way the Egyptians, the Babylonians and the Maya wrote numbers:'));
      var cv = document.createElement('canvas'), W = 330, H = 120, r = Math.min(3, window.devicePixelRatio || 1);
      cv.id = 'nb-ways'; cv.width = Math.round(W * r); cv.height = Math.round(H * r);
      cv.style.width = W + 'px'; cv.style.maxWidth = '100%'; cv.style.height = 'auto';
      cv.setAttribute('role', 'img');
      cv.setAttribute('aria-label', 'Day ' + day + ' in Egyptian, Babylonian and Maya numbers');
      var c = cv.getContext('2d');
      if (c) { c.scale(r, r); N.paintWays(c, day, W, H); }
      box.appendChild(cv);
    },
    /* the topics in order, each with the pages she has in it and how many
       pages it has in all; topics with none of her pages yet are left out */
    groups: function (P) {
      var names = TOPICS.map(function (t) { return t[0]; }).concat([OTHER]), G = {};
      names.forEach(function (n) { G[n] = { name: n, pages: [], total: 0 }; });
      (GG.STATIONS || []).forEach(function (k) { if (nameOf(k) && factsOf(k).length) G[topicOf(k)].total++; });
      P.forEach(function (p) { G[topicOf(p.k)].pages.push(p); });
      return names.map(function (n) { return G[n]; }).filter(function (g) { return g.pages.length; });
    },
    /* has she finished at least one go at it? */
    tried: function (k) {
      if (GG.Today && GG.Today.days && GG.Today.days(k) > 0) return true;
      var S = GG[k], s = S && S.peek ? S.peek() : null;
      if (!s) return false;
      for (var i = 0; i < COUNTS.length; i++) if (s[COUNTS[i]] > 0) return true;
      return !!(s.got && typeof s.got === 'object' && Object.keys(s.got).length);
    },
    /* the pages she has, in the order the things to do came to the garden */
    pages: function () {
      var self = this, out = [];
      (GG.STATIONS || []).forEach(function (k) {
        var nm = nameOf(k), F = factsOf(k);
        if (nm && F.length && self.tried(k)) out.push({ k: k, name: cap(nm), facts: F });
      });
      return out;
    },
    /* one fact a day from her pages: the same all day, a new one tomorrow */
    /* v1.307.1: every fact on her pages, with the page it is from */
    facts: function (P) {
      var all = [];
      P.forEach(function (p) { p.facts.forEach(function (f) { if (!TRY.test(f)) all.push({ k: p.k, name: p.name, fact: f }); }); });
      return all;
    },
    today: function (P) {
      var all = this.facts(P);
      if (!all.length) return null;
      var d = GG.Time ? GG.Time.day : 0, h = (d * 2654435761) >>> 0;
      return all[h % all.length];
    },
    open: function () {
      var P = this.pages(), total = 0;
      (GG.STATIONS || []).forEach(function (k) { if (nameOf(k) && factsOf(k).length) total++; });
      var head = GG.$('nb-head'), tf = GG.$('nb-today'), ul = GG.$('nb-list');
      if (head) head.textContent = !P.length ? 'Your notebook is empty for now. Each thing to do near your house adds a page here once you have tried it.' :
        'You have ' + P.length + ' of ' + total + ' pages, sorted by topic. Each thing to do near your house adds a page once you have tried it. Tap a page to read it.';
      /* v1.97: the quiz of the day */
      var qz = GG.$('nb-quiz');
      if (qz) {
        while (qz.firstChild) qz.removeChild(qz.firstChild);
        var QS = GG.Quiz ? GG.Quiz.status() : null;
        qz.hidden = !QS; this._qzOn = !!QS;
        if (QS) {
          qz.appendChild(GG.el('b', '', 'Quiz of the day'));
          qz.appendChild(GG.el('span', 'line', QS.text));
          /* v1.314.1: her quiz days so far */
          var tt = GG.Quiz.tallyText ? GG.Quiz.tallyText() : '';
          if (QS.ready || QS.done) { if (tt) qz.appendChild(GG.el('span', 'line tally', tt)); }
          if (QS.ready) {
            var qb = GG.el('button', 'btn primary', 'Take today\u2019s quiz');
            qb.addEventListener('click', function () { if (GG.Sfx && GG.Sfx.click) GG.Sfx.click(); GG.UI.close('screen-notebook'); GG.Quiz.open(); });
            qz.appendChild(qb);
          }
          /* v1.295.1: once today's quiz is done, three more just for fun */
          if (QS.done && GG.Quiz.canFun && GG.Quiz.canFun()) {
            var fb = GG.el('button', 'btn', 'Three more, just for fun');
            fb.addEventListener('click', function () { if (GG.Sfx && GG.Sfx.click) GG.Sfx.click(); GG.UI.close('screen-notebook'); GG.Quiz.open(true); });
            qz.appendChild(fb);
          }
        }
      }
      var T = this.today(P);
      if (tf) {
        while (tf.firstChild) tf.removeChild(tf.firstChild);
        tf.hidden = !T; this._tfOn = !!T;
        if (T) {
          var fromOf = function (F) { return 'From your page on ' + F.name.charAt(0).toLowerCase() + F.name.slice(1) + '.'; };
          var fh = GG.el('b', '', 'A fact to remember today'), fx = GG.el('span', 'fact', T.fact), fr = GG.el('span', 'from', fromOf(T));
          tf.appendChild(fh); tf.appendChild(fx); tf.appendChild(fr);
          /* v1.307.1: Another fact, from any page she has found, one at a
             time in a shuffled order, so none comes round again until she
             has seen them all; today's fact stays today's fact */
          var FA = this.facts(P), self = this, cur = T;
          /* v1.308.1: Open this page, under the fact, opens the page it is
             from, further down the notebook, with all its facts */
          var ob = GG.el('button', 'btn small nbopen', 'Open this page');
          ob.addEventListener('click', function () {
            if (GG.Sfx && GG.Sfx.click) GG.Sfx.click();
            self.openPage(cur.k);
          });
          if (FA.length > 1) {
            var ab = GG.el('button', 'btn small nbmore', 'Another fact');
            ab.addEventListener('click', function () {
              if (GG.Sfx && GG.Sfx.click) GG.Sfx.click();
              if (!self._deck || !self._deck.length || self._deckN !== FA.length) {
                var D = []; for (var j = 0; j < FA.length; j++) if (FA[j].fact !== fx.textContent) D.push(j);
                for (var m = D.length - 1; m > 0; m--) { var r = Math.floor(Math.random() * (m + 1)), tmp = D[m]; D[m] = D[r]; D[r] = tmp; }
                self._deck = D; self._deckN = FA.length;
              }
              var F = FA[self._deck.pop()];
              cur = F;
              fh.textContent = 'Another fact from your notebook';
              fx.textContent = F.fact; fr.textContent = fromOf(F);
            });
            tf.appendChild(ab);
          }
          if (T.k) {
            var row = GG.el('div', 'nbfactbtns');
            if (FA.length > 1) row.appendChild(tf.lastChild);
            row.appendChild(ob);
            tf.appendChild(row);
          }
        }
      }
      this.fillNumbers(P);   // v1.321.1
      /* v1.187.1: the list is made again only when she has a new page (or
         a page has moved topic); otherwise the one already made is kept,
         with every page shut */
      var key = P.map(function (p) { return p.k + ':' + topicOf(p.k); }).join(' ');
      if (ul && key === this._key && ul.firstChild) {
        var D = this._dets || [];
        for (var i = 0; i < D.length; i++) if (D[i].open) D[i].open = false;
        /* v1.302.1: a favourite may have been added or taken off on a
           table's own card since the list was made */
        (this._favFns || []).forEach(function (f) { f(); });
      } else if (ul) {
        var dets = this._dets = [], refs = this._refs = [], tops = this._tops = [], tnames = this._tnames = [], rows = this._rows = [], favFns = this._favFns = [];
        this._key = key; this._fill2 = null; this._near = null;
        while (ul.firstChild) ul.removeChild(ul.firstChild);
        this.groups(P).forEach(function (g) {
         var gl = GG.el('li', 'topic'), hd = GG.el('div', 'topic-head'), pl = GG.el('ul', 'pages');
         hd.appendChild(GG.el('b', '', g.name));
         /* v1.296.1: a topic with every page found says so, in gold */
         var full = g.total > 1 && g.pages.length >= g.total;
         hd.appendChild(GG.el('span', 'count' + (full ? ' full' : ''), full ? 'All ' + g.total + ' pages \u2726' : g.pages.length + ' of ' + g.total + (g.total === 1 ? ' page' : ' pages')));
         /* v1.311.1: Quiz me on the whole topic, once she has got questions
            right at two or more of its pages: up to three, from different
            pages, just for fun */
         if (GG.Quiz && GG.Quiz.openTopic) {
           var tq = GG.el('button', 'btn small nbtquiz', 'Quiz me'), tks = g.pages.map(function (p) { return p.k; }), tn = g.name;
           tq.type = 'button';
           tq.setAttribute('aria-label', 'Quiz me on the pages of ' + tn);
           tq.addEventListener('click', function () {
             if (GG.Sfx && GG.Sfx.click) GG.Sfx.click();
             GG.UI.close('screen-notebook');
             GG.Quiz.openTopic(tn, tks);
           });
           var showT = function () { tq.hidden = GG.Quiz.topicPages(tks) < 2; };
           showT(); favFns.push(showT);
           hd.appendChild(tq);
         }
         gl.appendChild(hd);
         gl.appendChild(pl);
         ul.appendChild(gl);
         tops.push(gl); tnames.push(g.name);
         g.pages.forEach(function (p) {
          var li = GG.el('li', 'page'), det = GG.el('details'), sm = GG.el('summary');
          dets.push(det);
          sm.appendChild(GG.el('b', '', p.name));
          /* v1.298.1: a gold star after the name of a page she keeps among her favourites */
          var fm = GG.el('span', 'favmark', '\u2726');
          fm.hidden = !(GG.Today && GG.Today.isFav && GG.Today.isFav(p.k));
          fm.setAttribute('aria-label', 'a favourite');
          sm.appendChild(fm);
          var nf = p.facts.filter(function (f) { return !TRY.test(f); }).length;
          sm.appendChild(GG.el('span', 'count', nf + (nf === 1 ? ' fact' : ' facts')));
          det.appendChild(sm);
          /* v1.187.1: a page's facts are written out the first time she
             opens it, not every time the notebook opens (115 pages hold
             about a thousand facts) */
          var ol = GG.el('ul', 'facts'), F = p.facts;
          function fill() {
            if (ol.firstChild) return;
            F.forEach(function (f) { ol.appendChild(GG.el('li', TRY.test(f) ? 'try' : '', f)); });
          }
          sm.addEventListener('click', fill);
          det.addEventListener('toggle', fill);
          det.appendChild(ol);
          /* v1.310.1: Quiz me, under the facts: the questions she has got
             right at this thing to do, again, just for fun. Shown once she
             has one, indoors too */
          if (GG.Quiz && GG.Quiz.openPage) {
            var qb = GG.el('button', 'btn small nbquiz', 'Quiz me'), qk = p.k;
            qb.setAttribute('aria-label', 'Quiz me on ' + p.name.charAt(0).toLowerCase() + p.name.slice(1));
            qb.addEventListener('click', function () {
              if (GG.Sfx && GG.Sfx.click) GG.Sfx.click();
              GG.UI.close('screen-notebook');
              GG.Quiz.openPage(qk);
            });
            var showQ = function () { qb.hidden = !GG.Quiz.pageQs(qk).length; };
            showQ(); favFns.push(showQ);
            det.appendChild(qb);
          }
          /* v1.285.1: the words the find box looks through: the page's name
             and all its facts */
          refs.push({ k: p.k, li: li, det: det, fill: fill, hay: fold(p.name + ' ' + F.join(' ')) });
          /* v1.283.1: and a Go there button under the facts, which walks
             her back to that thing to do (only out in the garden) */
          var S = GG[p.k];
          if (S && typeof S.front === 'function' && typeof S.spotReady === 'function' && GG.Today && GG.Today.goWhenReady) {
            var go = GG.el('button', 'btn small nbgo', 'Go there'), k = p.k;
            go.setAttribute('aria-label', 'Walk to ' + p.name.charAt(0).toLowerCase() + p.name.slice(1));
            go.addEventListener('click', function () {
              if (GG.Sfx && GG.Sfx.click) GG.Sfx.click();
              GG.UI.close('screen-notebook');
              GG.Today.goWhenReady(k);
            });
            /* v1.298.1: and before it, a button that keeps this thing to do
               among her favourites (tapped again, it takes it off), for the
               topic menu in Things to do today. Shown indoors too */
            var fv = GG.el('button', 'btn small nbfav', '');
            var showFav = function () {
              var on = GG.Today.isFav(k);
              fv.textContent = on ? 'A favourite \u2726' : 'Add to favourites';
              fv.setAttribute('aria-pressed', on ? 'true' : 'false');
              fv.classList.toggle('on', on);
              fm.hidden = !on;
            };
            showFav(); favFns.push(showFav);
            fv.addEventListener('click', function () {
              if (GG.Sfx && GG.Sfx.click) GG.Sfx.click();
              GG.Today.setFav(k, !GG.Today.isFav(k));
              showFav();
              /* v1.309.1: the favourites button shows once she has one */
              if (GG.Notebook && GG.Notebook.favButton) GG.Notebook.favButton();
            });
            det.appendChild(fv);
            det.appendChild(go);
          }
          li.appendChild(det);
          pl.appendChild(li);
         });
        });
        /* v1.284.1: and last, the things to do she has not tried yet, by
           topic, each with a Go there button, so she can find the ones she
           has missed (their facts stay closed until she tries them) */
        var tried = {}, left = [];
        P.forEach(function (p) { tried[p.k] = 1; });
        var tn = TOPICS.map(function (t) { return t[0]; }).concat([OTHER]);
        (GG.STATIONS || []).forEach(function (k) { if (!tried[k] && nameOf(k) && factsOf(k).length) left.push(k); });
        left.sort(function (a, b) { return (tn.indexOf(topicOf(a)) - tn.indexOf(topicOf(b))) || (GG.STATIONS.indexOf(a) - GG.STATIONS.indexOf(b)); });
        var fd = GG.$('nb-find');
        if (fd) {
          while (fd.firstChild) fd.removeChild(fd.firstChild);
          fd.hidden = !(left.length && P.length);
          this._fdOn = !fd.hidden;
        }
        if (fd && left.length && P.length) {
          var hd2 = GG.el('div', 'topic-head'), box2 = GG.el('div', 'findbox'), det2 = GG.el('details'), sm2 = GG.el('summary');
          hd2.appendChild(GG.el('b', '', 'Still to find'));
          var c2 = GG.el('span', 'count', left.length + (left.length === 1 ? ' page' : ' pages'));
          hd2.appendChild(c2);
          this._c2 = c2; this._n2 = left.length; this._det2 = det2;
          /* v1.287.1: a button to walk to the nearest of them, wherever
             she is in the garden (only out in the garden) */
          var near = GG.el('button', 'btn small nbgo nbnear', 'Go to the nearest one'), self2 = this;
          near.setAttribute('aria-label', 'Walk to the nearest thing to do you have not tried yet');
          near.addEventListener('click', function () {
            var k = self2.nearest(left);
            if (!k) return;
            if (GG.Sfx && GG.Sfx.click) GG.Sfx.click();
            GG.UI.close('screen-notebook');
            GG.Today.goWhenReady(k);
          });
          this._near = near;
          fd.appendChild(hd2);
          dets.push(det2);
          sm2.appendChild(GG.el('b', '', 'The things to do you have not tried yet'));
          det2.appendChild(sm2);
          var ol2 = GG.el('ul', 'tofind-list');
          var fill2 = function () {
            if (ol2.firstChild) return;
            left.forEach(function (k) {
              var row = GG.el('li'), wh = GG.el('span', 'what'), S2 = GG[k];
              wh.appendChild(GG.el('b', '', cap(nameOf(k))));
              wh.appendChild(GG.el('span', 'tp', topicOf(k)));
              row.appendChild(wh);
              if (S2 && typeof S2.front === 'function' && typeof S2.spotReady === 'function' && GG.Today && GG.Today.goWhenReady) {
                var go2 = GG.el('button', 'btn small nbgo', 'Go there');
                go2.setAttribute('aria-label', 'Walk to ' + nameOf(k));
                go2.addEventListener('click', function () {
                  if (GG.Sfx && GG.Sfx.click) GG.Sfx.click();
                  GG.UI.close('screen-notebook');
                  GG.Today.goWhenReady(k);
                });
                row.appendChild(go2);
              }
              ol2.appendChild(row);
              rows.push({ li: row, hay: fold(nameOf(k) + ' ' + topicOf(k)) });
            });
          };
          this._fill2 = fill2;
          sm2.addEventListener('click', fill2);
          det2.addEventListener('toggle', fill2);
          det2.appendChild(ol2);
          if (GG.Today && GG.Today.goWhenReady) fd.appendChild(near);
          box2.appendChild(det2); fd.appendChild(box2);
        }
      }
      /* v1.285.1: the find box, once she has a few pages; it starts empty
         each time the notebook opens */
      var sb = GG.$('nb-search'), qi = GG.$('nb-q');
      if (qi && !this._qBound) {
        this._qBound = true;
        var self = this;
        qi.addEventListener('input', function () { self.find(qi.value); });
        qi.addEventListener('search', function () { self.find(qi.value); });
        /* Enter puts the phone keyboard away */
        qi.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); qi.blur(); } });
      }
      /* v1.309.1: and beside it, once she keeps a favourite among her pages,
         a button that shows only her favourites (tapped again, every page);
         every page shows again each time the notebook opens */
      var fo = GG.$('nb-favonly'), self2 = this;
      if (fo && !this._foBound) {
        this._foBound = true;
        fo.addEventListener('click', function () {
          if (GG.Sfx && GG.Sfx.click) GG.Sfx.click();
          self2.favOnly(!self2._favOnly);
        });
      }
      /* v1.312.1: and Quiz me on my favourites, once she has got questions
         right at two or more of her favourite pages: up to three of them,
         from different pages, just for fun */
      var fq = GG.$('nb-favquiz');
      if (fq && !this._fqBound && GG.Quiz && GG.Quiz.openTopic) {
        this._fqBound = true;
        fq.addEventListener('click', function () {
          if (GG.Sfx && GG.Sfx.click) GG.Sfx.click();
          var ks = self2.favKeys();
          GG.UI.close('screen-notebook');
          GG.Quiz.openTopic('your favourites', ks, true);
        });
      }
      this._favOnly = false;
      if (sb) sb.hidden = P.length < 3;
      if (qi) qi.value = '';
      this.favOnly(false);
      /* v1.283.1: the Go there buttons show only out in the garden */
      var out = !(GG.debugScene && GG.debugScene() === 'world'), fd0 = GG.$('nb-find');
      if (ul) ul.classList.toggle('nogo', out);
      if (fd0) fd0.classList.toggle('nogo', out);
      GG.UI.open('screen-notebook');
      var scr = GG.$('screen-notebook'), body = scr && scr.querySelector('.body');
      if (body) body.scrollTop = 0;
    },
    /* v1.287.1: of the things to do in L, the one whose front is nearest
       to her, among those whose place is worked out (the first in L if
       none is yet) */
    nearest: function (L) {
      var P = GG.Player, best = null, bd = Infinity;
      for (var i = 0; i < (L || []).length; i++) {
        var S = GG[L[i]];
        if (!S || typeof S.spotReady !== 'function' || !S.spotReady() || typeof S.front !== 'function') continue;
        var f = S.front();
        if (!f || !P) continue;
        var d = (f.x - P.x) * (f.x - P.x) + (f.y - P.y) * (f.y - P.y);
        if (d < bd) { bd = d; best = L[i]; }
      }
      return best || (L && L[0]) || null;
    },
    /* v1.285.1: find the pages with every word she types in their name or
       facts (part of a word will do: volc finds volcanoes), and the things
       still to find with them in their name. The rest hide, with the quiz
       and the fact of the day, so what she finds is just under the box; a
       few pages found open by themselves. An empty box shows everything. */
    find: function (q) {
      var W = fold(q).split(/\s+/).filter(Boolean), on = W.length > 0, i, fav = !!this._favOnly;
      var isFav = function (k) { return !!(GG.Today && GG.Today.isFav && GG.Today.isFav(k)); };
      function has(h) { for (var j = 0; j < W.length; j++) if (h.indexOf(W[j]) < 0) return false; return true; }
      var R = this._refs || [], got = [];
      for (i = 0; i < R.length; i++) {
        var m = (!on || has(R[i].hay)) && (!fav || isFav(R[i].k));
        R[i].li.hidden = !m;
        if (on && m) got.push(R[i]);
      }
      (this._tops || []).forEach(function (t) { t.hidden = (on || fav) && !t.querySelector('li.page:not([hidden])'); });
      for (i = 0; i < got.length && got.length <= 3; i++) { got[i].fill(); got[i].det.open = true; }
      if (!on) for (i = 0; i < R.length; i++) R[i].det.open = false;
      var fd = GG.$('nb-find'), n2 = 0;
      if (fd && this._fill2) {
        if (on) this._fill2();
        (this._rows || []).forEach(function (r) { var m2 = !on || has(r.hay); r.li.hidden = !m2; if (m2) n2++; });
        fd.hidden = !this._fdOn || (on && !n2) || fav;
        if (this._det2) this._det2.open = on && n2 > 0;
        if (this._c2) { var n = on ? n2 : this._n2; this._c2.textContent = n + (n === 1 ? ' page' : ' pages'); }
      }
      if (this._near) this._near.hidden = on || fav;
      var qz = GG.$('nb-quiz'), tf = GG.$('nb-today'), no = GG.$('nb-none');
      if (qz) qz.hidden = on || !this._qzOn;
      if (tf) tf.hidden = on || !this._tfOn;
      var nn = GG.$('nb-numbers');
      if (nn) nn.hidden = on || fav || !this._nnOn;
      if (no) no.hidden = fav || !on || got.length + (on ? n2 : 0) > 0;
      var nf = GG.$('nb-nofav');
      if (nf) nf.hidden = !fav || !on || got.length > 0;
      return got.length + n2;
    },
    /* v1.309.1: show only the pages she keeps among her favourites (on), or
       every page again; the find box still narrows them. The button shows
       only while she has a favourite among her pages */
    favOnly: function (on) {
      var R = this._refs || [], n = 0, fo = GG.$('nb-favonly'), qi = GG.$('nb-q');
      for (var i = 0; i < R.length; i++) if (GG.Today && GG.Today.isFav && GG.Today.isFav(R[i].k)) n++;
      this._favOnly = !!on && n > 0;
      if (fo) {
        fo.hidden = !n;
        fo.setAttribute('aria-pressed', this._favOnly ? 'true' : 'false');
        fo.textContent = this._favOnly ? 'Show every page' : 'Only my favourites \u2726';
      }
      this.favQuiz();
      this.find(qi ? qi.value : '');
      return this._favOnly;
    },
    /* v1.309.1: after a favourite is added or taken off in the notebook, the
       button shows or hides; a page taken off stays in view until the
       notebook opens again, unless she has no favourites left */
    favButton: function () {
      var R = this._refs || [], n = 0, fo = GG.$('nb-favonly');
      for (var i = 0; i < R.length; i++) if (GG.Today && GG.Today.isFav && GG.Today.isFav(R[i].k)) n++;
      if (!n && this._favOnly) return this.favOnly(false);
      if (fo) fo.hidden = !n;
      this.favQuiz();
      return this._favOnly;
    },
    /* v1.312.1: the things to do among her pages that she keeps among her
       favourites */
    favKeys: function () {
      var R = this._refs || [], out = [];
      for (var i = 0; i < R.length; i++) if (GG.Today && GG.Today.isFav && GG.Today.isFav(R[i].k)) out.push(R[i].k);
      return out;
    },
    /* and Quiz me on my favourites shows once she has got questions right
       at two or more of them */
    favQuiz: function () {
      var fq = GG.$('nb-favquiz');
      if (fq) fq.hidden = !(GG.Quiz && GG.Quiz.topicPages && GG.Quiz.topicPages(this.favKeys()) >= 2);
    },
    /* v1.308.1: open the page for thing to do k, with its facts, and bring
       it into view, shining for a moment; true if there is one */
    openPage: function (k) {
      var R = this._refs || [], r = null;
      for (var i = 0; i < R.length; i++) if (R[i].k === k) { r = R[i]; break; }
      if (!r) return false;
      /* a word in the find box, or showing only her favourites (v1.309.1),
         may be hiding it */
      var qi = GG.$('nb-q');
      if (r.li.hidden) {
        if (qi) qi.value = '';
        this.favOnly(this._favOnly && !!(GG.Today && GG.Today.isFav && GG.Today.isFav(k)));
      }
      r.fill(); r.det.open = true;
      var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (r.li.scrollIntoView) r.li.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
      r.li.classList.remove('shine'); void r.li.offsetWidth; r.li.classList.add('shine');
      setTimeout(function () { r.li.classList.remove('shine'); }, 1600);
      return true;
    },
    /* v1.311.1: bring topic name into view, its heading shining for a
       moment (showing every page first if a word in the find box, or only
       her favourites, hides it); true if there is one */
    openTopic: function (name) {
      var T = this._tops || [], N = this._tnames || [], i = N.indexOf(name), gl = i < 0 ? null : T[i];
      if (!gl) return false;
      if (gl.hidden) {
        var qi = GG.$('nb-q');
        if (qi) qi.value = '';
        this.favOnly(false);
      }
      var hd = gl.firstChild, calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (hd && hd.scrollIntoView) hd.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
      if (hd) {
        hd.classList.remove('shine'); void hd.offsetWidth; hd.classList.add('shine');
        setTimeout(function () { hd.classList.remove('shine'); }, 1600);
      }
      return true;
    },
    /* v1.301.1: if she has every page of topic t (P: her pages), how many
       there are; 0 if one or more is still to find, or it is the last group */
    topicDone: function (t, P) {
      if (!t || t === OTHER) return 0;
      var n = 0, have = {};
      (P || this.pages()).forEach(function (p) { have[p.k] = 1; });
      var L = GG.STATIONS || [];
      for (var i = 0; i < L.length; i++) {
        if (!nameOf(L[i]) || !factsOf(L[i]).length || topicOf(L[i]) !== t) continue;
        if (!have[L[i]]) return 0;
        n++;
      }
      return n;
    },
    /* v1.97.1: a little note when a new page is added, and once when the
       quiz of the day first opens, so she knows to look. The pages she
       already had when this came in are counted quietly. Only when nothing
       else is on the screen, a few times a minute at most. */
    tick: function (dt) {
      this._t = (this._t || 0) + dt;
      if (this._t < 2) return;
      this._t = 0;
      if (!GG.Save || !GG.Save.data || !GG.UI || GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      var S = GG.Save.data, N = S.nbnews, P = this.pages(), i;
      if (!N || typeof N !== 'object' || !N.had || typeof N.had !== 'object') {
        N = S.nbnews = { had: {}, quiz: N && N.quiz ? 1 : 0 };
        for (i = 0; i < P.length; i++) N.had[P[i].k] = 1;
        GG.Save.save();
        return;
      }
      for (i = 0; i < P.length; i++) {
        if (N.had[P[i].k]) continue;
        N.had[P[i].k] = 1; GG.Save.save();
        /* v1.301.1: when that page is the last one of its topic, she is told
           she has found every page in it */
        var tp = topicOf(P[i].k), all = this.topicDone(tp, P);
        GG.UI.toast('A new page in your science notebook: ' + P[i].name.charAt(0).toLowerCase() + P[i].name.slice(1) + ', under ' + tp.toLowerCase() + '. ' +
          (all ? 'That is every page in ' + tp + ': all ' + all + ' \u2726. Open it from the Garden Menu.' : 'Open it from the Garden Menu.'), all ? 7000 : 5200);
        if (all && GG.Sfx && GG.Sfx.unlocked) GG.Sfx.unlocked();
        return;
      }
      if (!N.quiz && GG.Quiz && GG.Quiz.pool().length >= GG.Quiz.PER_DAY) {
        N.quiz = 1; GG.Save.save();
        GG.UI.toast('The quiz of the day is ready in your science notebook, in the Garden Menu.', 5200);
      }
    },
    init: function () {
      var self = this, b = GG.$('menu-notebook');
      if (b) b.addEventListener('click', function () { if (GG.Sfx && GG.Sfx.click) GG.Sfx.click(); GG.UI.close('screen-menu'); self.open(); });
    }
  };
})(window.GG = window.GG || {});
