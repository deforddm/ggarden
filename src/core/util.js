/* Small helpers shared by everything. */
(function (GG) {
  'use strict';

  GG.clamp = function (v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); };
  GG.lerp = function (a, b, t) { return a + (b - a) * t; };
  GG.dist2 = function (ax, ay, bx, by) { var dx = ax - bx, dy = ay - by; return dx * dx + dy * dy; };
  GG.dist = function (ax, ay, bx, by) { return Math.sqrt(GG.dist2(ax, ay, bx, by)); };
  GG.rand = function (a, b) { return a + Math.random() * (b - a); };
  GG.randInt = function (a, b) { return Math.floor(a + Math.random() * (b - a + 1)); };
  GG.pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };
  GG.angLerp = function (a, b, t) {
    var d = ((b - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    return a + d * t;
  };

  /* v1.33.1: FRESH PICTURES. The game keeps a great many small pictures it
     painted once (plants, trees, ground, the girl's poses) and stamps them
     every frame. A phone can spoil pictures kept in its graphics memory -
     when the game goes into the background, or when the phone runs short -
     and a spoiled picture shows as coloured static. Every keeper of
     pictures signs up here with a way to forget them; GG.freshPictures()
     forgets them all, and each is painted again, fresh, as it is needed.
     It is called when the game comes back from the background and when the
     phone says the screen's drawing was lost. */
  var freshHooks = [];
  GG.onFreshPictures = function (fn) { freshHooks.push(fn); };
  GG.freshPictures = function () {
    for (var i = 0; i < freshHooks.length; i++) { try { freshHooks[i](); } catch (e) {} }
    GG.freshCount = (GG.freshCount || 0) + 1;
  };

  // Deterministic pseudo-random, so the world looks the same every visit.
  function hash2(x, y, seed) {
    var h = x * 374761393 + y * 668265263 + (seed || 0) * 2246822519;
    h = (h ^ (h >> 13)) * 1274126177;
    h = h ^ (h >> 16);
    return ((h >>> 0) % 100000) / 100000;
  }
  GG.hash2 = hash2;
  /* v1.32.1: calls hash2 directly and does the blending in place, the same
     sums in the same order, so every value is exactly what it was */
  GG.noise2 = function (x, y, seed) {
    var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    var u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    var a = hash2(xi, yi, seed), b = hash2(xi + 1, yi, seed);
    var c = hash2(xi, yi + 1, seed), d = hash2(xi + 1, yi + 1, seed);
    var top = a + (b - a) * u, bot = c + (d - c) * u;
    return top + (bot - top) * v;
  };
  /* v1.57.1: the same noise as GG.noise2 for one seed, for a run of
     samples that sit close together (a chunk of ground, row by row). It
     keeps the four corner values of the square it used last, so a sample in
     the same square needs no new ones. The sums are the very same, in the
     same order, so every value is exactly what GG.noise2 gives. */
  GG.noiseCache = function (seed) {
    var lx = NaN, ly = NaN, a = 0, b = 0, c = 0, d = 0;
    return function (x, y) {
      var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      var u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
      if (xi !== lx || yi !== ly) {
        a = hash2(xi, yi, seed); b = hash2(xi + 1, yi, seed);
        c = hash2(xi, yi + 1, seed); d = hash2(xi + 1, yi + 1, seed);
        lx = xi; ly = yi;
      }
      var top = a + (b - a) * u, bot = c + (d - c) * u;
      return top + (bot - top) * v;
    };
  };
  GG.mulberry32 = function (a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  /* v1.87.2: the order to show a question's answers in. It is shuffled, so
     the right answer is not always the first one, and stays the same all
     day, so the buttons do not jump about if she closes the card and comes
     back. Returns the answers' own numbers in the order to show them. */
  GG.answerOrder = function (key, n) {
    var s = key + '|' + ((GG.Time && GG.Time.day) || 0), h = 2166136261, i;
    for (i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    var r = GG.mulberry32(h >>> 0), o = [];
    for (i = 0; i < n; i++) o.push(i);
    for (i = n - 1; i > 0; i--) { var k = Math.floor(r() * (i + 1)), t = o[i]; o[i] = o[k]; o[k] = t; }
    return o;
  };

  GG.roundRect = function (ctx, x, y, w, h, r) {
    var rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  };

  /* Art code asks for the same few hundred shades every frame, so the
     answers are remembered. The map is bounded: if something ever asks for
     an endless run of different shades, it is simply cleared and refilled. */
  var shadeMemo = new Map(), SHADE_CAP = 4096;
  GG.shade = function (hex, amt) {
    var key = hex + '|' + amt;
    var hit = shadeMemo.get(key);
    if (hit !== undefined) return hit;
    var out = shadeRaw(hex, amt);
    if (shadeMemo.size >= SHADE_CAP) shadeMemo.clear();
    shadeMemo.set(key, out);
    return out;
  };
  function shadeRaw(hex, amt) {
    var n = parseInt(hex.slice(1), 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    if (amt > 0) { r += (255 - r) * amt; g += (255 - g) * amt; b += (255 - b) * amt; }
    else { r *= (1 + amt); g *= (1 + amt); b *= (1 + amt); }
    return 'rgb(' + (r | 0) + ',' + (g | 0) + ',' + (b | 0) + ')';
  }

  /* v1.58.1: shared by the finders that pick a spot near the house (the snow
     board, the shadow stick, the seed tower and the winter board). Each
     used to make its own list of spots and its own
     buckets of the props round the house; now they are made once. Every
     finder still makes every one of its own tests, so every spot is exactly
     where it was.

     houseRing: every spot 20 px apart round the house, from 300 to 1100 px
     out, as [distance, dx, dy], nearest first (then by dx, then dy), which
     is the order each finder sorted its own list into. A finder's own list
     is one unbroken run of it; ringSpan finds where the run starts and ends. */
  var RING = null;
  GG.houseRing = function () {
    if (RING) return RING;
    var c = [], hypot = Math.hypot;
    for (var dx = -1100; dx <= 1100; dx += 20) {
      for (var dy = -1100; dy <= 1100; dy += 20) {
        var d = hypot(dx, dy);
        if (d >= 300 && d <= 1100) c.push([d, dx, dy]);
      }
    }
    c.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1] || a[2] - b[2]; });
    RING = c;
    return c;
  };
  /* v1.67.1: the place (W.biomeAt) at each spot of the ring round the
     house, worked out once and kept. The things to do near the house each
     walk this same ring and ask for the place at spot after spot; the
     answer depends only on the world as it was built (its water and the
     map), never on the props, so it is kept until the world is built again
     (a new water mask). warmRingBiome works out the next few on the title. */
  GG.ringBiome = function (W, k) {
    var m = W._ringBio;
    if (!m || m.mask !== W.mask) m = W._ringBio = { mask: W.mask, b: new Array(GG.houseRing().length), next: 0 };
    var v = m.b[k];
    if (v === undefined) { var R = RING || GG.houseRing(), H = W.HOUSE; v = m.b[k] = W.biomeAt(H.x + R[k][1], H.y + R[k][2]); }
    return v;
  };
  /* v1.68.1: the places worked out so far (null if none yet). A finder
     looks here first and turns a spot down at once when the place there is
     already known and is not one it wants, before its slower tests. A spot
     whose place is not known yet goes on to every test as before, so each
     finder still picks exactly the same spot. */
  GG.ringBioKnown = function (W) {
    var m = W._ringBio;
    return m && m.mask === W.mask ? m.b : null;
  };
  /* up to ms milliseconds of them; true while there are more to do */
  GG.warmRingBiome = function (W, ms) {
    if (!W || !W.mask || !W.HOUSE) return false;
    var R = GG.houseRing();
    if (!W._ringBio || W._ringBio.mask !== W.mask) GG.ringBiome(W, 0);
    var m = W._ringBio, b = m.b, t0 = performance.now(), n = 0, all = 0;
    while (m.next < R.length) {
      if (b[m.next] === undefined) GG.ringBiome(W, m.next);
      m.next++;
      if (++all >= 1500) break;
      if (++n >= 64) { n = 0; if (performance.now() - t0 >= ms) break; }
    }
    return m.next < R.length;
  };
  /* v1.72.1: the things to do near the house that keep away from the ones
     made before them, oldest first. A newer one keeps its spot until an
     older one's spot changes, so it used to ask every older one for its
     spot each time it was asked for its own - and each of those asked all
     of theirs, so the asking doubled with every new one (the wind watch
     asked the ice art 64 times, every time). An older one's spot can only
     change when it works its spot out again (GG.spotRuns counts those),
     when it starts or stops being ready, or when the props change (each one
     checks those itself). stationStamp(n) puts the first two together for
     the first n of them: while it is the same as at a newer one's last full
     check, every older spot is still what it was then, so the full check is
     skipped. Every spot is exactly where it was. */
  /* v1.75.1: the checks every finder makes on every spot round the house,
     shared, so this code is already warm when the next finder runs (each
     finder's own copy used to run cold, once, and that made a heavy frame).
     clearOf: false if (x, y) is within any [x, y, r] of others.
     slotHit: true if (x, y) is within margin m of a habitat in the yard
     (and within top above it). */
  GG.clearOf = function (others, x, y) {
    for (var i = 0; i < others.length; i++) {
      var ox = others[i][0] - x, oy = others[i][1] - y;
      if (ox * ox + oy * oy < others[i][2] * others[i][2]) return false;
    }
    return true;
  };
  /* v1.161.1: the other things the tables round the house keep clear of,
     shared (seventeen of them each listed the very same ones): the snow
     depth stick, the shadow stick, the seed tower (tower, if given, is the
     room it asks: 400 for a table that would hide behind it, else 320), the
     winter plans, the trail camera, the cloud blanket, the galls, the
     lichen stone, the owl pellets, the tables before it (olds), the bird
     town, the door and the holes under the snow; each as far as it always
     was, times m. Pushed onto others in the same order as before */
  GG.spotOthers = function (others, olds, m, W, tower) {
    var add = function (o, r) { if (o) others.push([o.x, o.y, r * m]); }, i;
    add(GG.SnowDepth && GG.SnowDepth.where ? GG.SnowDepth.where() : null, 320);
    add(GG.Shadow && GG.Shadow.where ? GG.Shadow.where() : null, 320);
    add(GG.SeedTower && GG.SeedTower.where ? GG.SeedTower.where() : null, tower || 320);
    add(GG.WinterPlans && GG.WinterPlans.where ? GG.WinterPlans.where() : null, 320);
    add(GG.TrailCam && GG.TrailCam.where ? GG.TrailCam.where() : null, 320);
    add(GG.Clouds && GG.Clouds.spot ? GG.Clouds.spot() : null, 360);
    add(GG.Galls && GG.Galls.spot ? GG.Galls.spot() : null, 320);
    add(GG.Lichens && GG.Lichens.spot ? GG.Lichens.spot() : null, 260);
    add(GG.Pellets && GG.Pellets.spot ? GG.Pellets.spot() : null, 260);
    for (i = 0; i < olds.length; i++) add(olds[i], 320);
    if (W.BIRDTOWN) add({ x: W.BIRDTOWN.cx, y: W.BIRDTOWN.cy }, 480);
    add(W.DOOR, 300);
    var holes = GG.UnderSnow && GG.UnderSnow.holes ? GG.UnderSnow.holes() : [];
    for (i = 0; i < holes.length; i++) add(holes[i], 220);
    return others;
  };
  /* v1.161.1: true if water is too near a spot for a table (the pond with
     room round it, or any water 110 px either side or 80 px above or below
     the front of the table), shared by the tables that each checked it */
  GG.wetNear = function (W, x, y) {
    var E = W.pond;
    if (E) { var ex = (x - E.cx) / (E.rx + 160), ey = (y + 30 - E.cy) / (E.ry + 160); if (ex * ex + ey * ey < 1) return true; }
    for (var i = 0; i < 12; i++) { var a2 = i * (Math.PI * 2) / 12; if (W.isWater(x + Math.cos(a2) * 110, y + 30 + Math.sin(a2) * 80)) return true; }
    return false;
  };
  /* v1.161.1: a table's hint, the first time she comes near it: once a
     second at most, and only with nothing open and no other message
     showing. Shared by the eighteen tables that each had it */
  GG.hintNear = function (T, dt, R, text, ms) {
    T._hintT -= dt;
    if (T._hintT > 0) return;
    T._hintT = 1;
    var s = T.spot(), P = GG.Player;
    if (!s || !P || Math.abs(P.x - s.x) > R || Math.abs(P.y - s.y) > R || Math.hypot(P.x - s.x, P.y - s.y) > R) return;
    if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
    T.data().hinted = true;
    GG.Save.save();
    GG.UI.toast(text, ms);
  };
  GG.slotHit = function (S, x, y, m, top) {
    for (var i = 0; i < S.length; i++) {
      var sl = S[i];
      if (x > sl.cx - sl.mw / 2 - m && x < sl.cx + sl.mw / 2 + m && y > sl.by - sl.mh - top && y < sl.by + m) return true;
    }
    return false;
  };
  /* propsClear: the props round (x, y) leave room for a station there:
     no other thing to do within 140, only grass and flowers (UN, pushed onto
     un) under its footprint (ua across, ut above, ub below), nothing taller
     than LO in front (fa across, ft above, fb below), and, given TL, no tree
     or bamboo just in front. bins are GG.houseBins' 80 px squares. */
  GG.propsClear = function (bins, x, y, SP, UN, LO, ua, ut, ub, fa, ft, fb, un, TL) {
    var BS = 80, gx0 = Math.floor((x - 140) / BS), gx1 = Math.floor((x + 140) / BS), gy0 = Math.floor((y - 140) / BS), gy1 = Math.floor((y + 140) / BS);
    for (var gx = gx0; gx <= gx1; gx++) {
      for (var gy = gy0; gy <= gy1; gy++) {
        var near = bins.get((gx + 512) * 4096 + (gy + 512));
        if (!near) continue;
        for (var i = 0; i < near.length; i++) {
          var q = near[i];
          if (SP[q.type] && (q.x - x) * (q.x - x) + (q.y - y) * (q.y - y) < 140 * 140) return false;
          if (q.x > x - ua && q.x < x + ua && q.y > y - ut && q.y < y + ub) { if (!UN[q.type]) return false; un.push(q); continue; }
          if (!LO[q.type] && q.x > x - fa && q.x < x + fa && q.y > y - ft && q.y < y + fb) return false;
          /* (v1.158.1) whether it is a tree or a bush is asked last, only of
             a prop close enough in front to matter: the same answer, with
             a tenth as many questions */
          if (TL && q.x > x - 100 && q.x < x + 100 && q.y > y - 10 && q.y < y + 110 && TL.test(q.type)) return false;
        }
      }
    }
    return true;
  };
  GG.STATIONS = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band', 'Choice', 'Spores', 'Soil', 'Melt', 'Blubber', 'Cabbage', 'Layers', 'Balloon', 'Pendulum', 'Heli', 'Tele', 'Tub', 'Pepper', 'Chroma', 'Ramp', 'Bulb', 'Dissolve', 'Magnet', 'Soak', 'Torch', 'Mirror', 'Parts', 'BugKey', 'ShapeRace', 'States', 'Circuits', 'Lever', 'Gears', 'Pulley', 'Changes', 'AnimalGroups', 'Planets', 'Puppet', 'Washing', 'Symbols', 'Loudness', 'Separate', 'WaterCycle', 'Skeleton', 'Fossil', 'PlantNeeds', 'WhereLive', 'Living', 'Scales', 'Nature', 'DayNight', 'Materials', 'Brightness', 'HeartRate', 'LifeWheel', 'SeedTravel', 'PushPull', 'Inherit', 'NewPlants', 'RockTypes', 'BloodTrip', 'LightSource', 'ForceKind', 'FlowerDye', 'ShapeChange', 'Cycles', 'Appliances', 'SeasonSigns', 'Muscles', 'Adapt', 'Erosion', 'Gauges', 'PlantGroups', 'Volcano', 'Senses', 'River', 'Machines', 'Awake', 'StateChange', 'Renew', 'EarthLayers', 'SkyBodies', 'Bridges', 'OceanZones', 'Orchestra', 'Continents', 'Organs', 'EarthWater', 'Energy', 'SkyLayers', 'Oceans', 'HeatMove', 'Storms', 'RainLayers', 'Wetlands', 'Reefs', 'Glaciers', 'Deserts', 'Fronts', 'SoilLayers', 'PlateEdges', 'Metamorph', 'Eclipses', 'MoonPhases', 'Hardness', 'Pollinate', 'Tides', 'Galaxies', 'Precip', 'StarColours', 'Mountains', 'Roots', 'Climate', 'Weathering', 'Joints', 'Meteors', 'Biomes', 'QuakeWaves', 'SeaMoves', 'BugParts', 'LeverClass', 'BrainParts', 'SunLayers', 'AnimalColours', 'SeriesParallel', 'BloodCells', 'LeafTypes', 'MoonFeatures', 'SkinLayers', 'LightPaths', 'PlantLives', 'CellKinds', 'Matter', 'EnergyStores', 'BoneShapes', 'SoundMedia', 'EyeParts', 'EarParts', 'VolcanoTypes', 'Fingerprints', 'MirrorKinds', 'Tropisms', 'Triangles', 'Symmetry', 'BirdFeet', 'MammalBabies', 'Angles', 'Solids', 'LinePairs', 'Fractions', 'Measures', 'Transforms', 'Polygons', 'Areas', 'Charts', 'Chances', 'Primes', 'Integers', 'PlaceValue', 'Spacecraft', 'Patterns', 'Telescopes', 'Averages', 'Spectrum', 'Decimals', 'Microbes', 'Molluscs', 'Circles', 'StarLife', 'LandShapes', 'FishGroups', 'Amphibians', 'Reptiles', 'MetalKinds', 'ShapeParts', 'PlanetKinds', 'AtomParts', 'WaterShapes', 'CometParts', 'LatLines', 'TimeUnits', 'TrunkLayers', 'SeaLife', 'GiantMoons', 'FlowerParts', 'CaveDrips', 'DuneShapes', 'InnerPlanets', 'SeaFloor', 'HotWater', 'IceCarved', 'FlatTops', 'MapParts', 'RomanNumerals', 'StarEnds', 'EarthSpheres', 'LeafColours', 'TempScales', 'ForceBalance', 'ColourMix', 'WaveParts', 'Nets', 'ElementFamilies', 'SkyOptics', 'InsectOrders', 'Percents', 'FourSides', 'LengthUnits', 'Venn', 'Mushrooms', 'LeafParts', 'Lenses', 'Arachnids', 'Reflexes', 'PowerGrid', 'Echinoderms', 'Quadrants', 'ElecUnits', 'ShoreZones', 'MineralProps', 'FourOps', 'Primates', 'Karst', 'Flightless', 'ElecMachines', 'DinoTimes', 'SandCoast', 'BigRivers', 'Lamps', 'Whales', 'Gems', 'FloatIce', 'SeaHabitats', 'RedRocks', 'Crustaceans', 'ElecSense', 'LivingLight', 'AnimalBuilders', 'OldClocks', 'Migrations', 'BigNumbers', 'DwarfPlanets', 'Faults', 'Waterfalls', 'FogFrost', 'Signals', 'Landmarks', 'Bears', 'Numerals', 'ElecPioneers', 'EarthScientists', 'FourSeas', 'LavaLands', 'WeatherRecords', 'BodyMeasures', 'Glands', 'Pinnipeds', 'Sequences', 'Sands', 'SeaExplorers', 'Lightning', 'IceAge', 'Penguins', 'FlightForces', 'SleepStages', 'Breezes', 'Lighthouses', 'BaseUnits', 'CalcTools', 'FamousLakes', 'BigCats', 'MeteoriteKinds', 'PowerSources', 'DesertForms', 'AnimalSounds', 'Motions', 'GlobalWinds', 'NumberBases', 'RiverLoads', 'SpineParts', 'NaturePatterns', 'ElecTransport', 'ContinentPeaks', 'EarthEons', 'Camelids', 'NamedWinds', 'NoteValues', 'FrictionKinds', 'WeightUnits', 'CoastWaters', 'CircuitParts', 'MathPioneers', 'HeadGear', 'BodyActions', 'Grasslands', 'RockMinerals', 'Alloys', 'Ores', 'ForcePioneers', 'WeatherWatch', 'SkyColours', 'FamousCanals', 'AnimalTails', 'Corvids', 'ConeSlices', 'Sensors', 'VoiceParts', 'Codes', 'HillShapes', 'StarPatterns', 'SnowCrystals', 'Fibres', 'LookingTools', 'SpringKinds', 'SpinyAnimals', 'HorseFamily', 'PuzzleKinds', 'HairNails', 'ElecMusic', 'OceanCurrents', 'DrawTools', 'Astronomers', 'FamousCaves', 'MineralPowers', 'IceShapes', 'PlantMaterials', 'WorldInstruments', 'SpinToys', 'SpeedUnits', 'WorldBoats', 'FamousTrains', 'RecordTrees', 'FamousCraft', 'FlyingMachines', 'FamousTowers', 'Naturalists', 'Knots', 'FamousGardens', 'SeaTurtles', 'Chemists', 'Tunnels', 'NavTools', 'Composers', 'Forests', 'Painters', 'Kites', 'DataUnits', 'Waterfowl', 'Aircraft', 'FamShips', 'Astronauts', 'PlantMoves', 'Invented', 'Platonic', 'StaticMach', 'Parrots', 'Neurons', 'SedMarks', 'FrozenLand', 'OddClouds', 'LogicGates', 'OddRocks', 'KeepCount', 'WeatherWonders', 'Seabirds', 'Batteries', 'Poems', 'Craters', 'PaintKinds', 'SaltFlats', 'MathSigns', 'Deltas', 'PlanetRings', 'Printing', 'PaperCraft', 'QuartzKinds'];
  /* v1.114.1: the first of the things to do near the house (in the order
     they came) that a tap at x, y lands on, or null */
  GG.tableTapped = function (x, y) {
    var L = GG.STATIONS;
    for (var i = 0; i < L.length; i++) { var T = GG[L[i]]; if (T && T.at(x, y)) return T; }
    return null;
  };
  /* v1.118.1: each table's little picture in the garden is painted the
     first time it is drawn and used to be kept for good: with forty-seven
     tables, several megabytes once she had walked round them all. Now each
     table notes the frame its picture was last asked for (wrapSprite, on
     init), and once a table has been off screen for SPRITE_IDLE frames its
     picture lets go of its memory (dropSprite); it is painted again, just
     the same, the next time it comes into view. The check runs once every
     SPRITE_SWEEP frames (spriteSweep, from the garden loop). */
  var SPRITE_IDLE = 1800, SPRITE_SWEEP = 120;
  GG.SPRITE_IDLE = SPRITE_IDLE;
  GG.wrapSprite = function (T) {
    if (!T || typeof T.sprite !== 'function' || T._sprWrapped) return;
    var raw = T.sprite;
    T.sprite = function () { this._sprF = GG.frameNo | 0; return raw.apply(this, arguments); };
    T._sprWrapped = true;
  };
  function letGo(cv) { if (cv && cv.getContext) { cv.width = 1; cv.height = 1; } }
  GG.dropSprite = function (T) {
    var s = T && T._spr;
    if (!s) return;
    if (s.getContext) { letGo(s); T._spr = null; return; }
    for (var k in s) if (Object.prototype.hasOwnProperty.call(s, k)) letGo(s[k]);
    T._spr = {};
  };
  /* v1.203.1: a few cards paint their still parts once and copy them each
     frame (the globe's map, the ocean layers, the galaxy sky, a mountain's
     inside and the Sun model). Those pictures stayed in memory after the
     card closed, about 16 MB between them on a phone. Now each is kept in
     its card's store, which lets go of them when the card's drawing is
     freed; they are painted again, just the same, the next time it opens */
  var HELD = {}, HOOKED = {};
  GG.cardStore = function (id) {
    var s = HELD[id] || (HELD[id] = {});
    if (!HOOKED[id] && GG.UI && GG.UI.whenFreed) {
      HOOKED[id] = true;
      var was = GG.UI.whenFreed[id];
      GG.UI.whenFreed[id] = function () {
        if (was) was();
        for (var k in s) if (Object.prototype.hasOwnProperty.call(s, k)) { letGo(s[k]); delete s[k]; }
      };
    }
    return s;
  };
  function hasSprite(s) {
    if (!s) return false;
    if (s.getContext) return true;
    for (var k in s) if (Object.prototype.hasOwnProperty.call(s, k) && s[k]) return true;
    return false;
  }
  GG.spriteSweep = function () {
    var f = GG.frameNo | 0, L = GG.STATIONS;
    if (f % SPRITE_SWEEP) return;
    for (var i = 0; i < L.length; i++) {
      var T = GG[L[i]];
      if (T && T._sprWrapped && hasSprite(T._spr) && f - (T._sprF | 0) > SPRITE_IDLE) GG.dropSprite(T);
    }
  };
  GG.spotRuns = 0;
  /* v1.79.1: the next station's spot, worked out now (on the title). Each
     station waits a few seconds into the garden before it looks for its spot
     (its _ticks), and it looks only once the ones before it have; so for a
     moment every station's wait is set aside, the next one in the list looks
     (the ones before it have already looked, and give the same answers they
     always do), and the waits are put back. Nothing it uses changes between
     the title and the garden (the props, the yard, the other things to do),
     so the spot is the one it would have found there, and in the garden it
     is simply found waiting. Returns true while there are more to do. */
  GG._prefound = 0;
  GG.prefindStations = function () {
    var L = GG.STATIONS, i = GG._prefound | 0;
    if (i >= L.length) return false;
    GG._prefound = i + 1;
    var S = GG[L[i]];
    if (S && S.spot && S.spotReady && !S.spotReady() && GG.World && GG.World.props) {
      var keep = [], j, T;
      for (j = 0; j < L.length; j++) { T = GG[L[j]]; keep.push(T ? T._ticks : 0); if (T) T._ticks = 1e9; }
      GG.stampFresh();
      try { S.spot(); S._prefound = true; } finally {
        for (j = 0; j < L.length; j++) { T = GG[L[j]]; if (T) T._ticks = keep[j]; }
        GG.stampFresh();
      }
    }
    return GG._prefound < L.length;
  };
  /* v1.143.1: how many of the things to do, from the first, look for their
     place without the far spots the title warms (GG.warmSpots): all those
     before the soak test, the first to look that far. The title works these
     out before warming the far spots, and the rest after. */
  GG.prefindEarly = function () { var i = GG.STATIONS.indexOf('Soak'); return i < 0 ? 0 : i; };
  /* v1.131.1: and once she goes into the garden, every thing to do whose
     place was already worked out on the title is there straight away, on
     the map and on the list of things to do too, instead of each waiting
     its own few seconds (up to half a minute for the newest). They are
     always worked out in order, so the ones ready are always the first in
     the list, just as when each waits its turn, and each stands exactly
     where it would have; the rest still wait their turn. */
  GG.readyPrefound = function () {
    var L = GG.STATIONS, n = 0;
    for (var i = 0; i < L.length; i++) {
      var T = GG[L[i]];
      /* (v1.139.1) one already ready by its own turn counts as found too */
      if (!T || !(T._prefound || (T.spotReady && T.spotReady()))) break;
      if (T.spotReady && !T.spotReady()) { T._ticks = 1e9; n++; }
    }
    if (n && GG.stampFresh) GG.stampFresh();
    return n;
  };
  /* v1.102.1: one number that changes whenever any of the first n things to
     do becomes ready, or any of them looks again for its place. One bit for
     each thing to do, then the count of looks above them all; it used to
     put the count from bit 16 up, where the bits of the seventeenth thing
     to do and later ones were too, and 1 << i stops working from i = 32.
     Kept as plain numbers (exact up to 2^53), so nothing is made each frame */
  /* v1.103.1: where a small table of things to do stands, worked out the
     same way for each of the tables that look out past the usual ring round
     the house (the cabbage test and every one after it). Each used to carry
     its own copy of all this; the spots found are just the same. S is the
     table, n its place in GG.STATIONS (it keeps clear of the n before it),
     fbx, fby where it goes, from the house, if no spot is free, all whether
     it looks right out to 1600 px (otherwise to 1340), and under whether it
     also keeps well clear of the logs and stones she can look under */
  var TB_OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  /* (v1.123) the newest tables may also stand on the grassy hills and in the snowy pine woods */
  var TB_OKB4 = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1, hill: 1, taiga: 1 };
  /* (v1.152.0) and by the seventy-ninth table all of those are full too, so
     the newest also take the badlands, the desert, the savanna, the tundra
     and the mountain slopes, from 1900 px out again (see tableSpot, all 5) */
  var TB_OKB5 = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1, hill: 1, taiga: 1, badlands: 1, desert: 1, savanna: 1, tundra: 1, mountain: 1 };
  /* (v1.219.1) and when those are full as well, the rainforest too, from
     1100 px out again (see tableSpot, all 7) */
  var TB_OKB7 = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1, hill: 1, taiga: 1, badlands: 1, desert: 1, savanna: 1, tundra: 1, mountain: 1, rainforest: 1 };
  /* (v1.219.1) GG.tableBase notes the farthest pass any table may look in
     (its spot's all), so the title works out ahead only what a table will ask */
  GG.spotAll = 0;
  var TB_TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var TB_UNDER = { flower: 1, grassTuft: 1, clover: 1 }, TB_LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };
  var TB_SPOTP = { trackMud: 1, rockSpot: 1, leafSpot: 1, mothSheet: 1, beeHotel: 1, dipDeck: 1, telescope: 1, bed: 1, noticeboard: 1, sign: 1, nestBox: 1, feederPole: 1, birdBath: 1 };
  /* v1.324.1: and, for all 14, the cherry grove, the bamboo grove and
     the dry edges of the swamp, which no pass allowed before */
  var TB_NEW14 = { cherry: 1, bamboo: 1, swamp: 1 }, TB_OKB14 = {};
  /* and the low plants that cover the ground in the hills, the taiga and
     the tundra (bunchgrass, lichen, cotton grass, moss, the crust on dry
     soil, heather, mountain avens and wood sorrel), which may now be round
     a table and, hidden, under it, as flowers and tufts of grass may */
  var TB_LOW14 = { bunchgrass: 1, reindeerLichen: 1, cottonGrass: 1, mossHummock: 1, soilCrust: 1, heather: 1, dryas: 1, woodSorrel: 1 }, TB_UNDER14 = {}, TB_LOWOK14 = {};
  (function () {
    var k;
    for (k in TB_OKB7) TB_OKB14[k] = 1; for (k in TB_NEW14) TB_OKB14[k] = 1;
    for (k in TB_UNDER) TB_UNDER14[k] = 1; for (k in TB_LOWOK) TB_LOWOK14[k] = 1;
    for (k in TB_LOW14) { TB_UNDER14[k] = 1; TB_LOWOK14[k] = 1; }
  })();
  /* a small table keeps half as far from the others as they keep from each other */
  var TB_FAR = 0.5;
  /* v1.110.1: what tableSpot asks about a spot, apart from how near it is
     to the other things to do (out of tableSpot, word for word, so the
     title can work the answers out ahead, GG.warmSpots): none near the
     house, its yard or a garden bed; a place a table can go; nothing but
     low plants under it and nothing tall just in front; dry, open ground
     with no water close by. The answer is the list of low plants under it,
     or null. wide as for GG.houseBins */
  GG.spotStillFn = function (W, wide, okb, und, low) {
    var H = W.HOUSE, S = (GG.Yard && GG.Yard.SLOTS) || [], bins = GG.houseBins(W, wide), NF = GG.houseSolid(W), E = W.pond, OKB = okb || TB_OKB;
    /* v1.324.1: und and low, what may be under the table and round it (all
       14 only; every other pass keeps TB_UNDER and TB_LOWOK) */
    var UNx = und || TB_UNDER, LOx = low || TB_LOWOK;
    return function (x, y, bm) {
      if (Math.abs(x - H.x) < 280 && y > H.y - 280 && y < H.y + 110) return null;
      if (NF.inside(x - 26, x + 26, y - 16, y + 14)) return null;
      if (GG.slotHit(S, x, y, 80, 130)) return null;
      if (!OKB[bm()]) return null;
      var un = [];
      if (!GG.propsClear(bins, x, y, TB_SPOTP, UNx, LOx, 26, 16, 14, 40, 56, 80, un, TB_TALL)) return null;
      if (W.isWater(x, y) || W.isWater(x, y + 30) || W.blocked(x, y, 16) || W.blocked(x, y + 30, 12)) return null;
      if (E) { var ex = (x - E.cx) / (E.rx + 160), ey = (y + 30 - E.cy) / (E.ry + 160); if (ex * ex + ey * ey < 1) return null; }
      for (var j = 0; j < 12; j++) { var a2 = j * Math.PI * 2 / 12; if (W.isWater(x + Math.cos(a2) * 110, y + 30 + Math.sin(a2) * 80)) return null; }
      return un;
    };
  };
  /* v1.110.1: on the title, the answers above for the spots the tables
     that look widest search (the ring round the house, the far spots and
     the further ones, with the props out to 2040 px), worked out a few
     hundred at a time, so the tables' own looks on later frames find them
     ready. Each answer is the very one a table would have worked out for
     itself. Returns true while there are more to do. */
  var WARM_JOBS = ['ring', 'outer', 'ringW', 'outerW', 'farW', 'farW2', 'farW2b', 'farW3', 'farW4', 'farW5a', 'farW6', 'farW5b', 'farW5c', 'farW7a', 'farW7b', 'farW7c', 'farW7d', 'farW7e', 'farW7f', 'fine14'];   // (v1.325.1) and fine14, see below; (v1.146.0) and farW4, see GG.edgeRing; (v1.219.0) and farW6, see GG.rimRing; (v1.219.1) and the rings of all 7, once a table looks there (GG.spotAll); (v1.231.1) and ring and outer first, only for GG.warmLate (LATE[2]); (v1.240.1) and farW5b and farW5c, only for GG.warmLate (LATE[1])
  /* v1.157.1: and farW5a, the farther ring again with the badlands, the
     desert, the savanna, the tundra and the mountains allowed too, where the
     newest tables (from the weather station on) stand. Those used to work
     out up to 1600 of these answers in one moment of the title each. A spot
     whose answer for farW2b is a place (or whose ground was allowed there
     already) has just the same answer here, as only the kinds of ground
     differ, so only the spots on the newly allowed ground are worked out */
  function sameAs4(W, KN, k, x, y) {
    var A = KN.farW2b, v = A ? A[k] : undefined;
    if (v === undefined) return undefined;
    if (v) return v;
    return TB_OKB4[W.biomeAt(x, y)] ? null : undefined;
  }
  /* (v1.219.1) the same for the rings of all 7: each spot's answer in the
     list a nearer pass keeps for the same ring (base, with its kinds of
     ground okb), where it is a place or the spot is on ground allowed there.
     bv: the spot's ground */
  var BASE7 = { farW7a: ['outerW', TB_OKB], farW7b: ['farW', TB_OKB], farW7c: ['farW5a', TB_OKB5], farW7d: ['farW5b', TB_OKB5], farW7e: ['farW5c', TB_OKB5], farW7f: ['farW6', TB_OKB5] };
  function sameAs7(KN, kind, k, bv) {
    var B = BASE7[kind], A = KN[B[0]], v = A ? A[k] : undefined;
    if (v === undefined) return undefined;
    if (v) return v;
    return B[1][bv] ? null : undefined;
  }
  function ring7(kind) {
    return kind === 'farW7a' ? GG.outerRing() : kind === 'farW7b' ? GG.farRing() : kind === 'farW7c' ? GG.fartherRing() : kind === 'farW7d' ? GG.farthestRing() : kind === 'farW7e' ? GG.edgeRing() : GG.rimRing();
  }
  /* v1.140.1: and the spots further out still, that the tables from the
     plant-parts table on search (to 2600 px, then the hills and snowy pine
     woods to 3400 px), each answered with the very rules and props a table
     uses there (props out to 3540 px; the hills and pine woods allowed only
     for the farthest looks), and the spots too near the edge of the world
     ruled out just as a table rules them out. The first table to look that
     far used to work out thousands of these in one moment of the title.
     They are quicker to answer, so three times as many a moment. ms: stop
     for this moment once that long has gone (the answers do not depend on
     how many are done each moment) */
  /* v1.159.1: most of these spots are on ground no table stands on (from
     the plant-parts table on, three in every four of the farther ones), and
     the kind of ground is the first thing worth asking: it takes about a
     fifth of the time a whole answer takes. So each spot's ground is looked
     at first, a spot on the wrong ground is ruled out straight away (just
     as a table's own look rules it out, before the props), and such a look
     counts as a fifth of an answer towards this moment's share, as does
     an answer copied from the farther ring (farW5a). A moment's share of
     the further spots is now 800 whole answers or 4000 quick looks, no
     more work than the busiest moment did before. A moment still stops
     once its time is up, now checked by the share used, so a run of quick
     looks checks the clock as often as a run of whole answers. Every answer
     is the very one it was. */
  /* v1.231.0: and the next two rings of pass 7 (LATE7), which the measuring
     board, the first table to stand past the nearest, looks through: its
     own look worked out about ten thousand of their spots at once, about
     17 ms. Working them out with the rest on the title would keep every
     table waiting longer again, so they are worked out a few ms at a time
     after each quick look of the tables before it (GG.warmLate, main.js),
     in frames that had time to spare: by its turn they are all answered.
     Every answer, and so every place, is the very one it was */
  /* v1.231.1: and the same for the cabbage colour test, the first table to
     look for its place round the house the tables' way (it and the twelve
     after it, which all look before the far spots are worked out): its
     look answered about 2,400 spots of the ring round the house and laid
     out the ring beyond, about 22 ms in all. Those spots (ring) and that
     ring (outer, made in a moment of its own) are now worked out a few ms
     at a time after the quick looks of the 18 tables before it (LATE[2]) */
  /* v1.240.1: and the ring after those (farW7d, 2600 to 3400 px out), where
     the jobs board and the charts board are the first to stand: the jobs
     board's own look worked out about 1,300 of its spots and checked about
     3,000 more, about 10 ms. They are now worked out the same way, a few
     ms at a time after the quick looks before them. Every answer, and so
     every place, is the very one it was */
  /* and, before those, the two farther rings of pass 5 (farW5b, farW5c),
     which about thirty tables from the sky layers board on each worked out
     a few hundred to 1,600 spots of in their own looks (3 to 10 ms a look).
     Only after the quick looks too, never on the title, so no table waits
     longer for its place */
  /* v1.241.1: and the answers for that ring beyond (outer, 1100 px out and
     on), not just its layout: the cabbage colour test and the thirteen
     tables after it each worked out 200 to 1,000 of those spots in their
     own looks (up to about 5 ms). The ring round the house is all answered
     by the eighth table's turn, so there is time to spare for them */
  /* v1.325.1: and, last, the fine ring of all 14 (GG.fineRing), once a
     table looks there (GG.spotAll). The fog and frost board, the first
     table to look there, made the ring and answered about 2,700 of its
     spots in its own look, about 23 ms, the slowest look of any table by
     far (the next was 10 ms). Now the ring is made in a moment of its own
     and its spots answered a few ms at a time after the quick looks
     before it, as these others are: by its turn they are all answered.
     Every answer, and so every place, is the very one it was */
  var LATE = { 1: { farW5b: 1, farW5c: 1, farW7b: 1, farW7c: 1, farW7d: 1, fine14: 1 }, 2: { ring: 1, outer: 1 } }, LATE_ONLY = { farW5b: 1, farW5c: 1, fine14: 1 };
  GG.warmSpots = function (W, n, ms) { return warmRun(W, n, ms, 0); };
  /* v1.242.1: the older tables' share (which 2) is three times as many
     answers a moment, still stopping once its few ms are up, so the ring
     round the house is answered by about the eighth table's turn and the
     ring beyond it by the cabbage test's, which then looks as quickly as
     the rest */
  GG.warmLate = function (W, ms, which) { return warmRun(W, which === 2 ? 1200 : 400, ms, which || 1); };
  function warmRun(W, n, ms, late) {
    var H = W && W.HOUSE;
    if (!H || !W.props) return false;
    var KN = GG.spotSharedLists(W), sk = late ? '_warmL' + late : '_warm', st = KN[sk] || (KN[sk] = { job: 0, i: -1 }), done = 0, quick = 0, tn = 0, bv;
    var now = ms && typeof performance !== 'undefined' && performance.now ? function () { return performance.now(); } : null, t0 = now ? now() : 0;
    var gbv = function () { return bv; };
    while (st.job < WARM_JOBS.length) {
      var kind = WARM_JOBS[st.job], seven = BASE7[kind] !== undefined;
      /* (v1.226.1) of the six rings of pass 7, only the nearest is worked out
         ahead: the four tables that look there so far all stand in it or
         the next, and their own looks answer the few spots they need beyond
         it in about a millisecond. Working out all six (over 200,000 spots)
         took about a second of the title, and in the garden every table
         from the soak test on waited for it. Every answer, and so every
         place, is the very one it was */
      var near = kind === 'ring' || kind === 'outer', ringy = kind === 'ring' || kind === 'ringW', five2 = kind === 'farW5b' || kind === 'farW5c';
      if (late ? !LATE[late][kind] || (seven && GG.spotAll < 7) || (five2 && GG.spotAll < 5) : near || LATE_ONLY[kind] || (seven && (GG.spotAll < 7 || kind !== 'farW7a'))) { st.job++; st.i = -1; continue; }
      if (kind === 'fine14') {
        /* (v1.325.1) the fine ring of all 14: each spot's ground first (a
           spot on ground no table of all 14 stands on is ruled out at once,
           a fifth of an answer), then the whole answer, with the very rules
           the tables' own look uses (those tables look widest, 2) */
        if (GG.spotAll < 14) { st.job++; st.i = -1; continue; }
        if (st.ring !== st.job) { if (done > 0) return true; st.ring = st.job; GG.fineRing(); return true; }
        var RF = GG.fineRing(), LF = KN.fine14 || (KN.fine14 = []), stillF = null, capF = n * 10;
        if (st.i < 0) st.i = 0;
        for (; st.i < RF.n; st.i++) {
          if (LF[st.i] !== undefined) continue;
          var wF = done * 5 + quick;
          if (wF >= capF) return true;
          if (now && wF >= tn) { tn = wF + 40; if (wF && now() - t0 > ms) return true; }
          var xF = H.x + RF.dx[st.i], yF = H.y + RF.dy[st.i];
          bv = W.biomeAt(xF, yF);
          if (!TB_OKB14[bv]) { LF[st.i] = null; quick++; continue; }
          done++;
          if (!stillF) stillF = GG.spotStillFn(W, 2, TB_OKB14, TB_UNDER14, TB_LOWOK14);
          LF[st.i] = stillF(xF, yF, gbv);
        }
        st.job++; st.i = -1;
        continue;
      }
      var L = KN[kind] || (KN[kind] = []), still = null;
      var five = kind === 'farW5a', six = kind === 'farW6', far = five || six || five2 || seven || kind === 'farW2' || kind === 'farW2b' || kind === 'farW3' || kind === 'farW4', edge = kind === 'farW2' ? 120 : 240;
      /* (v1.142.1) each list's ring of spots and the props it looks at are
         made in a moment of their own, before its first answers */
      if (st.ready !== st.job && done > 0) return true;
      var hadRing = st.ring === st.job;
      var R = seven ? ring7(kind) : ringy ? GG.houseRing() : kind === 'outerW' || kind === 'outer' ? GG.outerRing() : kind === 'farW' ? GG.farRing() : kind === 'farW3' || kind === 'farW5b' ? GG.farthestRing() : kind === 'farW4' || kind === 'farW5c' ? GG.edgeRing() : six ? GG.rimRing() : far ? GG.fartherRing() : GG.farRing();
      var okb = seven ? TB_OKB7 : five || six || five2 ? TB_OKB5 : far && kind !== 'farW2' ? TB_OKB4 : undefined, OKB = okb || TB_OKB;
      if (!hadRing) { st.ring = st.job; return true; }
      if (st.ready !== st.job) { st.ready = st.job; GG.spotStillFn(W, near ? undefined : kind === 'farW2' || far ? 2 : true, okb); return true; }
      var lo = 0, hi = R.n, cap = far ? n * 10 : n * 5, A2 = five ? KN.farW2b : null;   // (outer: its ring laid out ahead, then, since v1.241.1, its answers too)
      if (ringy) { var sp = GG.ringSpan(R, 360, 1100); lo = sp[0]; hi = sp[1]; }
      if (st.i < lo) st.i = lo;
      var RB = ringy ? GG.ringBioKnown(W) : null;
      for (; st.i < hi; st.i++) {
        var k = st.i;
        if (L[k] !== undefined) continue;
        if (RB && RB[k] !== undefined && !TB_OKB[RB[k]]) continue;
        /* the share used: five for a whole answer, one for a quick look */
        var w = done * 5 + quick;
        if (w >= cap) return true;
        if (now && w >= tn) { tn = w + 40; if (w && now() - t0 > ms) return true; }   // (v1.235.1) every 8 whole answers, as the farthest rings were: a whole answer far out can take a tenth of a millisecond or more, and 32 of them ran a moment well past its time
        var x, y;
        if (ringy) { x = H.x + R[k][1]; y = H.y + R[k][2]; }
        else { x = H.x + R.dx[k]; y = H.y + R.dy[k]; }
        /* (v1.146.1) a spot past the edge of the world is ruled out in no
           time, so it does not count towards this moment's share */
        if (far && (x < edge || y < edge || x > W.W - edge || y > W.H - edge)) { L[k] = null; continue; }
        bv = undefined;
        if (seven) {
          /* (as sameAs7) a nearer pass's answer for the same ring, where only the kinds of ground differ */
          bv = W.biomeAt(x, y);
          var v7 = sameAs7(KN, kind, k, bv);
          if (v7 !== undefined) { L[k] = v7; quick++; continue; }
        }
        if (five && A2) {
          /* (as sameAs4) the farther ring's answer, where only the kinds of
             ground differ: a place there is a place here, and a spot ruled
             out there on ground allowed there is ruled out here too */
          var v = A2[k];
          if (v) { L[k] = v; quick++; continue; }
          if (v === null) { bv = W.biomeAt(x, y); if (TB_OKB4[bv]) { L[k] = null; quick++; continue; } }
        }
        if (bv === undefined) bv = ringy ? GG.ringBiome(W, k) : W.biomeAt(x, y);
        if (!OKB[bv]) { L[k] = null; quick++; continue; }
        done++;
        if (!still) still = near ? GG.spotStillFn(W) : kind === 'farW2' ? GG.spotStillFn(W, 2) : far ? GG.spotStillFn(W, 2, okb) : GG.spotStillFn(W, true);
        L[k] = still(x, y, gbv);
      }
      st.job++; st.i = -1;
    }
    return false;
  }
  /* v1.124.2: the first table of things to do she is standing at, if any */
  GG.tableNear = function (P) {
    var L = GG.STATIONS;
    for (var i = 0; i < L.length; i++) { var T = GG[L[i]]; if (T && T.near && T.near(P)) return T; }
    return null;
  };
  var tsMemo = null;   // v1.132.1: see tableSpot
  /* v1.181.1: where the tables before one stood (rounded, as before), kept
     as plain numbers, two to a table (a table with no place yet is NONE) */
  var NONE = -1e15;
  function keepSpots(olds) {
    var K = new Float64Array(olds.length * 2);
    for (var i = 0; i < olds.length; i++) { var o = olds[i]; K[2 * i] = o ? Math.round(o.x) : NONE; K[2 * i + 1] = o ? Math.round(o.y) : NONE; }
    return K;
  }
  function sameSpots(K, olds) {
    if (!K || K.length !== olds.length * 2) return false;
    for (var i = 0; i < olds.length; i++) {
      var o = olds[i];
      if (o ? (K[2 * i] !== Math.round(o.x) || K[2 * i + 1] !== Math.round(o.y)) : K[2 * i] !== NONE) return false;
    }
    return true;
  }
  /* the same, with the places before the one before it (PK) and its own (o) */
  function sameAfter(K, PK, o) {
    var m = PK.length;
    if (!K || K.length !== m + 2 || K[m] !== Math.round(o.x) || K[m + 1] !== Math.round(o.y)) return false;
    for (var i = 0; i < m; i++) if (K[i] !== PK[i]) return false;
    return true;
  }
  /* v1.324.1: every spot of the garden 40 px apart, inside 240 px of its
     edges and at least 300 px from the house, nearest the house first
     (each as dx, dy from the house), for all 14. Worked out once */
  var _fine = null;
  GG.fineRing = function () {
    var W = GG.World, H = W && W.HOUSE;
    if (_fine && _fine.hx === H.x && _fine.hy === H.y && _fine.w === W.W && _fine.h === W.H) return _fine;
    var P = [], x, y, d, i, dx, dy, x0 = 240 + ((H.x - 240) % 40 + 40) % 40, y0 = 240 + ((H.y - 240) % 40 + 40) % 40;
    /* v1.325.1: where the house stands on whole pixels (it does), every
       spot is a whole number of steps of 40 px from the house, i across
       and j down, and its distance squared is 1,600 times i*i + j*j. The
       spots are met row by row from the top, each row from the left, which
       is already the order for spots just as far away; so they are counted
       out by i*i + j*j (a counting sort, a few tenths of a millisecond),
       instead of sorting lists of three numbers (about 8 ms the first
       time): the very same spots in the very same order */
    if (H.x === Math.round(H.x) && H.y === Math.round(H.y) && W.W < 20000 && W.H < 20000) {
      var nx = Math.floor((W.W - 240 - x0) / 40) + 1, ny = Math.floor((W.H - 240 - y0) / 40) + 1, cap = Math.max(0, nx * ny);
      var RR = new Int32Array(cap), II = new Int16Array(cap), JJ = new Int16Array(cap), m = 0, mx = 0, ii, jj, r;
      for (y = y0; y <= W.H - 240; y += 40) {
        jj = (y - H.y) / 40;
        for (x = x0; x <= W.W - 240; x += 40) {
          ii = (x - H.x) / 40; r = ii * ii + jj * jj;
          if (r * 1600 >= 90000) { RR[m] = r; II[m] = ii; JJ[m] = jj; m++; if (r > mx) mx = r; }
        }
      }
      var C = new Int32Array(mx + 2);
      for (i = 0; i < m; i++) C[RR[i] + 1]++;
      for (r = 1; r <= mx + 1; r++) C[r] += C[r - 1];
      dx = new Int16Array(m); dy = new Int16Array(m);
      for (i = 0; i < m; i++) { var q = C[RR[i]]++; dx[q] = II[i] * 40; dy[q] = JJ[i] * 40; }
      _fine = { hx: H.x, hy: H.y, w: W.W, h: W.H, n: m, dx: dx, dy: dy };
      return _fine;
    }
    for (y = y0; y <= W.H - 240; y += 40) {
      for (x = x0; x <= W.W - 240; x += 40) {
        d = (x - H.x) * (x - H.x) + (y - H.y) * (y - H.y);
        if (d >= 90000) P.push([d, x - H.x, y - H.y]);
      }
    }
    P.sort(function (a, b) { return (a[0] - b[0]) || (a[2] - b[2]) || (a[1] - b[1]); });
    dx = new Int16Array(P.length); dy = new Int16Array(P.length);
    for (i = 0; i < P.length; i++) { dx[i] = P[i][1]; dy[i] = P[i][2]; }
    _fine = { hx: H.x, hy: H.y, w: W.W, h: W.H, n: P.length, dx: dx, dy: dy };
    return _fine;
  };
  GG.tableSpot = function (Tb, n, fbx, fby, all, underToo, wide) {
    var W = GG.World, H = W && W.HOUSE;
    if (!W || !H || !W.props || !Tb.spotReady()) return null;
    var stamp = GG.stationStamp(n);
    if (Tb._spotProps === W.props && Tb._spot !== undefined && Tb._spotStamp === stamp) return Tb._spot;
    var L = GG.STATIONS, olds = [], i;
    /* v1.181.1: whether the tables before it still stand where they did
       when it last looked. The one just before it has looked (or kept its
       place) a moment ago itself, and knows where all the ones before it
       stand; so that and its own place are all this one needs, instead of
       asking every table before it again (with a hundred tables, each table
       asked a hundred others whenever any became ready: five thousand
       questions at a time). Only when that one has no list of its own (the
       first few tables find their places their own way), or has no place
       yet, are they all asked, as before. The same answer, just sooner */
    var P = n > 0 ? GG[L[n - 1]] : null, ps = P && P.spot ? P.spot() : null, PK = P && P._spotOlds;
    if (ps && PK && PK.length === 2 * (n - 1) && P._spotProps === W.props && Tb._spotProps === W.props && Tb._spot !== undefined && sameAfter(Tb._spotOlds, PK, ps)) { Tb._spotStamp = GG.stationStamp(n); return Tb._spot; }
    for (i = 0; i < n; i++) { var O = GG[L[i]]; olds.push(O && O.spot ? O.spot() : null); }
    /* and they are compared one by one with where they stood, instead of
       all their places being written out as one long line of text */
    if (Tb._spotProps === W.props && Tb._spot !== undefined && sameSpots(Tb._spotOlds, olds)) { Tb._spotStamp = GG.stationStamp(n); return Tb._spot; }
    var S = (GG.Yard && GG.Yard.SLOTS) || [], others = [];
    var add = function (o, r) { if (o) others.push([o.x, o.y, r * TB_FAR]); };
    add(GG.SnowDepth && GG.SnowDepth.where ? GG.SnowDepth.where() : null, 320);
    add(GG.Shadow && GG.Shadow.where ? GG.Shadow.where() : null, 320);
    /* the seed tower is tall, and a table would hide behind it: a little more room there */
    add(GG.SeedTower && GG.SeedTower.where ? GG.SeedTower.where() : null, 400);
    add(GG.WinterPlans && GG.WinterPlans.where ? GG.WinterPlans.where() : null, 320);
    add(GG.TrailCam && GG.TrailCam.where ? GG.TrailCam.where() : null, 320);
    add(GG.Clouds && GG.Clouds.spot ? GG.Clouds.spot() : null, 360);
    add(GG.Galls && GG.Galls.spot ? GG.Galls.spot() : null, 320);
    add(GG.Lichens && GG.Lichens.spot ? GG.Lichens.spot() : null, 260);
    add(GG.Pellets && GG.Pellets.spot ? GG.Pellets.spot() : null, 260);
    var o0 = others.length;
    olds.forEach(function (o) { add(o, 320); });
    var o1 = others.length;
    /* (v1.103) the torch test, so the button in front of it is always its own */
    if (underToo && GG.Under && GG.Under.ensure) {
      GG.Under.ensure();
      var UL = GG.Under.list || [];
      for (i = 0; i < UL.length; i++) { var us = GG.Under.spot(UL[i]); others.push([us.x, us.y, GG.Under.edge(UL[i]) + 90]); }
    }
    if (W.BIRDTOWN) add({ x: W.BIRDTOWN.cx, y: W.BIRDTOWN.cy }, 480);
    add(W.DOOR, 300);
    var holes = GG.UnderSnow && GG.UnderSnow.holes ? GG.UnderSnow.holes() : [];
    for (i = 0; i < holes.length; i++) add(holes[i], 220);
    /* v1.285.0: and, from the 213th table on, the trees with a nest to look
       up at in winter, so the button in front of a new table is always its
       own; the tables before keep their places */
    if (n >= 212 && GG.Nests && GG.Nests.all) { var NS = GG.Nests.all(); for (i = 0; i < NS.length; i++) add(NS[i], 280); }
    var cand = GG.houseRing(), span = GG.ringSpan(cand, 360, 1100), found = null, under = null, RB = GG.ringBioKnown(W), bk;
    /* (v1.96.1) everything asked about a spot, except how near it is to the
       other things to do, is shared between the tables (GG.spotShared) */
    var still = GG.spotStillFn(W, wide);
    /* (v1.98.1) a spot already known to be no good for any table is passed
       over before asking how near it is to the other things to do */
    var KN = GG.spotSharedLists(W), RK = wide ? 'ringW' : 'ring', OK2 = wide ? 'outerW' : 'outer';
    if (!KN[RK]) KN[RK] = [];
    if (!KN[OK2]) KN[OK2] = [];
    /* v1.132.1: where the last table to look stopped in each list of spots.
       The tables look in order, each keeping clear of every table before it
       and of the very same other things, so a spot passed over by one table
       is passed over by every table after it too: the next one starts where
       the last one stopped, and finds exactly the spot it always would have.
       Only while the world, the yard and those other things are just as
       they were, and every table before the last one still stands where it
       did; otherwise it starts at the beginning, as before. */
    var fixed = others.slice(0, o0).concat(others.slice(o1)).join(';'), MM = tsMemo, ST = null;
    if (MM && MM.props === W.props && MM.KN === KN && MM.hx === H.x && MM.hy === H.y && MM.fixed === fixed && n > MM.n) {
      ST = MM.at;
      for (i = 0; i < MM.n && ST; i++) {
        var a1 = MM.olds[i], b1 = olds[i];
        if (a1 ? !(b1 && a1.x === b1.x && a1.y === b1.y) : b1) ST = null;
      }
    }
    var AT = {}, from = function (kind) { return ST && ST[kind] ? ST[kind] : 0; };
    if (ST) for (var kn in ST) AT[kn] = ST[kn];
    var tryAt = function (x, y, bm, kind, idx) {
      if (KN[kind][idx] === null) return null;
      if (!GG.clearOf(others, x, y)) return null;
      return GG.spotShared(W, kind, idx, function () { return still(x, y, bm); });
    };
    for (var k = Math.max(span[0], from(RK)); k < span[1] && !found; k++) {
      if (RB && (bk = RB[k]) !== undefined && !TB_OKB[bk]) continue;
      var kk = k, un = tryAt(H.x + cand[k][1], H.y + cand[k][2], function () { return GG.ringBiome(W, kk); }, RK, k);
      if (un) { found = { x: H.x + cand[k][1], y: H.y + cand[k][2] }; under = un; }
    }
    AT[RK] = found ? k - 1 : Math.max(k, from(RK));
    /* (v1.236.1) all 8: by the hundred and sixty-sixth table every spot of
       all 7 is taken but a few far out at the edges of the world. So the
       newest tables may stand a little closer to the tables before them
       (three quarters of the room the others keep), and look again at the
       six rings from 1100 px out, nearest first, on the ground all 7
       allows, before any of the farther passes: most find room nearer the
       house again. Every spot keeps the answer all 7 gave it (the same
       lists), only the room kept from the other tables is less. The tables
       before this pass 7 and never look here, so they stay just where they
       were */
    /* v1.288.1: all 13. By the two hundred and fifteenth table every ring
       from 1100 px out is full but far out (the unit of length board would
       have stood about 2,200 px from the house). But the ring round the
       house itself, from 300 to 1100 px, has only ever been looked at with
       the whole room the others keep, and has spots left between the older
       tables. So the newest tables, before looking farther out, look at it
       once more, nearest first, standing three quarters of that room from
       the tables before them, then 65, 55, 50 and at least 45 hundredths
       (72 px, as pass 12), the same rooms as the passes for the far rings,
       on the very same ground the first look allows (the same lists of
       spots). The tables before this pass 12 and never look here, so they
       stay just where they were */
    /* v1.324.1: all 14. By the two hundred and seventy-first table every
       pass below would be full, even standing 45 hundredths of the room
       from the tables before, and the ones before that already stand 3,500
       to 4,600 px from the house. Nearly every spot left is ruled out only
       by the low plants round it, bunchgrass, lichen, moss, heather and
       the like (TB_LOW14), which may now be round a table and, hidden,
       under it, as flowers and tufts of grass may; the cherry grove, the
       bamboo grove and the dry edges of the swamp are allowed too
       (TB_OKB14). So the newest tables look first at the whole garden, at
       spots 40 px apart, nearest the house first (GG.fineRing), with the
       whole room the others keep, then three quarters, half and 45
       hundredths of it, before any farther pass: the next sixty or so
       stand 1,550 to 3,300 px from the house. Each spot's answer is kept
       under its own name (fine14), worked out only when a table first
       looks there. The tables before this pass 13 and never look here, so
       they stay just where they were */
    if (!found && all >= 14 && wide) {
      var still14 = GG.spotStillFn(W, wide, TB_OKB14, TB_UNDER14, TB_LOWOK14), RG14 = GG.fineRing(), L14 = KN.fine14 || (KN.fine14 = []), F14 = [1, 0.75, 0.5, 0.45];
      for (var p14 = 0; p14 < F14.length && !found; p14++) {
        var f14 = F14[p14], nr14 = others, at14 = 'fine14' + p14, q14;
        if (f14 !== 1) { nr14 = others.slice(); for (var j14 = o0; j14 < o1; j14++) nr14[j14] = [others[j14][0], others[j14][1], others[j14][2] * f14]; }
        for (q14 = from(at14); q14 < RG14.n && !found; q14++) {
          if (L14[q14] === null) continue;
          var sx14 = H.x + RG14.dx[q14], sy14 = H.y + RG14.dy[q14], un14 = L14[q14], b14 = null;
          if (un14 === undefined) { b14 = W.biomeAt(sx14, sy14); if (!TB_OKB14[b14]) { L14[q14] = null; continue; } }
          if (!GG.clearOf(nr14, sx14, sy14)) continue;
          if (un14 === undefined) un14 = L14[q14] = still14(sx14, sy14, function () { return b14; });
          if (un14) { found = { x: sx14, y: sy14 }; under = un14; }
        }
        AT[at14] = found ? q14 - 1 : Math.max(q14, from(at14));
      }
    }
    if (!found && all >= 13 && wide) {
      var NEAR13 = [0.75, 0.65, 0.55, 0.5, 0.45];
      for (var p13 = 0; p13 < NEAR13.length && !found; p13++) {
        var f13 = NEAR13[p13], nr13 = others.slice(), at13 = 'in13' + p13, k13;
        for (var j13 = o0; j13 < o1; j13++) nr13[j13] = [others[j13][0], others[j13][1], others[j13][2] * f13];
        for (k13 = Math.max(span[0], from(at13)); k13 < span[1] && !found; k13++) {
          if (RB && (bk = RB[k13]) !== undefined && !TB_OKB[bk]) continue;
          if (KN[RK][k13] === null) continue;
          var x13 = H.x + cand[k13][1], y13 = H.y + cand[k13][2];
          if (!GG.clearOf(nr13, x13, y13)) continue;
          var kk13 = k13, un13 = GG.spotShared(W, RK, k13, function () { return still(x13, y13, function () { return GG.ringBiome(W, kk13); }); });
          if (un13) { found = { x: x13, y: y13 }; under = un13; }
        }
        AT[at13] = found ? k13 - 1 : Math.max(k13, from(at13));
      }
    }
    if (!found && all >= 8 && wide) {
      var still8 = GG.spotStillFn(W, wide, TB_OKB7), R8 = ['farW7a', 'farW7b', 'farW7c', 'farW7d', 'farW7e', 'farW7f'];
      /* (v1.250.1) all 9: by the hundred and seventy-ninth table this pass
         finds room only far out (the 180th would stand about 3,000 px from
         the house, in the far tundra). So the newest tables, before moving
         on to a farther ring, look at this one again, standing a little
         closer still to the ones before them: 65 hundredths of the room
         the others keep, 104 px, still more than two tables' fronts need
         not to overlap. The tables before this pass 8 and never look here,
         so they stay just where they were */
      /* (v1.261.1) all 10: by the hundred and ninety-sixth table pass 9
         has no room left at all, as the world runs out about 3,900 px
         west of the house. So the newest tables, before moving on to a
         farther ring, look at this one once more, standing a little closer
         still to the ones before them: 55 hundredths of the room the
         others keep, 88 px, which still leaves a gap of more than 30 px
         between two tables' fronts. The tables before this pass 9 and
         never look here, so they stay just where they were */
      /* (v1.262.1) the three looks (all 8, 9 and 10) are one loop: the same
         spots in the same order, only the room kept from the other tables
         differs (75, 65 and 55 hundredths), each list of rooms made when it
         is first needed */
      /* (v1.269.1) all 11: after about six more tables pass 10 finds room
         only far out, 3,000 to 4,500 px west of the house, a long walk. So
         the newest tables look at each ring once more, standing half the
         room the others keep from the tables before them, 80 px, which
         still leaves a gap of more than 20 px between two tables' fronts:
         the next 26 or so find room within about 3,200 px of the house,
         half of them within 2,000. The tables before this pass 10 and
         never look here, so they stay just where they were */
      /* (v1.282.1) all 12: by the two hundred and ninth table pass 11 finds
         room only 2,300 to 3,200 px from the house. So the newest tables look
         at each ring once more, standing 45 hundredths of the room the others
         keep, 72 px, which still leaves a gap of more than 12 px between two
         tables' fronts, and she still stands nearer a table's own front than
         any other table: the net board and the seven after it find room
         1,100 to 1,700 px from the house. The tables before this pass 11
         and never look here, so they stay just where they were */
      var NEAR8 = [[8, 0.75], [9, 0.65], [10, 0.55], [11, 0.5], [12, 0.45]], nears8 = {};
      var nearOf = function (f) {
        var a = nears8[f];
        if (!a) { a = nears8[f] = others.slice(); for (var j8 = o0; j8 < o1; j8++) a[j8] = [others[j8][0], others[j8][1], others[j8][2] * f]; }
        return a;
      };
      for (var r8 = 0; r8 < R8.length && !found; r8++) {
        var nm8 = R8[r8], RG8 = ring7(nm8), L8 = KN[nm8] || (KN[nm8] = []);
        for (var p8 = 0; p8 < NEAR8.length && !found && all >= NEAR8[p8][0]; p8++) {
          var nr8 = nearOf(NEAR8[p8][1]), at8 = 'near' + NEAR8[p8][0] + r8, q8;
          for (q8 = from(at8); q8 < RG8.n && !found; q8++) {
            var tx = H.x + RG8.dx[q8], ty = H.y + RG8.dy[q8];
            if (L8[q8] === null) continue;
            if (tx < 240 || ty < 240 || tx > W.W - 240 || ty > W.H - 240) { L8[q8] = null; continue; }
            if (!GG.clearOf(nr8, tx, ty)) continue;
            var un8 = L8[q8];
            if (un8 === undefined) {
              var b8 = W.biomeAt(tx, ty);
              un8 = sameAs7(KN, nm8, q8, b8);
              if (un8 === undefined) un8 = still8(tx, ty, function () { return b8; });
              L8[q8] = un8;
            }
            if (un8) { found = { x: tx, y: ty }; under = un8; }
          }
          AT[at8] = found ? q8 - 1 : Math.max(q8, from(at8));
        }
      }
    }
    /* the ring round the house is full, so the table looks further out,
       from 1100 px, in the same order as the others */
    if (!found) {
      var far = GG.outerRing(), lim = all ? far.n : far.near;
      for (var q = from(OK2); q < lim && !found; q++) {
        var fx = H.x + far.dx[q], fy = H.y + far.dy[q];
        var un2 = tryAt(fx, fy, function () { return W.biomeAt(fx, fy); }, OK2, q);
        if (un2) { found = { x: fx, y: fy }; under = un2; }
      }
      AT[OK2] = found ? q - 1 : Math.max(q, from(OK2));
    }
    /* (v1.105) all 2: further out still, to 1900 px, if there is no room nearer in */
    if (!found && all >= 2 && wide) {
      if (!KN.farW) KN.farW = [];
      var fr = GG.farRing();
      for (var q2 = from('farW'); q2 < fr.n && !found; q2++) {
        var gx = H.x + fr.dx[q2], gy = H.y + fr.dy[q2];
        var un3 = tryAt(gx, gy, function () { return W.biomeAt(gx, gy); }, 'farW', q2);
        if (un3) { found = { x: gx, y: gy }; under = un3; }
      }
      AT.farW = found ? q2 - 1 : Math.max(q2, from('farW'));
    }
    /* (v1.110) all 3: the near rings are full of tables now, so further out
       still, from 1900 to 2600 px, inside the edges of the world. Its
       answers about each spot are kept under their own name, farW2; the
       nearer rings' answers are the same with the wider props as without */
    if (!found && all >= 3 && wide) {
      if (!KN.farW2) KN.farW2 = [];
      var f2 = GG.fartherRing();
      for (var q3 = from('farW2'); q3 < f2.n && !found; q3++) {
        var hx = H.x + f2.dx[q3], hy = H.y + f2.dy[q3];
        if (hx < 120 || hy < 120 || hx > W.W - 120 || hy > W.H - 120) { KN.farW2[q3] = null; continue; }
        var un4 = tryAt(hx, hy, function () { return W.biomeAt(hx, hy); }, 'farW2', q3);
        if (un4) { found = { x: hx, y: hy }; under = un4; }
      }
      AT.farW2 = found ? q3 - 1 : Math.max(q3, from('farW2'));
    }
    /* (v1.123) all 4: by the fifty-second table the meadows, gardens,
       orchards and woods within 2600 px are full, so the newest also take the
       grassy hills and the snowy pine woods, from 1900 px out (then on to
       3400 px), inside the edges of the world. The tables before them pass 3
       and never look here, so they stay just where they were */
    if (!found && all >= 4 && wide) {
      /* (v1.146.0) and by the seventy-third table those are full too, so on out to 4400 px (GG.edgeRing), the same way; the tables before it found room nearer in and never look there */
      var still4 = GG.spotStillFn(W, wide, TB_OKB4), RINGS = [['farW2b', GG.fartherRing()], ['farW3', GG.farthestRing()], ['farW4', GG.edgeRing()]];
      for (var rr = 0; rr < RINGS.length && !found; rr++) {
        var nm = RINGS[rr][0], RG = RINGS[rr][1], L4 = KN[nm] || (KN[nm] = []);
        for (var q4 = from(nm); q4 < RG.n && !found; q4++) {
          var jx = H.x + RG.dx[q4], jy = H.y + RG.dy[q4];
          if (L4[q4] === null) continue;
          if (jx < 240 || jy < 240 || jx > W.W - 240 || jy > W.H - 240) { L4[q4] = null; continue; }
          if (!GG.clearOf(others, jx, jy)) continue;
          var un5 = L4[q4];
          if (un5 === undefined) un5 = L4[q4] = still4(jx, jy, function () { return W.biomeAt(jx, jy); });
          if (un5) { found = { x: jx, y: jy }; under = un5; }
        }
        AT[nm] = found ? q4 - 1 : Math.max(q4, from(nm));
      }
    }
    /* (v1.152.0) all 5: every spot above is taken, so the same three rings
       again, nearest first, now with the badlands, the desert, the savanna,
       the tundra and the mountains allowed too (TB_OKB5). Each ring's answers
       are kept under a name of their own, as the rules differ. The tables
       before this pass 4 and never look here, so they stay just where they
       were */
    if (!found && all >= 5 && wide) {
      var still5 = GG.spotStillFn(W, wide, TB_OKB5), RINGS5 = [['farW5a', GG.fartherRing()], ['farW5b', GG.farthestRing()], ['farW5c', GG.edgeRing()]];
      for (var r5 = 0; r5 < RINGS5.length && !found; r5++) {
        var nm5 = RINGS5[r5][0], RG5 = RINGS5[r5][1], L5 = KN[nm5] || (KN[nm5] = []);
        for (var q5 = from(nm5); q5 < RG5.n && !found; q5++) {
          var zx = H.x + RG5.dx[q5], zy = H.y + RG5.dy[q5];
          if (L5[q5] === null) continue;
          if (zx < 240 || zy < 240 || zx > W.W - 240 || zy > W.H - 240) { L5[q5] = null; continue; }
          if (!GG.clearOf(others, zx, zy)) continue;
          var un6 = L5[q5];
          if (un6 === undefined && r5 === 0) un6 = L5[q5] = sameAs4(W, KN, q5, zx, zy);
          if (un6 === undefined) un6 = L5[q5] = still5(zx, zy, function () { return W.biomeAt(zx, zy); });
          if (un6) { found = { x: zx, y: zy }; under = un6; }
        }
        AT[nm5] = found ? q5 - 1 : Math.max(q5, from(nm5));
      }
    }
    /* (v1.219.0) all 6: by the hundred and forty-sixth table every spot out
       to 4400 px is taken, so on out to 5400 px (GG.rimRing), with the same
       kinds of ground as all 5. Only the far west of the world reaches that
       far. The tables before this pass 5 and never look here, so they stay
       just where they were */
    if (!found && all >= 6 && wide) {
      var still6 = GG.spotStillFn(W, wide, TB_OKB5), RG6 = GG.rimRing(), L6 = KN.farW6 || (KN.farW6 = []);
      for (var q6 = from('farW6'); q6 < RG6.n && !found; q6++) {
        var vx = H.x + RG6.dx[q6], vy = H.y + RG6.dy[q6];
        if (L6[q6] === null) continue;
        if (vx < 240 || vy < 240 || vx > W.W - 240 || vy > W.H - 240) { L6[q6] = null; continue; }
        if (!GG.clearOf(others, vx, vy)) continue;
        var un7 = L6[q6];
        if (un7 === undefined) un7 = L6[q6] = still6(vx, vy, function () { return W.biomeAt(vx, vy); });
        if (un7) { found = { x: vx, y: vy }; under = un7; }
      }
      AT.farW6 = found ? q6 - 1 : Math.max(q6, from('farW6'));
    }
    /* (v1.219.1) all 7: by the hundred and fifty-second table every spot of
     all 6 is taken too. The ground from 1100 px out that the nearer passes
     never allowed there is still free: the grassy hills, the snowy pine
     woods, the badlands, the desert, the savanna, the tundra and the
     mountains from 1100 to 1900 px, and the rainforest anywhere. So the six
     rings again, nearest first, with all those kinds of ground (TB_OKB7).
     A spot a nearer pass already answered for the same ring has the same
     answer here (sameAs7), so only the spots on newly allowed ground are
     worked out; the title works those out ahead too (GG.warmSpots). The
     tables before this pass 6 and never look here, so they stay just where
     they were */
    if (!found && all >= 7 && wide) {
      var still7 = GG.spotStillFn(W, wide, TB_OKB7), RINGS7 = ['farW7a', 'farW7b', 'farW7c', 'farW7d', 'farW7e', 'farW7f'];
      for (var r7 = 0; r7 < RINGS7.length && !found; r7++) {
        var nm7 = RINGS7[r7], RG7 = ring7(nm7), L7 = KN[nm7] || (KN[nm7] = []);
        for (var q7 = from(nm7); q7 < RG7.n && !found; q7++) {
          var ux = H.x + RG7.dx[q7], uy = H.y + RG7.dy[q7];
          if (L7[q7] === null) continue;
          if (ux < 240 || uy < 240 || ux > W.W - 240 || uy > W.H - 240) { L7[q7] = null; continue; }
          if (!GG.clearOf(others, ux, uy)) continue;
          var un8 = L7[q7];
          if (un8 === undefined) {
            var b7 = W.biomeAt(ux, uy);
            un8 = sameAs7(KN, nm7, q7, b7);
            if (un8 === undefined) un8 = still7(ux, uy, function () { return b7; });
            L7[q7] = un8;
          }
          if (un8) { found = { x: ux, y: uy }; under = un8; }
        }
        AT[nm7] = found ? q7 - 1 : Math.max(q7, from(nm7));
      }
    }
    tsMemo = { props: W.props, KN: KN, hx: H.x, hy: H.y, fixed: fixed, n: n, olds: olds.map(function (o) { return o ? { x: o.x, y: o.y } : null; }), at: AT };
    Tb._spotProps = W.props; Tb._spotOlds = keepSpots(olds);
    Tb._spot = found || { x: H.x + fbx, y: H.y + fby };
    GG.spotRuns++; Tb._spotStamp = GG.stationStamp(n);
    Tb._fallback = !found;
    Tb._under = under && under.length ? new Set(under) : null;
    return Tb._spot;
  };
  /* v1.222.1: the spot of each of fourteen of the first tables near the
     house (the beak and sock tables, the bottles, the prism, the compass and
     the others), which each found it with the very same forty lines, only
     their numbers differing; now each gives just its numbers: n, its place
     in GG.STATIONS (it keeps clear of the n before it); wait, the frames
     before it looks; m, how far it keeps from the others (GG.spotOthers);
     six, whether farmyards, glades and woods are allowed as well as gardens,
     meadows and orchards; w and t, half its width and its height above its
     foot, where only flowers, tufts and clover may be (and its own spot is
     clear); fa, ft and fb, the wider box round it where only low plants may
     be; tall, whether no tree or bush may stand just in front of it; r, the
     room it needs on the ground; dx and dy, where it stands if no spot is
     found; tower, its room from the seed tower (320 if not given) */
  var TB_OK3 = { garden: 1, meadow: 1, orchard: 1 };
  function spotAt(o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; }
  GG.ringSpot = function (n, wait, m, six, w, t, fa, ft, fb, tall, r, dx, dy, tower) {
    var OK = six ? TB_OKB : TB_OK3, TL = tall ? TB_TALL : undefined;
    return function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < wait) return null;
      var stamp = GG.stationStamp(n);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = GG.STATIONS.slice(0, n).map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var key = olds.map(spotAt).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(n); return this._spot; }
      var S = (GG.Yard && GG.Yard.SLOTS) || [], others = [];
      GG.spotOthers(others, olds, m, W, tower);
      var bins = GG.houseBins(W), NF = GG.houseSolid(W);
      var cand = GG.houseRing(), span = GG.ringSpan(cand, 360, 1100), found = null, under = null, RB = GG.ringBioKnown(W), bk;
      for (var k = span[0]; k < span[1] && !found; k++) {
        var x = H.x + cand[k][1], y = H.y + cand[k][2];
        if (Math.abs(x - H.x) < 280 && y > H.y - 280 && y < H.y + 110) continue;
        if (RB && (bk = RB[k]) !== undefined && !OK[bk]) continue;
        if (NF.inside(x - w, x + w, y - t, y + 14)) continue;
        if (!GG.clearOf(others, x, y)) continue;
        if (GG.slotHit(S, x, y, 80, 130)) continue;
        if (!OK[GG.ringBiome(W, k)]) continue;
        var un = [];
        if (!GG.propsClear(bins, x, y, TB_SPOTP, TB_UNDER, TB_LOWOK, w, t, 14, fa, ft, fb, un, TL)) continue;
        if (W.isWater(x, y) || W.isWater(x, y + 30) || W.blocked(x, y, r) || W.blocked(x, y + 30, 12)) continue;
        if (GG.wetNear(W, x, y)) continue;
        found = { x: x, y: y }; under = un;
      }
      this._spotProps = W.props; this._spotKey = key;
      this._spot = found || { x: H.x + dx, y: H.y + dy };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(n);
      this._fallback = !found;
      this._under = under && under.length ? new Set(under) : null;
      return this._spot;
    };
  };
  /* v1.104.1: the parts that every table of things to do from the cabbage
     test on had a copy of, the same in each but for a few names: where she
     stands to use it, the hint when she first comes near, drawing it in the
     garden, and its card's picture getting going and stopping. A table
     keeps any it has of its own. o: key (its save), pre (its card's ids),
     hint, wait (garden frames before it works out where it stands), qs
     (its questions) and cw, ch (its card's picture size) */
  /* v1.153.1: the little drawing helpers that most of the scripts had a
     copy of each. ell0 never lets a radius drop to 0 or below; ell draws
     what it is given (a negative radius is an error, as it was). */
  var KEY_ROWS = [150, 62, 48, 16, 'short', 0];
  GG.dr = {
    /* v1.224.1: more little helpers that many scripts each wrote out the
       same: a button added to a row (btn), the garden's day number (day),
       a hash of two numbers from 0 to 1 (hz), an ellipse whatever the sign
       of its radii (ellA), a seeded random maker (rng), a number from a
       word (keyNum), a clamp to 0..1 (clamp01), a word with its first
       letter big or small (cap, lc) and the date's key (today) */
    btn: function (el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; },
    day: function () { return GG.Time ? GG.Time.day : 0; },
    hz: function (a, b) { var x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); },
    ellA: function (c, x, y, rx, ry, rot) { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot || 0, 0, Math.PI * 2); c.fill(); },
    rng: function (seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; },
    keyNum: function (k) { var h = 0; for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) | 0; return h; },
    clamp01: function (v) { return v < 0 ? 0 : (v > 1 ? 1 : v); },
    cap: function (s) { return s.charAt(0).toUpperCase() + s.slice(1); },
    lc: function (s) { return s.charAt(0).toLowerCase() + s.slice(1); },
    today: function () { return GG.Sun && GG.Sun.dayKey ? GG.Sun.dayKey() : new Date().toDateString(); },
    /* v1.225.1: and the same few methods of the older tables: near (within
       50 of the table), front, act, init, closeCard, doneTries and got */
    near: function (P) { var s = this.spot(); if (!s) return null; var dx = P.x - s.x, dy = (P.y - (s.y + 14)) * 1.2; return dx * dx + dy * dy < 2500 ? s : null; },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
    act: function () { GG.Input.clearTarget(); this.open(); },
    init: function () { this.bind(); },
    closeCard: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    /* v1.227.1: what ten of the first tables' notes say (days of tries,
       best, questions answered); this is GG.pickTable's options, with qs */
    noteTries: function (D, qn) { return 'Days of tries: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + this.qs.length + '.'; },
    /* and whether a card is still (not running its picture) */
    notRun: function () { return this.v.stage !== 'run'; },
    doneTries: function (n, pay) { return 'That is all three tries. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    got: function () { var D = this.data(); return D.gotDay === GG.dr.day() && D.got ? D.got : {}; },
    ell: function (c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, Math.PI * 2); c.fill(); },
    ell0: function (c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, Math.PI * 2); c.fill(); },
    clamp: function (v, a, b) { return v < a ? a : v > b ? b : v; },
    ease: function (f) { f = GG.dr.clamp(f, 0, 1); return f * f * (3 - 2 * f); },
    /* v1.154.1: adds an ellipse to the path being built, so that many of one
       colour can be filled at once (c.beginPath(), dot, dot, ..., c.fill()) */
    dot: function (c, x, y, rx, ry, a) {
      rx = Math.max(0.1, rx); ry = Math.max(0.1, ry); a = a || 0;
      c.moveTo(x + Math.cos(a) * rx, y + Math.sin(a) * rx); c.ellipse(x, y, rx, ry, a, 0, Math.PI * 2);
    },
    /* v1.155.1: the little wooden table most things to do stand on, with its
       shadow, drawn in the sprite's own units */
    stand: function (c) {
      c.fillStyle = 'rgba(30,40,20,0.2)'; GG.dr.ell(c, 0, 3, 24, 4.5);
      c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
      c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
      c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
    },
    /* v1.155.1: how far into its run a card's answer is (seconds, at most
       run): says why once the run is over, and moves on after the hold. null
       when moving on has already drawn the next card */
    run: function (T, v, now, run, hold) {
      var el = (now - v.runT0) / 1000;
      if (el >= run) T.tell();
      if (el >= run + hold) { T.finished(); if (v.stage === 'guess') { T.draw(); return null; } }
      return Math.min(el, run);
    },
    /* v1.165.1: four more pieces that many tables wrote out word for word:
       the little four-pointed glint over a table while something waits
       there (twenty-eight tables), fitting the card's canvas to the screen
       (twenty-four), the day's question once the cards are done (fifteen),
       and which card the picture shows and how far through its run it is
       (fifteen). cardAt gives the time (null: stop drawing) and leaves the
       card in v._C. */
    /* v1.168.1: and two more, the start of eighty-three tables' little
       pictures in the garden (a canvas three times the size, with the
       middle of the table's foot 26 across and oy down; paint draws on it)
       and of eighty-one cards' drawing (the canvas, null when the card is
       not open, sized for the screen) */
    sprite: function (T, oy, h, paint) {
      if (T._spr) return T._spr;
      var cv = document.createElement('canvas'), S = 3;
      cv.width = 52 * S; cv.height = h * S;
      var c = cv.getContext('2d');
      if (c) { c.setTransform(S, 0, 0, S, 26 * S, oy * S); paint(c); }
      T._spr = cv;
      return cv;
    },
    /* v1.170.1: and a few more that many tables wrote out for themselves:
       a little round dot (circ), a filled shape from a list of corners
       (poly), finding one of a list by its id (finder: give it the list,
       and true to have the first answer when nothing matches), whether it
       is night out in the garden (before seven in the morning or from seven
       in the evening), and the dusk laid over a card at night (dusk: how
       dark, and whether the warm lamp glow goes in the middle) */
    circ: function (c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, Math.PI * 2); c.fill(); },
    poly: function (c, P) { GG.dr.pen(c, P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); GG.dr.shut(c); },
    /* v1.177.1: the cards for today, the way 34 tables picked them for
       themselves: in the day's order for that table (key), as many as it
       shows a day (per), and never all of them with the same answer (the
       field f of each card) */
    dayPick: function (key, L, per, f) {
      var o = GG.answerOrder ? GG.answerOrder(key + '-order', L.length) : L.map(function (x, i) { return i; }), out = [], i;
      for (i = 0; i < o.length && out.length < per; i++) {
        var T = L[o[i]];
        if (out.length === per - 1 && out.every(function (U) { return U[f] === T[f]; })) continue;
        out.push(T);
      }
      return out;
    },
    finder: function (L, first) { return function (id) { for (var i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return first ? L[0] : null; }; },
    night: function () { var Tm = GG.Time || {}; return Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60; },
    dusk: function (c, CW, CH, a, lamp) {
      GG.dr.rect(c, 'rgba(20,24,60,' + a + ')', 0, 0, CW, CH);
      if (lamp) { c.fillStyle = 'rgba(255,220,140,0.16)'; GG.dr.ell(c, CW / 2, CH / 2, 320, 200); }
    },
    ctx: function (T, v, cv) {
      if (!v || !cv) return null;
      var c = cv.getContext('2d'), d = T._dpr || 1;
      if (!c) return null;
      c.setTransform(d, 0, 0, d, 0, 0);
      return c;
    },
    glint: function (c, sx, sy) {
      c.beginPath(); c.moveTo(sx, sy - 5); c.lineTo(sx + 1.3, sy - 1.3); c.lineTo(sx + 5, sy); c.lineTo(sx + 1.3, sy + 1.3);
      c.lineTo(sx, sy + 5); c.lineTo(sx - 1.3, sy + 1.3); c.lineTo(sx - 5, sy); c.lineTo(sx - 1.3, sy - 1.3); c.closePath(); c.fill();
    },
    fit: function (T, id, cw, ch) {
      var cv = GG.$(id);
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(cw * dpr), hh = Math.round(ch * dpr);
      if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; }
      T._dpr = dpr;
    },
    askToday: function (T, v, D, QS, today) {
      if (v.stage === 'done' && D.day === today && !v.asked) {
        var Q = null, j;
        if (D.qDay === today) { for (j = 0; j < QS.length; j++) if (QS[j].id === D.qId && !D.q[D.qId]) Q = QS[j]; }
        else { Q = T.question(); if (Q) { D.qDay = today; D.qId = Q.id; GG.Save.save(); } }
        v.asked = Q;
      }
    },
    cardAt: function (T, v, now, run, hold, cardOf, order) {
      var C = v.run || (v.stage === 'guess' ? T.nextCard() : null), t = -1;
      if (!C && v.last) C = cardOf(v.last);
      if (!C) C = order()[0];
      if (v.stage === 'run' && v.run) t = GG.dr.run(T, v, now, run, hold);
      else if (v.last === C.id) t = run;
      v._C = C;
      return t;
    },
    /* v1.156.1: three little steps that come up thousands of times in the
       pictures, written once: start a new shape at a point; close a shape and
       fill it; fill a rectangle in a colour (the colour stays set after, as
       before) */
    pen: function (c, x, y) { c.beginPath(); c.moveTo(x, y); },
    shut: function (c) { c.closePath(); c.fill(); },
    rect: function (c, f, x, y, w, h) { c.fillStyle = f; c.fillRect(x, y, w, h); },
    /* v1.207.1: the frame of a table's card: its dark ground, the pale
       picture panel and, with clip true, the picture's own area clipped
       (left saved, so the card's own c.restore() ends it) with words set
       centred. Thirty-nine tables began their cards with these same lines */
    frame: function (c, bg, rim, clip) {
      c.fillStyle = bg; c.fillRect(0, 0, 600, 400);
      c.fillStyle = rim; c.fillRect(2, 32, 416, 312);
      if (clip) { c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip(); c.textAlign = 'center'; c.textBaseline = 'middle'; }
    },
    /* v1.213.1: two more pieces many tables wrote out the same: the
       picture's pale background, light at the top and darker at the
       bottom (eleven tables), and a label under the picture that fades in
       once the answer has run for 1.4 seconds (twenty). lab is the table's
       own label maker, given the words, x, y and (where it takes one) a
       width */
    backdrop: function (c, top, bottom) {
      var g = c.createLinearGradient(0, 40, 0, 336);
      g.addColorStop(0, top); g.addColorStop(1, bottom);
      c.fillStyle = g; c.fillRect(10, 40, 400, 296);
    },
    lateLabel: function (c, lab, t, a, x, y, w) {
      c.save(); c.globalAlpha = GG.dr.clamp((t - 1.4) / 0.6, 0, 1);
      if (w === undefined) lab(c, a, x, y); else lab(c, a, x, y, w);
      c.restore();
    },
    /* v1.232.1: the whole picture of a card at the newer boards, which
       nine of them wrote out line for line: the frame and its backdrop
       (bg, rim, top, bot), the thing on the left painted once (paint is
       given the card's id, or the card itself with whole true), the board
       on the right from 0.4 s into the answer (board gets how far along it
       is, 0 to 1, and the time), and the label under the picture (lab, its
       words in say, by kind). T is the table, key its screen */
    /* v1.233.1: and the dark board on the right of seven of them, with its
       pale strip along the top: painted once (draw adds the three little
       signs on the strip, at alpha a). The board is 214 to 402 across and
       56 to 300 down, the strip 62 to 110, as all seven had it */
    signs: function (c, T, key, bg, a, draw) {
      GG.dr.still(c, key, 'board', 'signs', T._dpr || 1, 214, 56, 188, 244, function (e2) {
        GG.dr.rect(e2, bg, 214, 56, 188, 244);
        e2.fillStyle = 'rgba(255,255,255,0.07)'; e2.fillRect(224, 62, 168, 48);
        e2.globalAlpha = a; draw(e2);
      });
    },
    scene: function (T, key, bg, rim, top, bot, paint, board, lab, say, whole) {
      return function (c, C, t, play) {
        GG.dr.frame(c, bg, rim, true);
        GG.dr.backdrop(c, top, bot);
        GG.dr.still(c, key, 'thing', C.id, T._dpr || 1, 18, 54, 184, 248, function (e2) { paint(e2, whole ? C : C.id); });
        board(c, C, play ? GG.dr.clamp((t - 0.4) / 2.2, 0, 1) : 0, t);
        if (play) GG.dr.lateLabel(c, lab, t, say[C.k], 110, 318);
        c.restore();
      };
    },
    /* v1.211.1: a still picture painted once and copied each frame. Nine
       cards did this each in their own way. id is the card's store (let go
       when the card closes), slot names the picture, key says which one it
       is (with the screen sharpness d); a slot keeps only its latest one.
       paint gets a context in card units, w by h from x, y. keep false: not
       kept, painted again next time (the oceans before the globe's land) */
    stillImg: function (id, slot, key, d, w, h, paint, keep) {
      var S = GG.cardStore(id), o = S[slot], k = key + '|' + d;
      if (o && o._gk === k) return o;
      var cv = document.createElement('canvas'), x;
      cv.width = Math.round(w * d); cv.height = Math.round(h * d);
      x = cv.getContext('2d'); x.scale(d, d); paint(x);
      if (keep === false) return cv;
      if (o) { o.width = o.height = 1; }
      cv._gk = k; S[slot] = cv;
      return cv;
    },
    still: function (c, id, slot, key, d, x, y, w, h, paint) {
      c.drawImage(GG.dr.stillImg(id, slot, key, d, w, h, function (e) { e.translate(-x, -y); paint(e); }), x, y, w, h);
    },
    /* v1.157.1: and three more: set the pen's colour and width; draw one
       straight line; set a font, with the words centred on the point */
    nib: function (c, s, w) { c.strokeStyle = s; c.lineWidth = w; },
    sline: function (c, x0, y0, x1, y1) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); },
    /* v1.267.1: words centred on a point in the game's bold letters, and a
       straight arrow whose pointed head grows with its width (arrowP; the
       older arrow, further on, keeps its own head); 28 and 6 of the newer
       tables each had a copy, letter for letter the same */
    words: function (c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); },
    arrowP: function (c, x0, y0, x1, y1, col, w) {
      GG.dr.nib(c, col, w); GG.dr.sline(c, x0, y0, x1, y1);
      var a = Math.atan2(y1 - y0, x1 - x0), h = 4 + w * 2;
      c.fillStyle = col; GG.dr.poly(c, [x1 + Math.cos(a) * h, y1 + Math.sin(a) * h, x1 + Math.cos(a + 2.3) * h, y1 + Math.sin(a + 2.3) * h, x1 + Math.cos(a - 2.3) * h, y1 + Math.sin(a - 2.3) * h]);
    },
    cfont: function (c, f) { c.font = f; c.textAlign = 'center'; c.textBaseline = 'middle'; },
    /* v1.164.1: three pieces of a card that thirty-two of the tables each
       wrote out word for word, shared. cardLabel: a name in a white box.
       resultBar: once a card has run, the right answer at the top right,
       with a tick or a cross for hers. topCards: today's three cards along
       the top, the one showing lit up, a tick or a cross on each one
       answered (field names the right answer on each card; pad and wd
       place the name once it has its tick). The very same drawing. */
    /* v1.257.1: these three only change when she answers or the card
       changes, so on a table's card (an upright canvas on its page) each is
       painted once for how it looks and copied, not written out letter by
       letter every frame. ovl says where to keep it, or null to draw */
    ovl: function (c) {
      var cv = c.canvas, m;
      if (!cv || !c.getTransform) return null;
      if (cv._scr === undefined) cv._scr = ((cv.closest && cv.closest('.panel')) || {}).id || null;
      if (!cv._scr) return null;
      m = c.getTransform();
      if (m.b || m.c || m.e || m.f || m.a !== m.d || !(m.a > 0)) return null;
      return { id: cv._scr, d: m.a };
    },
    cardLabel: function (c, text, x, y) {
      var K = GG.dr.ovl(c);
      if (K) { GG.dr.still(c, K.id, '~name', text + '|' + x + '|' + y, K.d, x - 180, y - 20, 360, 40, function (e) { GG.dr.cardLabel(e, text, x, y); }); return; }
      GG.dr.cfont(c, '800 16px Nunito, sans-serif');
      var w = c.measureText(text).width + 16;
      GG.dr.rect(c, 'rgba(255,255,255,0.94)', x - w / 2, y - 13, w, 26);
      c.fillStyle = '#3a3a28'; c.fillText(text, x, y);
    },
    resultBar: function (c, ok, name) {
      var K = GG.dr.ovl(c);
      if (K) { GG.dr.still(c, K.id, '~bar', (ok ? '+' : '-') + name, K.d, 376, 38, 220, 42, function (e) { GG.dr.resultBar(e, ok, name); }); return; }
      GG.dr.rect(c, 'rgba(255,255,255,0.94)', 380, 42, 210, 34);
      c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; GG.dr.cfont(c, '800 17px Nunito, sans-serif');
      c.fillText(name + (ok ? '  \u2713' : '  \u2717'), 485, 59, 200);
    },
    topCards: function (c, O, cur, G, v, field) {
      var running = v.stage === 'run', i, K = GG.dr.ovl(c);
      if (K) {
        var sk = cur ? cur.id : '';
        for (i = 0; i < O.length; i++) sk += ',' + O[i].id + (O[i].id in G && !(running && O[i] === v.run) ? (G[O[i].id] === O[i][field] ? '+' : '-') : '');
        GG.dr.still(c, K.id, '~top', sk, K.d, 0, 0, 600, 38, function (e) { GG.dr.topCards(e, O, cur, G, v, field); });
        return;
      }
      GG.dr.cfont(c, '800 16px Nunito, sans-serif');
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === cur ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 8 : ox, 19, dn ? 160 : 174);
        if (dn) { var ok2 = G[o2.id] === o2[field]; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 82, 19); }
      }
    },
    /* v1.194.1: twenty-seven tables drew their card with the very same
       twenty lines, with only their own picture (scene), what happens on it
       (effect), and where the question mark sits changed. Written once here:
       the picture, then the happening or a big '?', then the answer bar, the
       card's name and today's three cards along the top. align sets the words
       centred first, for the tables that did. */
    cardDraw: function (T, stage, scene, effect, cardOf, order, kindOf, run, hold, qx, align) {
      var v = T.v, cv = GG.$(stage), c = GG.dr.ctx(T, v, cv), now = Date.now();
      if (!c) return;
      var t = GG.dr.cardAt(T, v, now, run, hold, cardOf, order), C = v._C;
      if (t === null) return;
      var f = t < 0 ? 0 : t / run, G = T.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play, v);
      if (align) { c.textAlign = 'center'; c.textBaseline = 'middle'; }
      if (play) {
        /* v1.251.1: where the key may keep its finished picture (see keyFx) */
        GG.dr._keyAt = GG.dr.keyAt(T, cv, C);
        effect(c, C, f);
        GG.dr._keyAt = null;
      } else { c.fillStyle = '#f0b030'; GG.dr.cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', qx, 180); }
      c.restore();
      if (t >= run) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      GG.dr.cardLabel(c, C.name, 210, 376);
      GG.dr.topCards(c, order(), C, G, v, 'k');
    },
    /* v1.195.1: the key beside a card's picture, which fades in once she
       answers: a white panel, its heading at the top and the answer's clue
       at the bottom, all as thirty-five tables each wrote it. rows draws
       what is in between, given e, how far the answer's highlight has come
       (and k, how far the panel has faded in). P, where given, is the
       panel's place [x, y, w, h], the words' colour, the heading's place
       and the clue's place; most use the usual ones. keyLit: the
       highlight behind the right answer's row. */
    keyPanel: function (c, f, title, clue, rows, P) {
      var k = GG.dr.ease(f / 0.4), e = GG.dr.ease((f - 0.3) / 0.5), K = GG.dr._keyAt;
      if (k <= 0) return;
      P = P || KEYP;
      /* v1.252.1: a table whose rows draw on the context they are handed
         (a third argument) gets its finished key painted once for the
         card and copied, as keyFx's are (v1.251.1) */
      if (f >= 0.8 && K && rows.length >= 3) {
        GG.dr.still(c, K.id, 'key', K.card, K.d, P[0] - 10, P[1] - 10, P[2] + 20, P[3] + 20, function (x) {
          GG.dr._keyAt = null; GG.dr.keyPanel(x, 1, title, clue, rows, P); GG.dr._keyAt = K;
        });
        return;
      }
      c.save(); c.globalAlpha = k;
      GG.dr.rect(c, 'rgba(255,255,255,0.92)', P[0], P[1], P[2], P[3]);
      c.fillStyle = P[4]; GG.dr.cfont(c, '800 15px Nunito, sans-serif'); c.fillText(title, P[5], P[6], 160);
      rows(e, k, c);
      if (clue != null) { c.fillStyle = P[4]; GG.dr.cfont(c, '800 15px Nunito, sans-serif'); c.fillText(clue, P[7], P[8], 160); }
      c.restore();
    },
    /* v1.252.1: where a table's key may keep its finished picture while
       its card's effect draws: the table's page (found once from its
       canvas), its pixel ratio and the card */
    keyAt: function (T, cv, C) {
      if (T._scr === undefined) T._scr = ((cv && cv.closest && cv.closest('.panel')) || {}).id || null;
      return T._scr ? { id: T._scr, d: T._dpr || 1, card: C.id } : null;
    },
    keyLit: function (c, e, x, y, w, h) { GG.dr.rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', x, y, w, h); },
    /* v1.200.1: more drawing that tables wrote out for themselves, word for
       word: the name in a dark pill over a card's picture (pillFn, given
       the pill's colour; ten tables), a white name with a dark edge
       (olabelFn, given how wide it may run; five), an arrow with a fixed
       head (arrow; four) or a head that grows with the line (arrowW;
       three), a box with rounded corners made of curves (qbox; seven), and
       the rows of a key panel with a picture and a short name each, the lit
       row the card's own kind (keyRows; nine) */
    pillFn: function (bg) {
      return function (c, s, x, y) {
        GG.dr.cfont(c, '800 16px Nunito, sans-serif');
        var w = Math.min(c.measureText(s).width, 300) + 18;
        c.fillStyle = bg;
        c.beginPath(); c.roundRect ? c.roundRect(x - w / 2, y - 12, w, 24, 12) : c.rect(x - w / 2, y - 12, w, 24); c.fill();
        c.fillStyle = '#ffffff'; c.fillText(s, x, y + 1, 300);
      };
    },
    olabelFn: function (wide) {
      return function (c, s, x, y, col, mw) {
        GG.dr.cfont(c, '800 16px Nunito, sans-serif');
        GG.dr.nib(c, 'rgba(0,0,0,0.45)', 4); c.strokeText(s, x, y, mw || wide);
        c.fillStyle = col || '#ffffff'; c.fillText(s, x, y, mw || wide);
      };
    },
    arrow: function (c, x0, y0, x1, y1, col, w) {
      GG.dr.nib(c, col, w || 4); GG.dr.sline(c, x0, y0, x1, y1);
      var a = Math.atan2(y1 - y0, x1 - x0);
      c.fillStyle = col; GG.dr.poly(c, [x1 + Math.cos(a) * 8, y1 + Math.sin(a) * 8, x1 + Math.cos(a + 2.4) * 10, y1 + Math.sin(a + 2.4) * 10, x1 + Math.cos(a - 2.4) * 10, y1 + Math.sin(a - 2.4) * 10]);
    },
    arrowW: function (c, x0, y0, x1, y1, col, w) {
      GG.dr.nib(c, col, w || 4); GG.dr.sline(c, x0, y0, x1, y1);
      var a = Math.atan2(y1 - y0, x1 - x0), s = (w || 4) * 2.2;
      c.fillStyle = col; GG.dr.poly(c, [x1 + Math.cos(a) * s, y1 + Math.sin(a) * s, x1 + Math.cos(a + 2.4) * s * 1.2, y1 + Math.sin(a + 2.4) * s * 1.2, x1 + Math.cos(a - 2.4) * s * 1.2, y1 + Math.sin(a - 2.4) * s * 1.2]);
    },
    qbox: function (c, x, y, w, h, r) {
      GG.dr.pen(c, x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
      c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h);
      c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
    },
    /* v1.201.1: o, when given, is [first row's middle, row step, lit
       height, letter size, which name, how far below the middle the name
       sits]; six more tables' key panels use it */
    keyRows: function (c, e, KINDS, k, icon, x, w, ix, tx, mw, o) {
      o = o || KEY_ROWS;
      for (var i = 0; i < KINDS.length; i++) {
        var K = KINDS[i], y = o[0] + i * o[1], on = K.id === k;
        if (on) GG.dr.keyLit(c, e, x, y - o[2] / 2, w, o[2]);
        icon(c, K.id, ix, y);
        c.fillStyle = on ? '#3a2a10' : '#6a6458';
        GG.dr.cfont(c, (on ? '800' : '700') + ' ' + o[3] + 'px Nunito, sans-serif');
        c.fillText(K[o[4]], tx, y + o[5], mw);
      }
    },
    /* v1.217.1: the whole key beside a card, as 31 tables each wrote it:
       a key panel headed title, the card's kind's clue at the bottom and
       its keyRows between. a holds keyRows's numbers after icon, where
       not the usual ones */
    /* v1.218.1: what 61 tables each wrote for themselves around their
       cards: finding a card or a kind by its id, the day's cards (picked
       by their kind, k) and the table itself, with its cards, kinds,
       questions and timings */
    kit: function (key, CARDS, KINDS, QS, RUN, HOLD, per) {
      return { CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: per,
        order: function () { return GG.dr.dayPick(key, CARDS, per, 'k'); },
        cardOf: GG.dr.finder(CARDS), kindOf: GG.dr.finder(KINDS, true) };
    },
    keyFx: function (title, KINDS, icon, a) {
      var kindOf = GG.dr.finder(KINDS, true);
      a = a || [428, 160, 452, 528, 110];
      function whole(c, C, f) {
        GG.dr.keyPanel(c, f, title, kindOf(C.k).secret, function (e) { GG.dr.keyRows.apply(GG.dr, [c, e, KINDS, C.k, icon].concat(a)); });
      }
      /* v1.251.1: once it has faded in (four fifths of the way through the
         run), the key is the very same every frame: its panel, heading,
         rows, little signs and clue painted once for that answer and
         copied, in place of all of it drawn afresh 60 times a second
         while the card stays open (with 10 px to spare all round, for a
         little sign that reaches past the panel's edge) */
      return function (c, C, f) {
        var K = GG.dr._keyAt;
        if (f >= 0.8 && K) GG.dr.still(c, K.id, 'key', C.k, K.d, KEYP[0] - 10, KEYP[1] - 10, KEYP[2] + 20, KEYP[3] + 20, function (x) { whole(x, C, 1); });
        else whole(c, C, f);
      };
    }
  };
  var KEYP = [424, 84, 168, 266, '#2a2a2a', 508, 104, 508, 336];
  /* v1.174.1: every table's page was the same fourteen lines of markup
     in index.html, with only its title, its notebook heading, its two
     letters and its picture's size changed. Now index.html keeps just the
     page's empty outer box, in its old place, with those four things on
     it (data-title, data-fav, data-w, data-h), and the rest is made here
     the moment the table's script runs, before the game starts: the very
     same parts, in the same order, with the same names and classes. */
  function tablePage(screen, pre) {
    var el = document.getElementById(screen);
    if (!el || el.firstChild || !el.hasAttribute('data-title')) return;
    var mk = function (tag, at, text, kids) {
      var e = document.createElement(tag);
      for (var k in at) e.setAttribute(k, at[k]);
      if (text) e.textContent = text;
      if (kids) for (var i = 0; i < kids.length; i++) e.appendChild(kids[i]);
      return e;
    };
    el.appendChild(mk('div', { 'class': 'sheet' }, null, [
      mk('header', {}, null, [mk('h2', {}, el.getAttribute('data-title')), mk('button', { 'class': 'x', 'data-close': screen }, '\u00d7')]),
      mk('div', { 'class': 'body' }, null, [
        mk('canvas', { id: pre + '-stage', width: el.getAttribute('data-w'), height: el.getAttribute('data-h') }),
        mk('div', { id: pre + '-say' }), mk('div', { id: pre + '-guess', 'class': 'hidden' }), mk('div', { id: pre + '-pick', 'class': 'hidden' }),
        mk('div', { id: pre + '-acts' }), mk('div', { 'class': 'note', id: pre + '-note' }),
        mk('div', { 'class': 'favhead' }, el.getAttribute('data-fav')), mk('ul', { id: pre + '-facts' })
      ]),
      /* v1.289.1: and, beside it, a button that walks her on to the
         nearest thing to do still waiting today, once this one is done
         (GG.nextGo) */
      mk('footer', {}, null, [mk('button', { 'class': 'btn primary grow', 'data-close': screen }, 'Back to the garden'), mk('button', { 'class': 'btn grow nextgo', hidden: '' }, 'Next thing to do')])
    ]));
    ['data-title', 'data-fav', 'data-w', 'data-h'].forEach(function (k) { el.removeAttribute(k); });
  }
  GG.tablePage = tablePage;
  /* v1.199.1: a screen's own close buttons (the x and Back to the garden).
     Each table and place used to look for them through the whole page as
     the game started, about a hundred and fifty searches of every part of
     it; every one of them sits inside its own screen, so the search is made
     there (tests20850/closers.js checks that it finds just the same ones). */
  /* v1.200.1: the parts that the older tables each wrote out for
     themselves, now made here from each table's own numbers: which tables
     in sight go on the garden's drawing list (collectFn: how far past the
     sides, the top and the bottom of the screen a table still counts,
     and, from v1.201.1, true for the older places that use where()),
     the table in the garden with its glint while something waits there
     (entryFn: the picture's place and size, then where the glint sits),
     the card's frame loop (loopFn: 0 draws, 1 ticks and draws, 2 only
     ticks) and the answer to the day's question (answerFn: the name of the
     list of wrong tries). placeName is the name of a place on the leaf
     compass, for Today, the notebook and the quiz */
  GG.collectFn = function (mx, top, bot, where) {
    return function (list, cam) {
      var s = where ? this.where() : this.spot();
      if (!s || !cam) return;
      var vw = GG.view.w, vh = GG.view.h;
      if (s.x < cam.x - mx || s.x > cam.x + vw + mx || s.y < cam.y - top || s.y > cam.y + vh + bot) return;
      this._entry.y = s.y;
      var U = !where && this._under;
      if (U && U.size) {
        var j = 0;
        for (var i = 0; i < list.length; i++) { var e = list[i]; if (!(e.p && U.has(e.p))) list[j++] = e; }
        list.length = j;
      }
      list.push(this._entry);
    };
  };
  GG.entryFn = function (hw, top, w, h, gx, gy) {
    return function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y);
      c.drawImage(this.sprite(), x - hw, y - top, w, h);
      if (this.busy()) {
        var t = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(t * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        GG.dr.glint(c, x + gx, y - gy);
      }
    };
  };
  GG.loopFn = function (mode) {
    return function () {
      var self = this;
      if (!window.requestAnimationFrame || this._raf) return;
      var step = function () {
        self._raf = 0;
        if (!self.open_) return;
        if (self._scr) GG.nextGo(self);
        if (mode) self.tick();
        if (mode < 2 && (!GG.cardRests || !GG.cardRests(self))) self.draw();
        self._raf = window.requestAnimationFrame(step);
      };
      this._raf = window.requestAnimationFrame(step);
    };
  };
  GG.answerFn = function (W) {
    return function (k) {
      var v = this.v, Q = v && v.asked;
      if (!v || !Q) return;
      var D = this.data();
      if (k !== Q.right) {
        v[W][k] = 1;
        if (GG.Sfx.click) GG.Sfx.click();
        this.say('Not quite. ' + Q.why);
        this.renderButtons();
        return;
      }
      D.q[Q.id] = 1;
      GG.Save.data.sparkles += 1;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.said = 'Yes! ' + Q.why + ' \u2726 +1.';
      v.asked = null; v[W] = {};
      this.render(true);
    };
  };
  GG.placeName = function (k) {
    if (k === 'Compass') return 'the leaf compass';
    var L = (GG.Compass && GG.Compass.PLACES) || [];
    for (var i = 0; i < L.length; i++) if (L[i][0] === k) return L[i][1];
    return null;
  };
  /* v1.289.1: once a table's turn is done for today, its card shows a
     Next thing to do button that closes it and walks her to the nearest
     other thing to do still waiting today (the first waiting row of
     Things to do today, which lists them nearest first), as its Go there
     button does. Worked out again only when the card opens or its turn
     ends, so a card left open does no more work each moment */
  GG.nextTodo = function (T) {
    if (!GG.Today || !GG.Today.rows || (GG.debugScene && GG.debugScene() !== 'world')) return null;
    var R = GG.Today.rows();
    for (var i = 0; i < R.length; i++) if (R[i].todo && GG[R[i].k] !== T) return R[i].k;
    return null;
  };
  GG.nextGo = function (T) {
    var b = T._nextB;
    if (b === undefined) { var el = document.getElementById(T._scr); b = T._nextB = el ? el.querySelector('.nextgo') : null; }
    if (!b) return;
    var done = !!(T.open_ && T.doneToday && T.doneToday());
    if (done === T._nextDone) return;
    T._nextDone = done;
    var k = done ? GG.nextTodo(T) : null;
    b._k = k;
    b.hidden = !k;
  };
  /* v1.290.1: the seventeen oldest tables each made their own card before
     there was a shared one, so they had no Next thing to do button. Now
     each gets one, after its Back to the garden, the first time its card
     is on top. It shows once that table has nothing more waiting for her
     just now (as Things to do today counts it), and a tap closes the card
     just as its own button does and walks her to the nearest thing still
     waiting. Only the card on top is looked at, and only while one is open:
     with no card open this is one look at an empty list each moment */
  var oldTop = { id: '', T: null, b: null, done: undefined }, oldScr = null;
  GG.nextGoTop = function () {
    var L = GG.UI.openPanels, id = L.length ? L[L.length - 1] : '';
    if (id !== oldTop.id) {
      oldTop.id = id; oldTop.T = oldTop.b = null; oldTop.done = undefined;
      if (!id) return;
      if (!oldScr) {
        oldScr = {};
        (GG.STATIONS || []).forEach(function (k) { if (GG[k] && !GG[k]._scr) oldScr['screen-' + k.toLowerCase()] = k; });
      }
      var k = oldScr[id], el = k && document.getElementById(id), f = el && el.querySelector('footer'), back = f && f.querySelector('[data-close="' + id + '"]');
      if (!back) return;
      var b = f.querySelector('.nextgo');
      if (!b) {
        b = document.createElement('button');
        b.className = 'btn grow nextgo';
        b.textContent = 'Next thing to do';
        f.appendChild(b);
        b.addEventListener('click', function () {
          var go = b._k;
          back.click();
          if (go && GG.Today && GG.Today.goWhenReady) GG.Today.goWhenReady(go);
        });
      }
      b.hidden = true;
      oldTop.T = GG[k]; oldTop.b = b;
    }
    var T = oldTop.T;
    if (!T) return;
    var done = !(T.busy && T.busy());
    if (done === oldTop.done) return;
    oldTop.done = done;
    var go = done ? GG.nextTodo(T) : null;
    oldTop.b._k = go;
    oldTop.b.hidden = !go;
  };
  /* v1.302.1: a gold-star button in the top corner of every table's card,
     beside its close button, that adds that thing to do to her favourites
     (v1.298.1), or takes it off. Put in the first time the card is on
     top, and set again each time a card comes to the top */
  var favMap = null, favTopId = '';
  GG.favKeyOf = function (id) {
    if (!favMap) {
      favMap = {};
      /* the pill bug box (v1.79) has a card named for the box, not for its key */
      var ALIAS = { Choice: 'screen-pillbox' };
      (GG.STATIONS || []).forEach(function (k) { var T = GG[k]; if (T) favMap[T._scr || ALIAS[k] || ('screen-' + k.toLowerCase())] = k; });
    }
    return favMap[id] || null;
  };
  GG.favShow = function (b, k) {
    var on = !!(GG.Today && GG.Today.isFav && GG.Today.isFav(k));
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.setAttribute('aria-label', on ? 'One of your favourites' : 'Add to your favourites');
    b.title = on ? 'One of your favourites (tap to take it off)' : 'Add to your favourites';
  };
  GG.favTop = function () {
    var L = GG.UI.openPanels, id = L.length ? L[L.length - 1] : '';
    if (id === favTopId) return;
    favTopId = id;
    if (!id || !GG.Today || !GG.Today.setFav) return;
    var k = GG.favKeyOf(id), el = k && document.getElementById(id), hd = el && el.querySelector('header'), x = hd && hd.querySelector('.x');
    if (!x) return;
    var b = hd.querySelector('.favx');
    if (!b) {
      b = document.createElement('button');
      b.className = 'favx'; b.textContent = '\u2726';
      hd.insertBefore(b, x);
      b.addEventListener('click', function () {
        var on = !GG.Today.isFav(k);
        GG.Today.setFav(k, on);
        GG.favShow(b, k);
        if (GG.Sfx && GG.Sfx.click) GG.Sfx.click();
        if (GG.UI.toast) GG.UI.toast(on ? 'Added to your favourites \u2726' : 'Taken off your favourites.', 2400);
      });
    }
    GG.favShow(b, k);
  };
  GG.closers = function (screen) {
    var el = document.getElementById(screen);
    return (el || document).querySelectorAll('[data-close="' + screen + '"]');
  };
  /* v1.194.1: a hundred and two tables began with the same line of
     starting values (nothing open, no hint yet, no spot found, and the key
     that brings her in). Set here instead, for any the table leaves out. */
  GG.tableFields = function (T, key) {
    var F = { v: null, open_: false, _ticks: 0, _hintT: 0, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0 };
    for (var k in F) if (!(k in T)) T[k] = F[k];
    if (!T._entry) { T._entry = { y: 0 }; T._entry[key] = true; }
  };
  GG.tableBase = function (T, o) {
    GG.tableFields(T, o.key);
    var REACH = 50, HINT = 380, SCREEN = 'screen-' + o.key;
    tablePage(SCREEN, o.pre);
    T._scr = SCREEN;
    var def = {
      /* v1.153.1: ready to work out its place once it has waited its frames */
      spotReady: function () { return this._ticks >= o.wait; },
      peek: function () { var s = GG.Save.data[o.key]; return s && typeof s === 'object' ? s : null; },
      doneToday: function () { var D = this.peek(); return !!(D && D.day === (GG.Time ? GG.Time.day : 0)); },
      canStart: function () { return !this.doneToday(); },
      busy: function () { return this.canStart(); },
      near: function (P) {
        var s = this.spot();
        if (!s) return null;
        var dx = P.x - s.x, dy = (P.y - (s.y + 14)) * 1.2;
        return dx * dx + dy * dy < REACH * REACH ? s : null;
      },
      front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
      at: function (x, y) {
        var s = this.spot();
        return s && x > s.x - 28 && x < s.x + 28 && y > s.y - 44 && y < s.y + 10 ? s : null;
      },
      act: function () {
        GG.Input.clearTarget();
        this.open();
      },
      update: function (dt) {
        if (!GG.World) return;
        if (this._ticks < o.wait) { this._ticks++; return; }
        var D = this.peek();
        if (D && (D.hinted || D.days)) return;
        this._hintT -= dt;
        if (this._hintT > 0) return;
        this._hintT = 1;
        var s = this.spot(), P = GG.Player;
        if (!s || !P || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
        if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
        this.data().hinted = true;
        GG.Save.save();
        GG.UI.toast(o.hint, 6000);
      },
      question: function () {
        var D = this.data();
        for (var i = 0; i < o.qs.length; i++) if (!D.q[o.qs[i].id]) return o.qs[i];
        return null;
      },
      collect: GG.collectFn(60, 10, 80),
      close: function () { this.open_ = false; this.v = null; this._nextDone = undefined; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
      say: function (s) { var e = GG.$(o.pre + '-say'); if (e) e.textContent = s; },
      fit: function () { GG.dr.fit(this, o.pre + '-stage', o.cw, o.ch); },
      /* v1.111.1: the tries she has made on the puzzle she is part way
         through today (its id), kept in the save, so closing the card and
         coming back does not forget them. n: how many, k: anything more
         the table keeps (which answers were tried) */
      pendGet: function (id) {
        var P = this.data().pend;
        return P && typeof P === 'object' && P.day === (GG.Time ? GG.Time.day : 0) && P.id === id && P.n >= 0 ? P : null;
      },
      pendSet: function (id, n, k) {
        this.data().pend = { day: GG.Time ? GG.Time.day : 0, id: id, n: n, k: k || null };
        GG.Save.save();
      },
      pendClear: function () { var D = this.data(); if (D.pend) delete D.pend; },
      /* v1.109.1: the parts that most of the tables wrote out word for
         word live here once (with at, above): the answer to the day's
         question (eighteen tables), the close buttons (eighteen), and the
         table in the garden with its glowing star while something waits
         there (thirteen) */
      answer: GG.answerFn('wrong'),
      bind: function () {
        if (this._bound) return;
        this._bound = true;
        var self = this;
        GG.closers(SCREEN).forEach(function (e) {
          e.addEventListener('click', function () { self.close(); });
        });
        var nb = document.querySelector('#' + SCREEN + ' .nextgo');
        if (nb) nb.addEventListener('click', function () {
          var k = nb._k;
          GG.UI.close(SCREEN); self.close();
          if (k && GG.Today && GG.Today.goWhenReady) GG.Today.goWhenReady(k);
        });
        if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
      },
      drawEntry: GG.entryFn(26, 50, 52, 54, 0, 54),
      loop: GG.loopFn(0)
    };
    for (var k in def) if (!(k in T)) T[k] = def[k];
    /* v1.214.1: 124 tables wrote out their garden label, their two
       prompts and their place in the very same few lines. Now each gives
       just its own words and numbers: label (the two words on its
       button), prompt (what the button says before and after today's
       turn) and spot (what it asks GG.tableSpot for, after itself) */
    if (o.label && !T.labelOf) T.labelOf = function () { return o.label.slice(); };
    if (o.prompt && !T.promptOf) T.promptOf = function () { return o.prompt[this.canStart() ? 0 : 1]; };
    if (o.spot && !T.spot) T.spot = function () { return GG.tableSpot.apply(GG, [this].concat(o.spot)); };
    if (o.spot && o.spot[3] > GG.spotAll) GG.spotAll = o.spot[3];   // (v1.219.1) see GG.spotAll
    /* v1.216.1: and, for 125 tables, the little picture of the table in
       the garden (sprite: what GG.dr.sprite takes after the table, its
       painting last) and, for 49, the card itself (draw: what
       GG.dr.cardDraw takes after the table) */
    if (o.sprite && !T.sprite) T.sprite = function () { return GG.dr.sprite.apply(GG.dr, [this].concat(o.sprite)); };
    if (o.draw && !T.draw) T.draw = function () { GG.dr.cardDraw.apply(GG.dr, [this].concat(o.draw)); };
    return T;
  };
  /* v1.119.1: the tables where she answers one thing at a time, from a
     row of buttons (the animal groups, the planet line-up, the shadow
     puppet, the washing line and the circuit symbols), all had the same
     score keeping, word by word. It lives here now, and each table gives
     only what is its own (o): key and screen, per (things a day), order()
     (today's things), right(S) (the right answer to S), choices(S) (the
     buttons: { id, label, off }), the lines it says (ask(n, S, first),
     run, more (before the question), rest, done(n, pay), note(D, qn)),
     facts (its notebook facts) and, if it has one, next (the old name of
     next(), kept for the tests and for its own drawing). The save is just
     as it was. (v1.120.1) Nine more use it: the ramp race, magnet, torch,
     soak, dissolve, bulb, colour detective, tub and cup telephone tables,
     which say yes ('Just as you said! ') and no ('Not what you said. ') in
     their own words, and the cup telephone keeps its questions' order
     under its old name (qkey). (v1.121.1) Four more: the pulley lift, gear
     train, change-back table and pepper dish. A button may carry its own
     class (cls, such as 'half' for a pair side by side), and run may be a
     function of the thing being tried, for words that depend on it. */
  GG.pickTable = function (T, o) {
    GG.tableFields(T, o.key);
    /* v1.189.1: what most tables say and do the same way is written once,
       here, and a table gives its own only where it differs: the answer is
       the card's k, the buttons are its KINDS (two to a row from four
       kinds up), and the words at the end of the day */
    if (!o.right) o.right = function (X) { return X.k; };
    /* v1.214.1: and the words that ask about each card, from the table's
       own first-card words (intro) and its question (q), for the 63
       tables that wrote them out in the same shape. (v1.215.1) And 41
       more, which call a card their own word (word: Page, Try, Change),
       count to their own number (of) or read another field of it (field) */
    if (!o.ask && o.q != null) o.ask = function (n, X) { return (n === 1 && o.intro ? o.intro + ' ' : '') + (o.word || 'Card') + ' ' + n + ' of ' + (o.of || 3) + ': ' + X[o.field || 'ask'] + (o.q ? ' ' + o.q : ''); };
    if (!o.choices && T.KINDS) o.choices = function () { return T.KINDS.map(function (A) { return T.KINDS.length > 3 ? { id: A.id, label: A.name, cls: 'half' } : { id: A.id, label: A.name }; }); };
    if (o.rest == null) o.rest = 'Those were today\u2019s three cards. Come back tomorrow for three more.';
    if (!o.done) o.done = function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; };
    /* v1.195.1: and the note under the card, from the place's name alone (at) */
    if (!o.note && o.at) o.note = function (D, qn) { return 'Days at ' + o.at + ': ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + o.qs.length + '.'; };
    var SCREEN = 'screen-' + o.key, PER = o.per, YES = o.yes || 'Right! ', NO = o.no || 'Not quite. ', QK = o.qkey || o.key + '-q-';
    function day() { return GG.Time ? GG.Time.day : 0; }
    var def = {
      data: function () {
        var d = GG.Save.data;
        if (!d[o.key] || typeof d[o.key] !== 'object') d[o.key] = {};
        var s = d[o.key];
        if (!s.q || typeof s.q !== 'object') s.q = {};
        if (!(s.days >= 0)) s.days = 0;
        if (!(s.right >= 0)) s.right = 0;
        if (!(s.best >= 0)) s.best = 0;
        if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
        return s;
      },
      got: function () { var D = this.data(); return D.gotDay === day() && D.got ? D.got : {}; },
      next: function () { var G = this.got(), O = o.order(); for (var i = 0; i < O.length; i++) if (!(O[i].id in G)) return O[i]; return null; },
      score: function (G) { var n = 0, O = o.order(); for (var i = 0; i < O.length; i++) if (G[O[i].id] === o.right(O[i])) n++; return n; },
      open: function () {
        this.bind();
        this.open_ = true;
        this.fit();
        this.v = { stage: this.doneToday() ? 'done' : 'guess', run: null, runT0: 0, last: null, said: null, asked: null, wrong: {} };
        this.render();
        GG.UI.open(SCREEN);
        var body = document.querySelector('#' + SCREEN + ' .body');
        if (body) body.scrollTop = 0;
        this.loop();
      },
      /* nothing on the card is moving */
      still: function () { return this.v.stage !== 'run'; },
      guess: function (k) {
        var v = this.v, S = this.next();
        if (!v || v.stage !== 'guess' || !S || !this.canStart()) return;
        var C = o.choices(S), ok = false;
        for (var i = 0; i < C.length; i++) if (C[i].id === k && !C[i].off) ok = true;
        if (!ok) return;
        var D = this.data();
        if (D.gotDay !== day() || !D.got) { D.got = {}; D.gotDay = day(); }
        D.got[S.id] = k;
        GG.Save.save();
        v.stage = 'run'; v.run = S; v.runT0 = Date.now(); v.last = S.id; v.told = false;
        if (GG.Sfx.click) GG.Sfx.click();
        this.render();
      },
      tell: function () {
        var v = this.v, S = v && v.run;
        if (!v || !S || v.told) return;
        v.told = true;
        v.said = (this.got()[S.id] === o.right(S) ? YES : NO) + S.says;
        this.say(v.said);
      },
      finished: function () {
        var v = this.v, S = v && v.run;
        if (!v || v.stage !== 'run' || !S) return;
        this.tell();
        v.run = null;
        if (!this.next()) this.finish();
        else v.stage = 'guess';
        this.render(true);
      },
      finish: function () {
        var v = this.v, D = this.data(), G = this.got();
        if (this.doneToday()) return;
        var n = this.score(G), all = n === PER, pay = 1 + (all ? 1 : 0);
        D.days++; D.day = day();
        if (all) D.right++;
        if (n > D.best) D.best = n;
        GG.Save.data.sparkles += pay;
        if (GG.Sfx.coin) GG.Sfx.coin();
        if (GG.UI.refreshHud) GG.UI.refreshHud();
        GG.Save.save();
        v.stage = 'done';
        v.said = (v.said ? v.said + ' ' : '') + o.done(n, pay);
      },
      render: function (keepSay) {
        var v = this.v;
        if (!this.open_ || !v) return;
        var D = this.data(), QS = o.qs;
        GG.dr.askToday(this, v, D, QS, day());
        var S = this.next(), G0 = this.got(), n = S ? o.order().filter(function (U) { return U.id in G0; }).length + 1 : 0;
        var ask = S ? ' ' + o.ask(n, S) : '';
        if (v.stage === 'run') this.say(typeof o.run === 'function' ? o.run(v.run) : o.run);
        else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' ' + o.more : '')));
        else if (v.stage === 'guess') this.say(ask.slice(1));
        else if (v.stage === 'done') this.say(v.asked ? o.more : o.rest);
        this.renderButtons();
        var note = GG.$(o.pre + '-note');
        if (note) note.textContent = o.note(D, QS.filter(function (q) { return D.q[q.id]; }).length);
        var fl = GG.$(o.pre + '-facts');
        if (fl && !fl.children.length) o.facts.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
        if (this._scr) GG.nextGo(this);
      },
      renderButtons: function () {
        var self = this, v = this.v;
        var gs = GG.$(o.pre + '-guess'), pick = GG.$(o.pre + '-pick'), acts = GG.$(o.pre + '-acts');
        [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
        if (gs) {
          var S = v.stage === 'guess' && this.next();
          gs.classList.toggle('hidden', !S);
          if (S) o.choices(S).forEach(function (ch) {
            var b = add(gs, ch.label, ch.cls || (ch.off ? 'wrong' : ''), function () { self.guess(ch.id); });
            if (ch.off) b.disabled = true;
          });
        }
        var Q = v.asked;
        if (pick) {
          pick.classList.toggle('hidden', !Q);
          if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
          if (Q) GG.answerOrder(QK + Q.id, Q.opts.length).forEach(function (k) {
            var b = add(pick, Q.opts[k], v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
            b.disabled = !!v.wrong[k];
          });
        }
        if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close(SCREEN); self.close(); });
        function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
      },
      init: function () { this.bind(); }
    };
    for (var k in def) if (!(k in T)) T[k] = def[k];
    if (o.next && !(o.next in T)) T[o.next] = function () { return this.next(); };
    return T;
  };
  /* v1.106.1: every table asks for this several times a frame, and each
     used to add up the tables before it afresh. Now the sums for all of
     them are made once a frame (GG.frameNo) and kept, along with the
     powers of two; a table that becomes ready partway through a frame is
     seen the next frame, and a table that looks again for its place
     (GG.spotRuns) is seen at once. */
  /* v1.132.1: with more than fifty tables the sums (one 2 to the power of
     each table's place) grew too big for a number to hold exactly, so a
     change to one of the first tables could go unseen by the newest ones.
     Now each list of which tables are ready (as a string of 0s and 1s, one
     for each of the first n tables) is given its own small number the
     first time it is seen, and kept; the answer is spotRuns times 2^21
     plus that number, exact for any number of tables. A different list,
     or a table looking again, always gives a different answer, and the
     same list the same answer, all game long. */
  /* v1.162.1: and every frame that list was written out afresh, as ninety
     strings each one longer than the last, and each was looked up; nearly
     every frame it is just what it was the frame before. Now each frame
     only asks each table whether it is ready, and the strings are made
     again only from the first table whose answer changed (most frames,
     none): the very same numbers, for a fraction of the work. */
  var stampPre = null, stampF = -1, stampIds = new Map(), STAMP_IDS = 2097152, stampBits = [], stampStr = [];
  GG.stationStamp = function (n) {
    var L = GG.STATIONS, f = GG.frameNo;
    if (!stampPre || stampF !== f || f === undefined || stampPre.length !== L.length + 1) {
      if (stampIds.size > STAMP_IDS - L.length - 2) { stampIds.clear(); GG.spotRuns++; stampPre = null; }
      var id = function (k) { var v = stampIds.get(k); if (v === undefined) { v = stampIds.size; stampIds.set(k, v); } return v; };
      var from = stampPre && stampPre.length === L.length + 1 && stampBits.length === L.length ? L.length : 0, i, b;
      for (i = 0; i < L.length; i++) {
        var s = GG[L[i]]; b = s && s.spotReady && s.spotReady() ? '1' : '0';
        if (b !== stampBits[i] && i < from) from = i;
        stampBits[i] = b;
      }
      stampBits.length = L.length;
      if (!from) { stampPre = [id('')]; stampStr = ['']; }
      for (i = from; i < L.length; i++) { stampStr[i + 1] = stampStr[i] + stampBits[i]; stampPre[i + 1] = id(stampStr[i + 1]); }
      stampPre.length = stampStr.length = L.length + 1;
      stampF = f === undefined ? -1 : f;
    }
    return GG.spotRuns * STAMP_IDS + stampPre[n];
  };
  GG.stampFresh = function () { stampF = -1; };
  /* v1.166.1: the things to do near the house, gathered for drawing. Every
     table's collect asks for its spot and then gives up at once when that is
     out of sight (at most 70 px to the side, 20 above or 100 below the
     screen), and with ninety-odd tables, asking them all every frame was a
     good part of a frame's own work. Where each table stands is kept here,
     looked at again whenever any table becomes ready or stops being, the
     props change, or half a second has gone by, and only the tables within
     160 px of the screen (200 below) are asked. The ones with no spot yet
     are still asked each frame, just as before. */
  /* v1.167.1: the same list of where they stand also spares asking every
     table, every frame, whether she is near enough to it for its button
     (GG.tablesKnown, used by updateWorld). Looked at again on a new frame
     number at most every 30 frames, rather than every 30 calls, now that
     two things use it. */
  var CT = { props: null, stamp: -1, n: -1, f: -1, xs: [], ys: [] };
  GG.tablesKnown = function () {
    var L = GG.STATIONS, n = L.length, W = GG.World, i, T, s, f = GG.frameNo | 0;
    var st = GG.stationStamp(n), pr = W && W.props;
    if (CT.props !== pr || CT.stamp !== st || CT.n !== n || f - CT.f >= 30 || f < CT.f) {
      CT.props = pr; CT.stamp = st; CT.n = n; CT.f = f;
      for (i = 0; i < n; i++) {
        T = GG[L[i]]; s = T && T.spot ? T.spot() : null;
        CT.xs[i] = s ? s.x : NaN; CT.ys[i] = s ? s.y : NaN;
      }
    }
    return CT;
  };
  GG.collectTables = function (list, cam) {
    var L = GG.STATIONS, n = L.length, i, T, x;
    GG.tablesKnown();
    var x0 = cam.x - 160, x1 = cam.x + GG.view.w + 160, y0 = cam.y - 160, y1 = cam.y + GG.view.h + 200;
    for (i = 0; i < n; i++) {
      x = CT.xs[i];
      if (x === x && (x < x0 || x > x1 || CT.ys[i] < y0 || CT.ys[i] > y1)) continue;
      T = GG[L[i]];
      if (T) T.collect(list, cam);
    }
  };
  /* v1.96.1: the answers about each spot round the house that do not
     depend on the other things to do (the house, the yard, the props there,
     water, the ground), shared by the tables that all ask the very same
     questions, so each spot is looked at once rather than once for each
     table. kind is 'ring' or 'outer' (which list of spots), idx the spot's
     place in it. Worked out afresh whenever the props or the yard change. */
  /* v1.98.1: the spots past the usual ring round the house, from 1100 to
     1600 px out on a 20 px grid, nearest first (then by dx, then by dy),
     made once and shared by every table that looks there (each used to
     keep its own list, about 4 MB between them). dx and dy hold each spot's
     offset from the house; near is how many lie within 1340 px, the part
     most of them look in, which comes first in just the order they had */
  var OUTER = null;
  /* v1.110.1: the spots on a 20 px grid more than r0 and up to r1 px from
     the house, nearest first (then by dx, then by dy), as two lists of
     offsets. Each spot is sorted by one number that holds its distance
     squared, then dx, then dy, all whole numbers, so the order is exactly
     the order the rings below had when they were sorted as lists of
     [distance, dx, dy], and it takes a fraction of the time (the spots
     from 1900 to 2600 px out made one moment of the title 20 ms long) */
  /* v1.136.1: the same spots in the same order, made faster. They are
     counted out by distance squared, a whole number of 20 px steps, so no
     sort is needed: going along dx and then dy, each spot is put straight
     after the spots its distance had already, which is just the order the
     sort gave them. Then each handful of spots the same distance squared
     apart is put in order where it lies, by Math.hypot, then dx, then dy,
     without making a little list for every handful (the farthest ring alone
     has thousands of them). The title's longest moments were these rings
     being made, one after another */
  function gridRing(r0, r1) {
    var a0 = r0 / 20, a1 = r1 / 20, s0 = Math.floor(a0 * a0), s1 = Math.floor(a1 * a1), top = Math.floor(a1), cnt = new Int32Array(s1 - s0 + 2), a, b, i, k, n = 0;
    /* (v1.234.1) each column only between the ring's inner and outer edge */
    var B0 = new Int32Array(2 * top + 1), B1 = new Int32Array(2 * top + 1);
    for (a = -top; a <= top; a++) {
      var o = s1 - a * a, hi = Math.floor(Math.sqrt(o)), lo = 0, u = s0 - a * a;
      while ((hi + 1) * (hi + 1) <= o) hi++;
      while (hi * hi > o) hi--;
      if (u >= 0) { lo = Math.floor(Math.sqrt(u)); while (lo * lo <= u) lo++; while (lo > 0 && (lo - 1) * (lo - 1) > u) lo--; }
      B0[a + top] = lo; B1[a + top] = hi;
      for (b = lo; b <= hi; b++) { var q = a * a + b * b; cnt[q - s0] += b ? 2 : 1; n += b ? 2 : 1; }
    }
    for (i = 0, k = 0; i < cnt.length; i++) { var c = cnt[i]; cnt[i] = k; k += c; }
    var X = new Int16Array(n), Y = new Int16Array(n), S = new Int32Array(n), Hy = new Float64Array(16), T1 = top + 1, M = new Float64Array(T1 * T1), E = new Int32Array(n);
    for (a = -top; a <= top; a++) {
      var l2 = B0[a + top], h2 = B1[a + top];
      for (b = l2; b <= h2; b++) {
        var q2 = a * a + b * b;
        var e = (a < 0 ? -a : a) * T1 + b;
        if (b) { k = cnt[q2 - s0]++; X[k] = a * 20; Y[k] = -b * 20; S[k] = q2; E[k] = e; }
        k = cnt[q2 - s0]++; X[k] = a * 20; Y[k] = b * 20; S[k] = q2; E[k] = e;
      }
    }
    /* spots the same distance squared apart are put in just the order the
       old sort gave them, by Math.hypot (which can differ in its last
       place between them), then dx, then dy; each column puts -dy before
       +dy, so a handful starts nearly in order */
    for (i = 0; i < n;) {
      var j = i + 1;
      while (j < n && S[j] === S[i]) j++;
      if (j - i > 1) {
        if (j - i > Hy.length) Hy = new Float64Array(j - i);
        /* (v1.234.1) Math.hypot looks only at each offset's size, so the
           four spots (+-dx, +-dy) share one answer, worked out once (E is
           each spot's place in M) */
        for (k = i; k < j; k++) { var f = E[k]; Hy[k - i] = M[f] || (M[f] = Math.hypot(X[k], Y[k])); }
        for (k = i + 1; k < j; k++) {
          var h = Hy[k - i], x = X[k], y = Y[k], m = k - 1;
          while (m >= i && (Hy[m - i] > h || (Hy[m - i] === h && (X[m] > x || (X[m] === x && Y[m] > y))))) { Hy[m + 1 - i] = Hy[m - i]; X[m + 1] = X[m]; Y[m + 1] = Y[m]; m--; }
          Hy[m + 1 - i] = h; X[m + 1] = x; Y[m + 1] = y;
        }
      }
      i = j;
    }
    return { n: n, dx: X, dy: Y };
  }
  GG.outerRing = function () {
    if (OUTER) return OUTER;
    var R = gridRing(1100, 1600), near = 0;
    for (var i = 0; i < R.n; i++) if (R.dx[i] * R.dx[i] + R.dy[i] * R.dy[i] <= 1340 * 1340) near = i + 1;
    OUTER = { n: R.n, near: near, dx: R.dx, dy: R.dy };
    return OUTER;
  };
  /* v1.105: the spots further out still, past 1600 and up to 1900 px, in
     the same order, for the tables that find no room nearer in */
  var FARR = null;
  GG.farRing = function () {
    if (!FARR) FARR = gridRing(1600, 1900);
    return FARR;
  };
  /* v1.110: the spots from 1900 to 2600 px out, on the same 20 px grid,
     nearest first, made once (for the tables that find no room nearer in) */
  var FARR2 = null;
  GG.fartherRing = function () {
    if (!FARR2) FARR2 = gridRing(1900, 2600);
    return FARR2;
  };
  /* v1.123: from 2600 to 3400 px out, the same way */
  var FARR3 = null;
  GG.farthestRing = function () {
    if (!FARR3) FARR3 = gridRing(2600, 3400);
    return FARR3;
  };
  /* v1.146.0: and from 3400 to 4400 px, out towards the corners of the world */
  var FARR4 = null;
  GG.edgeRing = function () {
    if (!FARR4) FARR4 = gridRing(3400, 4400);
    return FARR4;
  };
  /* v1.219.0: and from 4400 to 5400 px, which only the far west of the
     world reaches */
  var FARR5 = null;
  GG.rimRing = function () {
    if (!FARR5) FARR5 = gridRing(4400, 5400);
    return FARR5;
  };
  GG.spotSharedLists = function (W) {
    var Y = GG.Yard, yn = Y && Y.list ? Y.list.length : 0, c = W._spotShared;
    if (!c || c.props !== W.props || c.n !== W.props.length || c.yn !== yn || c.slots !== (Y && Y.SLOTS)) c = W._spotShared = { props: W.props, n: W.props.length, yn: yn, slots: Y && Y.SLOTS, ring: [], outer: [] };
    return c;
  };
  GG.spotShared = function (W, kind, idx, fn) {
    var c = GG.spotSharedLists(W);
    var L = c[kind] || (c[kind] = []), v = L[idx];
    if (v === undefined) v = L[idx] = fn();
    return v;
  };
  /* [first, one past the last] of the spots with dmin <= d <= dmax */
  GG.ringSpan = function (R, dmin, dmax) {
    var lo = 0, hi = R.length, m;
    while (lo < hi) { m = (lo + hi) >> 1; if (R[m][0] >= dmin) hi = m; else lo = m + 1; }
    var a = lo;
    hi = R.length;
    while (lo < hi) { m = (lo + hi) >> 1; if (R[m][0] > dmax) hi = m; else lo = m + 1; }
    return [a, lo];
  };
  /* the props within 1400 px of the house, in buckets 80 px square, in the
     order they come in W.props (made again whenever W.props changes) */
  var FLORA_T = { flower: 1, grassTuft: 1, clover: 1 };
  /* v1.103.2: wide asks for the props further out from the house (v1.105:
     out to 2040 px, the furthest spot a table looks at, 1900 px, and the
     140 px round it that it looks at); the usual ones stop at 1400, short
     of the outer ring */
  GG.houseBins = function (W, wide) {
    /* (v1.110) wide 2 reaches out to 2740 px, for the tables past the far
       ring; (v1.123) and now to 3540 px, for the farthest ring; (v1.149.1)
       and to 4500 px, for the ring at the edge of the world (GG.edgeRing,
       out to 4400 px), whose tables nearest that line could not see a
       bush or a moss mound just past it. A spot nearer in only ever asks
       about props within 110 px of it, so it sees just what it saw before;
       (v1.221.1) and to 5500 px, the whole world, for the ring past that
       (GG.rimRing, out to 5400 px), whose table at the western edge stood
       on a soil crust and a clump of grass just past 4500 px it could not
       see */
    var c = wide === 2 ? W._houseBinsW2 : wide ? W._houseBinsW : W._houseBins, far = wide === 2 ? 5500 : wide ? 2040 : 1400;
    if (c && c.props === W.props && c.n === W.props.length) return c.bins;
    var H = W.HOUSE, BS = 80, bins = new Map(), P = W.props, abs = Math.abs, floor = Math.floor;
    for (var i = 0; i < P.length; i++) {
      var q = P[i];
      if (abs(q.x - H.x) >= far || abs(q.y - H.y) >= far) continue;
      var key = (floor(q.x / BS) + 512) * 4096 + (floor(q.y / BS) + 512), L = bins.get(key);
      if (L) L.push(q); else bins.set(key, [q]);
    }
    c = { props: P, n: P.length, bins: bins };
    if (wide === 2) W._houseBinsW2 = c; else if (wide) W._houseBinsW = c; else W._houseBins = c;
    return bins;
  };
  /* How many props that are not flowers, tufts or clover are surely inside
     the box from x0 to x1 and y0 to y1. They are counted on a 10 px grid
     with running totals, so it takes one step; only the squares wholly
     inside the box, with a square to spare all round, are counted, so it
     can only ever count too few. A finder that turns a spot down when any
     such prop is in that box can ask this first and turn it down at once:
     the answer is the same, without its slower tests. (The holes in the
     snow do not use it: their box is too small to turn many down.) */
  GG.houseSolid = function (W) {
    var c = W._houseSolid;
    if (c && c.props === W.props && c.n === W.props.length) return c;
    var H = W.HOUSE, C = 10, N = 280, ox = H.x - 1400, oy = H.y - 1400, N1 = N + 1, floor = Math.floor, ceil = Math.ceil;
    var cnt = new Int32Array(N * N), S = new Int32Array(N1 * N1), P = W.props, i, j;
    for (i = 0; i < P.length; i++) {
      var q = P[i];
      if (FLORA_T[q.type]) continue;
      var cx = floor((q.x - ox) / C), cy = floor((q.y - oy) / C);
      if (cx >= 0 && cx < N && cy >= 0 && cy < N) cnt[cy * N + cx]++;
    }
    for (j = 0; j < N; j++) {
      var run = 0;
      for (i = 0; i < N; i++) {
        run += cnt[j * N + i];
        S[(j + 1) * N1 + i + 1] = S[j * N1 + i + 1] + run;
      }
    }
    c = W._houseSolid = {
      props: P, n: P.length,
      inside: function (x0, x1, y0, y1) {
        var i0 = ceil((x0 - ox) / C) + 1, i1 = floor((x1 - ox) / C) - 2;
        var j0 = ceil((y0 - oy) / C) + 1, j1 = floor((y1 - oy) / C) - 2;
        if (i0 < 0) i0 = 0;
        if (j0 < 0) j0 = 0;
        if (i1 > N - 1) i1 = N - 1;
        if (j1 > N - 1) j1 = N - 1;
        if (i1 < i0 || j1 < j0) return 0;
        return S[(j1 + 1) * N1 + i1 + 1] - S[j0 * N1 + i1 + 1] - S[(j1 + 1) * N1 + i0] + S[j0 * N1 + i0];
      }
    };
    return c;
  };

  GG.el = function (tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  GG.$ = function (id) { return document.getElementById(id); };
})(window.GG = window.GG || {});
