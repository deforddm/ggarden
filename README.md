# Guin's Garden

A gentle, top-down bug catching and fishing game for Guin, built as a web app / PWA
(same approach as NONOSLAM and PacCraft: plain HTML + JavaScript, no build
tools needed, installable to a phone home screen, works offline).

## Play it

* **Artifact (private link):** published from the Claude session.
* **Web / phone:** https://deforddm.github.io/ggarden/  (GitHub Pages)
* **Locally:** open `index.html` in a browser, or `dist/index.html`
  (single self-contained file, no other files needed).

## The night sky (v1.21)

Two telescopes: one in the cottage garden, one on top of the Mesa. After dark
the action button says **STARS**. What opens is the real sky over eastern
Washington for the real date: about 1,350 stars from the Hipparcos catalogue in
their true places and colours, turning round Polaris as the night is slid
along, and the real Moon in its real phase. Tap a star to start a
join-the-dots puzzle; touch every ringed star and the constellation goes in
the new **Star Book** (26 constellations and 5 sky treasures). The sky is
seasonal, as the real one is. The Mesa is a dark site: more stars, the Milky
Way, and the faint things that need one. Code: `src/ui/sky.js`; words:
`src/data/sky.js`; star data (generated, BSD-3 notice inside):
`src/data/stars.js`; test: `tests/v121sky.js`.

## The polish pass (v1.23)

The girl and the boy are built differently (shoulders, stance, legs, arm
swing, brows, eyes, lashes, cheeks, mouth - all driven from `resolve()` in
`src/render/playerart.js`), and switching body in the creator swaps anything
that belongs only to the other one. Footsteps sound like the ground
(`GG.stepSurface`, `GG.Sfx.step(surface)`), the music has an echo and a harp
line, and `src/render/polish.js` adds cloud shadows, footstep dust and
ripples, the net's streak, catch sparkles and a soft vignette. Test:
`tests/v123polish.js`.

## Favours and ranks (v1.22)

A **Favour Board** beside the cottage (and in the Garden Menu): each real day
three animals ask a small favour - one about bugs, one about fishing or
picking, one about being kind (a hello, fetch, a wish on a shooting star).
12 sparkles each, 20 more for all three, no streaks and nothing lost by
missing a day. **Ranks**: every page in the books (eight since v1.34) plus every favour is
one step, thirteen ranks from Seedling to Guardian of the Garden, each with a
medal and a card when she goes up. An older save is told the rank it has
already earned the first time it opens. Code: `src/game/favours.js`; test:
`tests/v122favours.js`.

## Since v1.24 (to v1.91.1)

Each of these has its words in `src/data/<name>.js` and its code in
`src/game/<name>.js` (drawing in `src/render/` where it has its own art).
`tests/v1333features.js` stands her at each one, presses its button and
checks something happens.

* **Buttons and fish (v1.24)** - picture buttons; fish that bend, scull and
  leave a wake; shapes per kind. `tests/v124buttons.js`, `tests/v1241audio.js`
  (no clicks), `tests/v1243perf.js` (the stamped pictures).
* **Stamped pictures (v1.24.3 - v1.27.1)** - busy props (grass, reeds, trunks,
  rocks, dog park things, crops...) are painted once into a picture and
  stamped. Two stores: per-prop sprites (`Props.<name>._sprites()`) and the
  band store (`GG.stampedProps()`, `src/render/propart.js`); fruit crops have
  a 4-million-pixel least-recently-used budget (`src/render/fruitart.js`).
  `GG.onFreshPictures` / `GG.freshPictures()` (`src/core/util.js`) throw them
  all away and repaint when the phone may have spoiled them.
* **Garden beds (v1.25)** - four beds by the door, seeds, watering, real
  visitors; four bed-only flowers (`where: 'beds'`). `beds.js`.
* **The moth sheet (v1.26)** - a lit sheet after dark, 20 night visitors.
  `mothsheet.js`.
* **Under logs and stones (v1.27)** - lift, look, put back; 18 kinds.
  `underlogs.js`, `tests/v1332stone.js`.
* **Egg to butterfly (v1.28)** - monarchs and cabbage whites lay on the bed
  plants and grow up there. `lifecycle.js` (`GG.Life`).
* **The bee hotel (v1.29)** - three solitary bees and wasps. `beehotel.js`.
* **Pond dipping (v1.30) and the Pond Book (v1.31)** - a platform on the east
  bank of the Lily Pond (not fishable - `World.onDeck`), 19 pond animals.
  `dipping.js`, `src/render/pondart.js`.
* **Animal tracks (v1.32)** - mud and sand patches with daily tracks, 15 kinds.
  `tracks.js`, `src/render/trackart.js`.
* **Rock hounding (v1.33)** - a rock kit and the Rock Book, 15 rocks.
  `rocks.js`, `src/render/rockart.js`.
* **v1.33.1 - v1.33.2** - pictures repainted after the phone wipes them, the
  zoom set again after a lost drawing context or coming back to the game
  (`checkScreen()` in `src/main.js`), long prompts wrap. `tests/v1332screen.js`.
* **Leaf detective (v1.34)** - fallen leaves under real trees (`World.leafSpots`,
  built after the rock spots, no dice), a five-part tree kit (hand lens, count,
  look up, bark rubbing, look down) and the Tree Book, 15 Pacific Northwest
  trees. A spot keeps its tree for good; `GG.LEAF_TREES` maps each tree prop
  to the real trees it can be. `leaves.js`, `src/render/leafart.js`,
  `tests/v134leaves.js`. v1.34.2: the Garden Menu map twinkles at every
  leaf, rock and tracks spot not yet worked out today (`drawMapMarks`).
* **Clear sound (v1.34.1)** - a 90 Hz rumble filter before the limiter (phone
  speakers buzz on what they cannot play), the music's bass and pad lifted an
  octave, a slower limiter attack, `latencyHint: 'playback'`, ambience beds
  that only touch their volume when it changes and switch off after 3 s of
  silence, and the sound paused while the game is hidden. `tests/v1341sound.js`.
* **Snow days (v1.35)** - in December, January and February (the phone's own
  calendar) most showers are snow (`GG.Time.snow`; the first shower of a
  winter session always is, and some winter days start with snow lying).
  `GG.Snow.level` (0-1) settles while it falls and melts afterwards; a noise
  field decides which ground goes white first, drawn as one small stretched
  picture per chunk (`drawCover`, at most one new chunk a frame). 114 fixed
  snowdrifts where it lies deep: ROLL three times for a snowman, each with a
  true snow fact (sources in `src/game/snow.js`), 10 sparkles for the first
  three of a snowfall, counted in `Save.data.snowmen`. Footprints, a snow
  crunch underfoot, a hushed garden, and snow fleas, snow flies and snow
  scorpionflies out on fresh snow (`Snow.bugHere`). `snow.js`.
* **The snowflake lens (v1.36)** - while `GG.Time.snow`, the round blue
  button (`btn-fish`) becomes LENS: a snowflake lands on her mitten and
  the lens card shows one of 11 real kinds of snow crystal
  (`src/data/snowflakes.js`, sources in its header), drawn in code
  (`src/render/flakeart.js`). Each snowfall has a cloud (cold, warm, mid,
  change) that sets which kinds fall, and the card says which. 20 sparkles
  a new kind; `Save.data.flakes`. `flakes.js`. The service worker now
  installs with `cache: 'reload'` so a new version never stores an older
  version's files.
* **Tracks in the snow (v1.37)** - a track patch under lying snow
  (`Snow.coverAt > 0.5`) is drawn in `TrackArt.SNOW` and says "in the
  snow". From December to February (`Snow.season()`) the three kinds with
  a `winter` line in `src/data/tracks.js` (black bear, painted turtle,
  garter snake) leave no tracks; sources in its header. The companion
  leaves paw, hoof or bird prints (`Snow.stepFriend`); snow on the cottage
  roof and window boxes (`roofSnow` in `propart.js`). `coverAt` is 0 on
  beaches; the snow fades softly at a beach edge; a level change only
  rewrites alpha.
* **Snow angels (v1.38)** - when it is not snowing and she has stood still
  0.35 s in deep open snow (`Snow.angelReady`), the round button becomes
  ANGEL (`data-icon="angel"`). `Snow.makeAngel` keeps her still for 1.8 s
  while the arms and legs sweep, then she steps out; 5 sparkles for the
  first three of a snowfall, `Save.data.angels`, a snow fact. Angels melt
  with the snow (`Snow.angels`, at most 8).
* **Who is out in winter (v1.39)** - `GG.WINTER` in `src/data/animals.js`
  (sources in the comment above it) lists 13 friends that hibernate or
  migrate. `GG.winterAway(def)` is true for them from December to February
  (`Snow.season()`): they are left out of `Friends.eligible`, out of who
  asks a favour, yard bats roost all night, and the Friends Book shows an
  "In winter" line all year.
* **The shortest day (v1.40)** - `src/game/sun.js` (`GG.Sun`) works out
  today's sunrise, sunset and day length for `GG.SKY_PLACE` with the sky's
  own astronomy (`GG.Sky._astro`), within a few seconds of
  sunrise-sunset.org for Pasco, and finds solstices and equinoxes from the
  Sun's ecliptic longitude. The Star Book shows "The Sun today"; on the day
  of one, a toast once (`Save.data.sunSaid`).
* **Feeder Watch (v1.41)** - by a `feederPole` in the morning or day the
  main button says WATCH (`src/game/feederwatch.js`, panel
  `#screen-feeder`). A 30-second watch of planned visits (juncos on the
  ground, chickadees and nuthatches on the tray); she sets the most of each
  kind seen at one time, the Project FeederWatch rule (sources in the
  file). The answer is computed from the visits. First count each game day
  pays 3 a kind right plus 5 for all; `Save.data.feeder`.
* **Smoother plants and stones (v1.41.1)** - each stamped prop remembers its
  last picture under a Symbol key (`propart.js`), so the key is not worked
  out again every frame; forgotten pictures are marked `dead`.
* **Under the ice (v1.42)** - `src/game/icepond.js` (`GG.IcePond`). With
  `Snow.level >= 0.45` the Lily Pond freezes 2 to 6 water cells out from the
  bank (Euclidean distance, a little noise on the edge); one picture of the
  ice, cut to the same outline the ground paints, is drawn after the fish
  shadows. No ripples, bobber or fish shadows on the ice. By the ice the
  main button says PEEK: a cross-section card (`#screen-ice`) of five things
  to tap (ice, water, fish, painted turtle, bullfrog), facts sourced in the
  file; all five pays 8 once a game day; `Save.data.ice`.
* **Lighter grass and flowers (v1.42.1)** - a stamped prop sets its whole
  matrix (foot, lean, FIT size) with one `setTransform` and puts the
  canvas's own back, in place of save, translate, transform and restore:
  about 400 fewer canvas calls a frame (2317 to 1926 at home).
* **Snowy branches (v1.43)** - `src/game/brush.js`: `GG.SnowCaps.of(p)` is
  0, 1 (a dusting, `Snow.level >= 0.45`) or 2 (heavy, `>= 0.65`) where the
  snow covers the plant's foot; `propart.js` paints white caps into the
  tree, pine and bush pictures (`source-atop`), each amount a picture of its
  own, the new ones spread over frames. By a heavy pine or bush the main
  button says BRUSH (`GG.Brush`): a puff of falling snow, a fact (Chicago
  Botanic Garden; Illinois DNR on the subnivean zone), a sparkle for the
  first six each snowfall; fresh snow covers them again. `Save.data.brush`.
* **Less tidying up (v1.43.1)** - `GG.watchMatrix(ctx)` (propart.js, called
  from `boot`) wraps the game context's translate, scale, rotate,
  transform, setTransform, resetTransform, restore and reset so they forget
  a remembered matrix; stamped props read it with `matOf(c)` and put it
  back after drawing. `getTransform` calls (each a new DOMMatrix) at home:
  about 225 to 19 a frame. Pictures identical.
* **The Christmas Bird Count (v1.44)** - `feederwatch.js`: from 14 December
  to 5 January on the device's own calendar (`FW.cbcOn`), a toast once a
  season says the count is on. The first count at each feeder pole in a game
  day adds her numbers to a tally; three different poles finish the count
  for 10 sparkles once a game day. The feeder card shows how far she is and
  five facts (Audubon, "History of the Christmas Bird Count" and "About the
  Christmas Bird Count"). `Save.data.cbc`.
* **Fewer stutters on long walks (v1.44.1)** - a canvas records what it
  is told and paints it the first time its picture is needed, so a ground
  chunk prewarmed over eight frames was really painted all at once by the
  frame that scrolled it in. `World._settle(cv)` (world.js) draws one pixel
  of the chunk into a 1 x 1 canvas after each prewarm step, which makes the
  canvas paint that step then; `_blotch` now paints its layers in two goes.
  The matrix watcher passes arguments straight on and stamped props set the
  matrix through the unwatched `setTransform`. Long-walk test with painting
  forced each frame (`tests142/hitch.js` in the build notes): frames over
  50 ms about 24 to 3; script time per frame about 15% lower. Pictures and
  ground chunks identical.
* **Pine cone feeders (v1.45)** - `src/game/conefeeder.js` (`GG.ConeFeeder`).
  From December to February (`GG.Snow.season()`) about two pines in five
  have a cone under them each day (CONE, carry three). By the tree nearest
  the house the button says MAKE: a card (`#screen-cone`) walks through the
  Natural History Museum's method (warm the lard, mix in seed, push it
  between the scales, let it set, hang it). Up to three hang on hooks under
  the crown, drawn as a drawable just in front of the tree; they last 36
  game hours, then come down and the cone goes back in her pocket.
  Chickadees and nuthatches (some clinging head first) visit in the daytime
  while she is near; a junco feeds underneath. 3 sparkles a feeder (two a
  day), 2 for each new kind of visitor. Sources: NHM, RSPB Cymru (turkey
  fat), Cornell Lab (suet), Project FeederWatch (suet cage).
  `Save.data.cones`.
* **Less painting every moment (v1.45.1)** - `Polish.drawVignette` draws
  the vignette as strips round its clear middle (`cutVignette`: 10 bands,
  the clear disc taken as radius 50 of the 52 that is exactly clear, every
  strip edge on a whole screen pixel): about 74% of the screen painted
  instead of all of it, pixels within 1/255 (`tests142/vig.js`). Garden
  beds (beds.js `paintBack`/`paintFront`, `bedPic`) are two cached pictures
  per bed in the world, the plant live between them: costly calls at home
  40 to 8 for the beds.
* **Owl prowl (v1.46)** - `src/game/owlprowl.js` (`GG.OwlProwl`), card
  `#screen-owl`. In winter (`GG.Snow.season()`), evening and night, a pair
  of great horned owls sits in one of the 16 pines nearest the house (a
  different one each night, by `hash2(night)`). Within 760 px she hears
  them (`GG.Sfx.hoot(high, delay, vol)`, louder nearer), with a one-time
  hint. By the pine LISTEN: keep still 2.6 s (moving spoils it), then the
  female hoots and the male answers 2.1 s later and lower; the card has six
  facts. 5 sparkles the first time, 2 a night after. The owls (an owl def
  with `tufts` and `perched`, new options in `S.owl`) are drawn after all
  props for the rest of the night. Sources: The Nature Conservancy,
  Audubon/BirdNote, Cornell All About Birds. `Save.data.owls`.
* **A quicker house and bee hotel (v1.46.1)** - the house is a stamped
  picture (`stamped('house')`, keyed by lit or not and the roof snow, which
  `houseSnow()` moves in twentieths between 0.2 and 0.65). The bee hotel is
  one too (`GG.stampProp('beeHotel')`, keyed by `Hotel.pictureKey`), with
  the swaying grass tufts drawn live on top by `Hotel.drawTufts` through
  the new `after` option of `stamped`; the new `own` option lets such a
  store drop its own oldest picture. Costly calls at home 703 to 664 a
  frame; elsewhere pixels unchanged (`tests146/house-same.js`,
  `tests146/hotel-same.js`).
* **Sledging (v1.47)** - `src/game/sledge.js` (`GG.Sledge`), card
  `#screen-sledge`. In winter with snow at 0.45 or deeper, a red sledge lies
  at the clear spot in the Pebble Hills nearest the house (`where()`, by the
  Hills sign); one hint toast within 560 px; a tap on it walks her there.
  SLEDGE opens a top-down slalom on `#sl-stage` (600 x 760, drawn at the
  screen's sharpness): 10 pairs of flags (gap 130) and 16 snowflakes, new
  each run (`hash2(runs)`), snowbanks at the sides, then a 900 px flat
  run-out where she glides to a stop. A finger on the picture or the arrow
  keys steer (`_ptr`, `_keys`); `step(dt)` runs the physics and the run
  stops if the card is closed. 5 sparkles for the first run, 2 for the
  first run each day through every flag. Facts from Nemours KidsHealth,
  Children's Minnesota, the Government of Canada Language Portal
  (toboggan) and the USPTO (Flexible Flyer). `Save.data.sledge`;
  `tests146/sledge.js`.
* **Quicker on the way back (v1.47.1)** - `World._bioGrid` keeps each
  ground sample's `_paintBiome` answer in a byte grid (`_bioMemo`, one byte
  per 8 px sample, about 0.5 MB, reset in `build`), so a chunk painted
  again costs no biome work (48 chunks repainted 1080 to 884 ms in the
  harness) and neighbours share their border samples. Stamped plants'
  sway functions fill one shared array (`sway3`) instead of making one per
  plant per frame, and `sortedProps` fills its list in place. Ground
  pictures on the long walk (482) and world frames (16) are identical.
* **Water for winter birds (v1.48)** - `src/game/winterbath.js`
  (`GG.WinterBath`), card `#screen-bath`. In winter with snow at 0.3 or
  deeper, every bird bath is frozen until refilled that game day (ice drawn
  over the basin by `decorate`, which wraps `P.birdBath`; the plain paint is
  `P.birdBath._plain`). REFILL by the bath (reach 62) marks it filled for
  today: dark stones, a stick, the lifted ice on the snow. By day, while she
  is within 430 px, up to two birds at a time (junco, chickadee, goldfinch in
  winter colours, nuthatch) fly to the rim or the stick and sip. Sparkles:
  4 the first morning, 1 each new morning, 1 per new kind seen drinking.
  Sources: The Nature Conservancy (Cool Green Science), National Wildlife
  Federation, Cornell Lab (All About Birds). `Save.data.bath`;
  `tests146/bath.js`.
* **Fewer drawing steps (v1.48.1)** - the game canvas's remembered matrix
  (`matOf`, v1.43.1) now goes on a pile at each `save` and comes back at the
  matching `restore` instead of being forgotten; the pile is emptied at
  `stampFrame` and `reset`. Real `getTransform` calls per frame went from
  19 (home), 14 (forest) and 46 (orchard) to 1 each; `GG.matOf` is shared
  with the read-only users (plants, crops, fur, Guin, house, rocks, leaves,
  tracks). `tests146/memo-check.js` compares the remembered matrix with the
  real one at every save, restore, fill and stroke (24,209 checks, 0
  wrong). Bug legs are one path and one stroke (home 1150 to 1085 calls per
  frame). The world scene skips its full-screen `clearRect` (all 220 ground
  chunks are fully opaque: `tests146/chunk-alpha.js`). `World.propBuckets`
  uses number keys for the logs, rocks and leaves lookups (props identical:
  `tests146/props-sig.js`). World frames identical apart from bug-leg edges.
* **Measuring the snow (v1.49)** - `src/game/snowdepth.js`
  (`GG.SnowDepth`), card `#screen-snowdepth`. In winter (`Snow.season()`) a
  snow board with a red flag and a measuring stick stand at the nearest open
  spot 300-700 px from the house (clear of the cottage, beds, every yard
  slot, water and anything but flowers and tufts; 180,-360 from the house in
  the real world). Flowers and tufts just in front of it are taken out of
  `W.props` in winter so the board shows. With snow at 0.1 or deeper,
  MEASURE opens three spots, each `level x 12` inches give or take 18%, to
  the half inch; she taps the stick (snapped to half inches, buttons nudge
  by half an inch), wrong once gives the eye-level tip, twice a range,
  three times the answer. The card shows the sum and the share by three,
  rounded to the nearest half inch, and the notebook keeps ten days.
  Sparkles: 4 the first time, 1 each new day, 1 for all three right first
  time (once a day). Sources: CoCoRaHS "Measuring Snow", NSIDC, NCAR & UCAR
  News, Colorado State University, NWS Pendleton. `Save.data.snowdepth`;
  `tests146/depth.js`.
* **A quicker start (v1.49.1)** - while the title shows (and keeps up: the
  last title frame under 34 ms), `warmStart` in `main.js` paints the ground
  chunks for the camera she will start with, one `_chunkStep` a frame,
  nearest the middle first and then the ring round it (`World.warmAhead`,
  never past the chunk cap), then the snow pictures (`Snow.warm`). In the
  harness with a 3 s title, Play-to-garden went from 455 to 270 ms and the
  ground painted in the first second from 512 to 284 ms; with 5 s nothing
  is painted after Play. World frames identical (16 of 16, 0 px).
* **Life under the snow (v1.50)** - `src/game/undersnow.js`
  (`GG.UnderSnow`), card `#screen-undersnow`. In winter with snow at 0.5 or
  deeper (six inches at the snow station), four holes show where the snow
  lies first (`Snow.fieldAt` under 0.36, cover 0.45 or more there), on open
  garden or meadow ground 260-900 px from the house, 220 px apart, clear of
  the cottage, the yard slots and the snow station. They are drawn on the
  snow with tiny tracks (`drawGround`, after the flat props). PEEK opens a
  cut-away: snow in layers, the air shaft, tunnels, the gap above the frozen
  ground, two thermometers, and five things placed by the day and the hole
  (vole, mouse, shrew, grass nest, store of seeds) plus the shaft; each tap
  that finds one says something true. Sparkles: 4 the first time all six
  are found, then 1 each new day. Sources: MSU Extension (Crick 2014),
  Northern Woodlands (Mackay 2014), Illinois DNR. `Save.data.undersnow`;
  `tests146/under.js`.
* **A lighter world build (v1.50.1)** - `buildWater`'s chamfer passes keep
  their own counters (they were closure variables) and step the index along
  the row: 51 to 37 ms steady, the same distances (`tests146/water-same2.js`).
  `_settleMarsh` files the solids under number keys. The string-keyed solid
  grid (`World.grid`, kept only for friends.js) is gone: `World.solidCell(gx,
  gy)` returns the same lists from `gridN`, with bounds checks so no square
  wraps into the next row (`tests146/trees-same.js`: 11,703 squirrel tree
  searches give the same answers). World build in the harness 507-521 to
  468-480 ms; world frames identical.
* **The winter moth (v1.51)** - `winter_moth` in `src/data/bugs.js` has
  `months: [10, 11, 0]` and a `season` line. `Critters.inSeason` (with
  `Critters.monthForce` for tests) keeps it out of `eligible()` and out of the
  moth sheet's visitor pick outside November to January; the book page adds a
  Season row and the sheet card says "winter nights only". Sources: UMass
  Extension winter moth fact sheet, Natural Resources Canada. `tests151/wmoth.js`.
* **Quicker place look-ups (v1.51.1)** - `biomeAt` asks the plain place
  first and returns the water-led ones before working out the wobble;
  `biomeRaw` only works out its shore wobble within reach of the sea, the
  pools or the river (it is under 10 either way). `_buildSoftBox` (end of
  `buildWater`) marks each 32 px square whose squares four either way lie in
  one map place with no pond or marsh water (only the pond's and marsh
  pools' boxes are scanned); there the wobbled look-up can only give that
  place or one biomeAt throws away, so it is skipped. 710,718 points give
  the same answers (`tests1511/biome-same.js`, `tests1511/softbox.js`);
  biomeAt about half the time; Play-to-garden in the harness 513-523 to
  426-437 ms; world props and frames identical.
* **Winter twigs (v1.52)** - `src/game/twigs.js` (`GG.Twigs`, data
  `GG.TWIGS`, pictures `GG.TwigArt`), card `#screen-twigs`. In winter
  (`Snow.season()`), at a leaf spot under one of the eight trees that drop
  their leaves, once the leaf is worked out today a twig lies beside it
  (`Twigs.takes`/`lies`); the leaf spot's button, prompt, tap and drawing
  hand over to it, so the button chain in main.js is unchanged. Kit: pairs
  (opposite or alternate), hand lens (a bud), the tip, the twig. 2 sparkles
  the first time each tree's twig is worked out; the Tree Book leaf page
  shows the twig once found. `Save.data.twigs`. Sources: Virginia Tech
  Dendrology, Natural Resources Canada, Oregon State Trees of the PNW, NDSU,
  Virginia Cooperative Extension, Univ. of Kentucky, Ohio State, Nebraska
  Extension. `tests152/twigs.js`.
* **Quicker hiding places (v1.52.1)** - the `fits` tests in
  `buildTrackMud`, `buildRockSpots` and `buildLeafSpots` run cheapest first
  (the special places, then the gap to the others, then water, then solids,
  then props); a spot must still pass every one, so the answers are the
  same. The props loop reads only the buckets a test can reach
  (`propBuckets(...).box`, sized from the biggest solid prop and track
  patch) without copying them. The rock and leaf searches stop once every
  place has all the spots it can take. World hash identical
  (`tests146/props-sig.js`), frames identical; harness cold build of rock
  spots about 37 to 26 ms, track patches about 56 to 50 ms.
* **The shadow stick (v1.53)** - `src/game/shadowstick.js` (`GG.Shadow`),
  card `#screen-shadow`. A 1 m stick and a 3 m tape running north stand on
  open garden or meadow ground near the house (away from the snow board, the
  snow holes and other spots she can use). `Sun.noon()` (sun.js) finds solar
  noon for the real date and the Sun's height then; the shadow is
  1 / tan(height) m (2.70 m at the December solstice, 0.42 m at the June one,
  in eastern Washington). She slides a pin to the tip (to 10 cm) and picks the
  direction (north). `Save.data.shadow` keeps up to 40 days; 3 sparkles the
  first time, 1 on each new real day. Sources: NOAA solar calculator
  glossary, Windows to the Universe, Sky & Telescope (King 2016), APS News
  (Eratosthenes). `tests153/shadow.js`.
* **Quicker water (v1.53.1)** - `_fillMask` (world.js) works out, for each
  row of the water mask, the stretches any tidepool, stream piece, the pond
  or a marsh pool can reach (a cell wider each side, merged), and sets every
  cell outside them straight to sea or land, as the full checks would. The
  four distance maps (`dShore`, `dSea`, `dRiver`, `dPool`) use steps of 1
  across and 2 diagonally, which is the same as counting cells across plus
  cells down, so `chamfer` now does it as a sweep each way along the rows,
  then down and back up a row at a time. Mask and all four maps identical to
  1.53.0 (`tests1531/water-same.js`), biomes identical, world hash and frames
  identical. Plain node: `buildWater` about 30 to 17 ms (`_fillMask` 10.5 to
  4.3, the four maps 19 to 12).
* **Winter nests (v1.54)** - `src/game/nests.js` (`GG.Nests`, `GG.NESTS`,
  `GG.NEST_KIT`, `GG.NEST_RULES`), card `#screen-nests` (`ns-` ids, the
  winter twigs card's pattern). In winter (`Snow.season()`), eight old nests
  sit on trees already on the island, picked again at every start: a robin's
  in a garden or meadow tree, a mourning dove's in an orchard tree, a
  black-billed magpie's in a meadow or savanna tree, a Bullock's oriole's on
  a willow, a red-tailed hawk's on a pine, a fox squirrel's drey in a forest
  tree, a bald-faced hornet nest in a bush and a barn swallow's under the
  coop roof. Each spot is in front of its tree, clear of water, the other
  spots and anything else she can use there, and 520 px from the others;
  the nest is drawn on its tree just after it (see-through with it). LOOK UP
  opens the card: clues Where? (the whole tree), Shape, Binoculars (what it
  is made of) and How big?, then pick from three. 2 sparkles the first time
  each. `Save.data.nests` { seen, hinted }. Sources: All About Birds,
  Audubon, Indiana DNR, University of Minnesota, Oklahoma State, Penn State
  and Iowa State Extension, US Fish and Wildlife Service, Missouri
  Department of Conservation. `tests154/nests.js`.
* **Quicker set-up (v1.54.1)** - `buildBirdTown` looks only at props in a
  box round the new Bird Town things (44 px wider each side) before the
  checks it made before; `_clearSigns` works out each tree's reach once, not
  once per sign; `GG.Shadow.where()` sorts the props near the house into
  80 px squares and reads only the squares a spot's tests can reach, and
  makes the place test before the tape's. World hash, frames, the stick's
  spot and the nests identical. Harness: Bird Town 15 to 1.7 ms, signs 7.5
  to 2 ms, the whole island build 237 to 215 ms, the stick's spot 21 to
  13 ms.
* **The Moon diary (v1.55)** - `src/ui/moondiary.js` (`GG.MoonDiary`,
  `GG.MOON_FACTS`), a **Moon diary** button in the night sky's top bar
  (`#sky-moon`) and an overlay inside `#screen-sky` (`#moon-wrap`, `moon-`
  ids). The Moon's angle from the Sun at 9 pm Pacific on the real date comes
  from sky.js's own `moonPos` (`GG.Sky._astro`); she picks which of the 8
  phases it is (3 tries, a tip on the side lit or the amount lit), and it
  goes in `Save.data.moon` { days, log (40 max) of { k, e, n }, lastKey,
  paidKey }; 3 sparkles the first time, 1 per new real day. The page gives
  the days to the next full and new Moon and the last 10 diary Moons.
  Drawn as seen from the northern half of the world (waxing lit on the
  right). Sources: NASA Space Place and NASA Science (Moon Phases, Top Moon
  Questions). `tests155/moon.js` (also checks 23 and 8 December 2026).
* **Quicker water, again (v1.55.1)** - `buildWater` notes which kinds of
  water each mask row holds (one bit per kind); `chamfer` fills a row with
  none of its kinds straight to 9999, and its column sweeps start at the
  first and last rows that have one, since nothing outside them can change.
  `_fillMask` works out the stream wobble once per cell, not once per
  stream stretch. Mask, the four distance maps, biomes, world hash and
  frames identical. Plain node: buildWater 16 to 11.7 ms.
* **The seed tower (v1.56)** - `src/game/seedtower.js` (`GG.SeedTower`,
  `GG.SEED_FLY`, `GG.SEED_WINDS`, `GG.SEED_FACTS`). A 10 m wooden lookout
  tower with a windsock, placed like the shadow stick (an open meadow or
  garden spot 380 to 1100 px from the house, 360 from the stick, with no
  tall solid prop in front to hide it); not a world prop, so the world hash
  is unchanged. DROP opens `#screen-seeds` (`sdr-` ids): pick one of 7 seeds
  and a light, gentle or moderate breeze (3, 5, 7 m/s, the Met Office's mean
  speeds) and drop it from 10 m. A wind seed lands height x wind speed /
  falling speed away (Greene's x = uh/f): dandelion 0.39, birch 0.6, maple
  1.0, redwood 1.3, basswood 1.7 m/s. The acorn and the burdock burr drop
  almost straight down, then a jay or a dog carries them off. The view zooms
  out to keep every flag in sight; the flight is shown up to 8x faster.
  Once all five wind seeds are in, the question: which went furthest? (the
  slowest fallers). `Save.data.seeds` { tried, res, q, hinted }; 1 sparkle
  per new seed, 2 for the answer. Sources: Physics Today (Cummins et al.,
  Nature 2018), David F. Greene's seed dispersal chapter, Ortega-Jimenez et
  al. (J. R. Soc. Interface 2019), Caltech, UNH Extension, NPS, US Forest
  Service Silvics, Illinois and Penn State Extension, National Inventors
  Hall of Fame and Lemelson-MIT, Met Office and National Weather Service.
  `tests156/seeds.js`.
* **Smoother water (v1.56.1)** - `_paintWater` softens each water cell's
  depth over the 25 cells round it by reading them straight from `dShore`
  when the cell is two or more from the map's edge (the sums are whole
  numbers, so the result is exact), and keeps the old lookups at the edge;
  the eight-neighbour offsets and the water colours (`WATER_RGB`) are made
  once, not for every cell. `GG.Nests.all()` works out each tree's place
  once for all eight nests. Every chunk's pixels, the nests and the spots
  identical. Harness: water painting for the whole map 359 to 139 ms, all
  ground chunks 3,270 to 3,020 ms.
* **Tree rings (v1.57)** - `src/game/treerings.js` (`GG.Rings`,
  `GG.RING_FACTS`). The forest's stump props (78 on the island) get COUNT:
  `#screen-rings` (`tr-` ids) draws the stump's top and, below it, a strip
  from the pith to the bark, made big. Each stump's rings come from its
  position (`pattern`: 9 to 16 rings, the first three wider, 2 or 3 thin
  hard years never side by side). A tap on the strip numbers the nearest
  dark line (again to take it off); after three wrong goes they are shown.
  Then she taps a thin ring for a hard year. `Save.data.rings` { done,
  count, oldest, payKey, paid, hinted }; 2 sparkles for the first stump,
  then 1 each, for up to 3 stumps a real day. Sources: NOAA Ocean Service
  "Tree Detective", NPS Great Basin "The Prometheus Story".
  `tests157/rings.js`.
* **Quicker ground (v1.57.1)** - `GG.noiseCache(seed)` (util.js) gives
  exactly `GG.noise2`'s value but keeps the four corner hashes of the last
  square, so samples close together reuse them. The ground's colour samples
  (three noise layers) and the patches' sample wobble and layers in
  `_blotch` use it. Every chunk's pixels identical. Plain node: the ground
  samples' noise for 220 chunks 54 to 29 ms; the patches' noise 155 to
  134 ms.
* **Winter plans (v1.58)** - `src/game/winterplans.js` (`GG.WinterPlans`,
  `GG.WINTER_PLANS`, `GG.WINTER_SORT`, `GG.WINTER_PLAN_FACTS`). A little
  roofed board in an open spot near the house (`where`, clear of the snow
  board, the shadow stick, the seed tower and the holes in the snow) gets
  SORT: `#screen-winter` (`wp-` ids) shows one of the day's six friends
  (two per plan, the ones not on her board first, then a mix by date) and
  she answers Flies south, Hibernates or Stays out all winter; each answer
  gets the true story. `Save.data.winter` { got, k, set, i, res, all,
  hinted }; 1 sparkle for each animal right first time, 3 for all 13.
  Sources: NPS "Hibernate or Migrate", "Moose: Did you know", "Species
  Spotlight: Red Fox" and Yellowstone "River Otter"; Bat Conservation
  International; Cornell Lab All About Birds; Audubon; WDFW.
  `tests158/winter.js`.
* **Quicker start (v1.58.1)** - `util.js` gains `GG.houseRing` (every
  spot 20 px apart from 300 to 1100 px round the house, sorted once;
  `GG.ringSpan` finds each finder's own run of it), `GG.houseBins` (the
  props within 1400 px of the house in 80 px buckets, made again when
  `W.props` changes) and `GG.houseSolid` (non-flower props counted on a
  10 px grid with running totals; `inside` can only count too few). The
  snow board, shadow stick, seed tower and winter board use all three and
  ask `inside` first; each keeps its own range test on every prop. Every
  spot and hole identical on four days. Harness: the five finders 61 to
  18 ms.
* **The trail camera (v1.59)** - `src/game/trailcam.js` (`GG.TrailCam`,
  `GG.CAM_VISITORS`, `GG.CAM_FACTS`). A camera on a post near the house
  (found with the shared `houseRing`/`houseBins`/`houseSolid`, clear of the
  other near-house things) gets CHECK: `#screen-cam` (`tc-` ids) shows
  yesterday's four pictures in time order, one night animal always, nobody
  (plants in the sun or wind) on about half the days, the ones not in her
  log first. Times come from yesterday's real sunrise and sunset; pictures
  in the dark are drawn black and white with an infrared look (a
  `saturation` fill, a light in the middle, grain) and stamped with date
  and time. She picks who set it off from four buttons and is told when
  that animal is out. `Save.data.cam` { got, k, set, i, res, y, rs, all,
  hinted }; 1 sparkle per visitor right first time, 3 for all nine.
  Sources: UF/IFAS Extension "Camera Traps"; Texas Parks and Wildlife and
  The Nature Conservancy on eyeshine; Montana FWP; Cornell Lab; NPS; WDFW;
  Animal Diversity Web. `tests159/cam.js`.
* **Quicker nests (v1.59.1)** - `GG.Nests.all` picks out the props that
  could hold any nest once, in prop order, and each kind of nest looks
  through only those, not all 14,649. The holes in the snow use the shared
  `GG.houseBins` buckets (keeping their own test: solid, within 1000 px,
  under 34 px away) instead of making buckets of their own. Every nest,
  hole and near-house spot identical, with and without habitats in the
  yard. Harness: nests 4.6 to 2.2 ms, holes 6.8 to 4.8 ms.
* **Owl pellets (v1.60)** - `src/game/pellets.js` (`GG.Pellets`). In snow
  season, by day, two pellets lie on a bed of needles under the pine the
  owls called from the night before (`GG.OwlProwl._cand`, same pick as the
  owl prowl), at the first of ten places around its trunk with room to stand
  in front and no low plant just in front to hide them. The card
  (`#screen-pellet`, `op-` ids) shows one pellet a day, made big on a tray:
  1 to 3 animals (mouse or vole, shrew, small bird), their bones under about
  55 clumps of fur. She taps the fur away, counts the skulls, then names each
  skull from its teeth and shape. `Save.data.pellets` { n, k, kinds, hinted };
  2 sparkles for the first, then 1 a day. Safety note on the card. Sources:
  Audubon; Missouri Department of Conservation; International Owl Center;
  Barn Owl Trust; Cornell Lab. `tests160/pellets.js`.
* **Hints wait their turn (v1.60.1)** - when a newer version opens, the
  What's new card comes up 700 ms after Play, and a hint toast fired in that
  moment (the moth sheet's at night, say) used to sit over the card's
  "Let's go!" button. `GG.UI.holdToasts()` is now called with that timer:
  the first toast in the meantime is kept, `toastBusy()` reads busy so other
  hints wait, and closing the card (`UI.close('screen-news')`) shows it.
  `tests1601/news-hold.js`.
* **The lichen stone (v1.61)** - `src/game/lichens.js` (`GG.Lichens`). A
  hand lens lies at the foot of the erratic nearest the house with room to
  stand in front (up on the tundra; worked out once per built world). The
  card (`#screen-lichen`, `lc-` ids) shows one patch a day of six lichens on
  the stone and the ground below, drawn as crusty, leafy or shrubby, and she
  sorts each one (one retry, then shown). Three days in four the patch has 3
  or more leafy and shrubby ones and reads as very clean air; otherwise the
  card says crusty lichens cope with poorer air but that this alone does not
  prove the air is dirty. `Save.data.lichens` { n, k, forms, clean, hinted };
  2 sparkles for the first patch, then 1 a day. Sources: NPS lesson plan
  "Lichens"; Air Pollution Information System (UK); USDA Forest Service;
  NIEHS Kids' Pages; NPS Rocky Mountain; Utah State University Herbarium.
  `tests161/lichens.js`.
* **Smoother first moments (v1.61.1)** - `World.warmSprites`: alongside
  the title's ground warming (`warmStart` in main.js), the stamped props in
  the first view (`sortedProps` plus `_flatVisible`, the same culling as a
  frame) are drawn onto a 2 px scratch canvas at the game canvas's own scale,
  at most two new pictures and 4 ms a title frame (`GG.stampRoom`,
  `GG.isStamped` in propart.js). Their pictures and memos are then ready, so
  the first garden frames stamp instead of painting by hand. Harness, 4 s of
  title: first six frames 235 to 166 ms; title frames unchanged; frames from
  the second second on identical to before.
* **Pine, spruce or fir? (v1.62)** - `src/game/evergreens.js`
  (`GG.Evergreens`). The nearest `pine`, `blackSpruce` and `subalpineFir` to
  the house with room in front each get a tag (a drawable just in front of
  the tree; a tick once named). The card (`#screen-evergreen`, `ev-` ids)
  draws a twig of that kind (pine bundles with sheaths and a hanging cone;
  spruce single square needles on pegs, hanging cone; fir flat needles with
  round bases, upright cone) and walks her through a two-step key: bundles?
  then tap to roll a needle (an inset shows it roll or flop), then spruce or
  fir. One retry at each step. `Save.data.evergreens` { found, all, hinted };
  3 sparkles a tree, 3 more for all three. The trail list says where the
  others are (direction from the house and place name). Sources: Ohio State
  University Extension, "Is it a Pine, Spruce, or Fir?"; Audubon magazine.
  `tests162/evergreens.js`.
* **Quicker loading (v1.62.1)** - `_settleMarsh` used to scan every 8 px
  step out to 900 px each way for each marsh prop, keeping the nearest spot
  that fits. It now walks the same steps nearest first (a counting sort by
  distance, ties in the old row-by-row order, made once and kept on the
  World), so the first spot that fits is the one the old search kept. The
  track patches and the rock spots no longer look at a place's edges when
  that place already has all its patches or spots. World hash unchanged.
  Harness, first build (best of 6): 306 to 290 ms; `_settleMarsh` 24 to 7 ms.
* **Cloud spotting (v1.63)** - `src/game/clouds.js` (`GG.Clouds`). A
  picnic blanket on the first open bit of garden or meadow 360-1100 px from
  the house (in the shared ring order) that is clear of the other stations,
  the yard and any track or rock spot, with only grass, flowers or clover
  under it (those few props are left out of the draw list while it is on
  screen) and nothing tall just in front of it. In the daytime the card
  (`#screen-cloud`, `cl-` ids) draws the sky looking up past the treetops
  with one of nine clouds, drifting: three high (cirrus, cirrocumulus,
  cirrostratus with a halo), three middle (altocumulus, altostratus with a
  frosted-glass Sun, nimbostratus with rain or snow) and three low
  (cumulus, stratocumulus, stratus). She picks the height, then which of
  three (each with a small picture); one retry each. The sky changes three
  times a game day; rain or snow in the garden makes it nimbostratus; no
  cumulus before 8 or after 5. `Save.data.clouds` { k, n, found, all,
  hinted }; 3 sparkles a new kind, 1 for a known one on a new sky, 5 for
  all nine. Sources: NOAA JetStream "Ten Basic Clouds"; NOAA SciJinks
  "Types of Clouds"; Met Office "Cloud names and classifications"; WMO
  International Cloud Atlas, etymology. `tests163/clouds.js`.
* **A lighter sky (v1.63.1)** - the cloud card's sky is painted at most
  about 30 times a second (it was every screen refresh); the treetops along
  its bottom are painted once into a strip at the screen's exact scale and
  laid down whole each time; stratus and nimbostratus, whose sheets are
  solid, no longer paint the blue under them first. Harness, one sky at
  2x: 5.2 to 3.7 ms, so with half the frames about a third of the work.
  The blanket's squares and stripes are worked out once, not every frame,
  and the sky's key is only rebuilt when it could change. The blanket
  finder makes its cheap tests first and turns down a spot with something
  solid plainly on the blanket at once (`houseSolid`); warm run 6.9 to 2.0
  ms, same spot. Pixels: the skies differ by at most a few levels on a few
  hundred anti-aliased edge pixels of the treetops.
* **The gall detective (v1.64)** - `src/game/galls.js` (`GG.Galls`). From
  October to March (`season()`, `force` for tests) a drawn clump of dry
  goldenrod stalks with galls stands on the first open meadow spot
  360-1100 px from the house in the shared ring order, clear of the other
  stations and the blanket, with nothing but grass and flowers at its foot
  and nothing tall just in front or behind. The card (`#screen-gall`,
  `gl-` ids) shows five galls a real day, made big: sealed (a fly's has the
  pinhead dark spot of its exit tunnel), a crisp chiselled woodpecker hole,
  or an untidy chickadee tear. She says what happened from the outside
  (one retry), then cuts it open: the fly larva at home with its tunnel,
  an empty room, or a wasp or beetle larva. Birds' galls are drawn bigger
  and wasps' smaller. `Save.data.galls` { k, n, fates, hinted }; 2
  sparkles the first day, then 1 a day. Sources: UW-Madison Extension,
  Wisconsin Horticulture, "Goldenrod gall fly"; Northern Woodlands, "The
  Outside Story: Goldenrod galls". `tests164/galls.js`.
* **Quicker first steps (v1.64.1)** - `World.warmSprites` now also takes
  the plants to pick (`vegPatch`, `wildBerry`, `pickFlower`, which keep a
  picture each in plantart.js: `GG.isSprited`, `GG.spriteRoom`) in the
  first view, while their store has room, under the same few-milliseconds
  budget per title frame. Harness: the first garden frame 135 to 113 ms;
  the first and a later garden frame pixel-identical; title frames median
  6.2 to 6.4 ms, max unchanged.
* **The feather finder (v1.65)** - `src/game/feathers.js` (`GG.Feathers`,
  `GG.FEATHER_FACTS`, `GG.FEATHER_LOOK`, `GG.paintFeather`). Each game day
  one feather (`today()`, picked once a day and kept in the save; on most
  days one not yet in the book) lies on the grass of Bird Town by the bird
  bath, at the first spot on rings round the bath that is in Bird Town,
  dry, 72 px from the bath, boxes, poles and sign, with nothing growing
  over it (seed-7 world: 91,0 from the bath). Its spot and hint are only
  worked out once she is near Bird Town. Card `#screen-feather` (`fe-`
  ids): the feather big on the grass; she picks its kind from its shape
  (wing, tail, body, down; one retry), then whose from three field notes
  (one retry; down has no second step), draws it in the feather book and
  leaves it (the law note). Ten feathers: flicker, Steller's jay, mallard
  and great horned owl wing; red-tailed hawk, magpie and junco tail; robin
  and flicker body; down. `Save.data.feathers` { day, kind, done, n, found,
  all, hinted }; 3 sparkles a new feather, 1 a known one, 5 for all ten.
  Sources in the file (USFWS Feather Atlas; Cornell Lab; NPS; Audubon).
  `tests165/feathers.js` (outside the repo).
* **A quicker first moment (v1.65.1)** - from the title's third frame,
  once the plants above have put the props in order, `warmStart` makes one
  cached list a frame (`WARM_CACHES` in main.js: `GG.Sun.today`,
  `GG.Sun.noon`, `GG.houseBins`, `GG.houseSolid`); each depends only on the
  date or the props and remakes itself if they change (`tests165/binsame.js`
  checks the first frame gets exactly a fresh build, with and without
  habitats). `GG.Feathers.near`/`at` look only near Bird Town, so its spot
  is not worked out on the first frame; and the ground prewarm waits on a
  frame that has already had 30 ms of work. Harness: first garden frame
  about 124 to 112 ms after a 4 s title (207 to 197 after 1 s); frames
  pixel-identical.
* **Ice suncatchers (v1.66)** - `src/game/iceart.js` (`GG.IceArt`,
  `GG.ICE_FACTS`, `GG.ICE_LOOK`, `GG.drawIceArt`). In the snow months
  (`Snow.season()`; `force` for tests) a drawn table with a tin, under a
  wooden hanging frame, on the first open meadow or garden spot 360-1100 px
  from the house in the shared ring order, clear of the other stations, the
  door, the yard, the snow holes, track/rock spots, water and the pond
  (the ice pond has its own button), with only grass and flowers under it
  (hidden). Seed-7 world: -1040,-140. Worked out only after 45 garden
  frames (`_ticks`), so the first frame is not touched. Card `#screen-ice`
  (`ic-` ids): lay up to six of eight bits in the tin (tray), put it out;
  it freezes after 360 game minutes (3 real minutes); pop it out (a short
  slide, `tick()`), hang it on the frame (three at once, the oldest makes
  way). `Save.data.ice` { mould: { items, seed, t }, hung, n, hinted };
  2 sparkles the first, 1 each after. The main.js variable is `artAt`
  (`iceAt` is the ice pond's). Sources in the file (RHS; U-M Matthaei
  Botanical Gardens; National Geographic Kids; USGS; Scientific American).
  `tests166/ice.js` (outside the repo).
* **A tidier What's new (v1.66.1)** - `showNews` in main.js: with more than
  `NEWS_FULL + 1` (4) entries missed, the newest `NEWS_FULL` (3) are shown in
  full, then `.newsmore` with one `.newsbrief` line per feature (patch 0) and
  a count of the speed-ups and fixes, and a `#news-more` "Show everything"
  button that replaces the box with the rest in full. Also `World._removeProps`
  rebuilds the solids only when a removed prop was solid (else
  `_solidStale`, settled once after the leaf spots); the solids' order and
  grid are identical. `tests1661/news-short.js` (outside the repo).
* **Two ice cards (v1.66.2)** - the ice suncatcher panel is `#screen-iceart`;
  in v1.66.0 it had reused `#screen-ice`, the pond's Under the Ice panel, so
  PEEK opened the wrong card. `tests1662/ice-panels.js` (outside the repo)
  also checks no id is used twice on the page.
* **The squirrel's stash (v1.67)** - `src/game/stash.js` (`GG.Stash`,
  `GG.STASH_FACTS`). All year, an old stump with the fox squirrel
  (`GG.ANIMAL_BY_ID.fox_squirrel`, drawn by `GG.AnimalArt`) on the first
  meadow or garden spot 360-1100 px from the house in the shared ring order
  that has a tree or apple tree 90-220 px away, clear of the other stations
  (the ice art table included), Bird Town, the door, the yard, the snow
  holes, track/rock spots, water and the pond, with only grass and flowers
  under it (hidden). Seed-7 world: 580,-100. Worked out only after 45
  garden frames. Stump and squirrel are one cached picture (`sprite()`,
  day and night). Not out at night (`isDark`). Card `#screen-stash` (`sq-`
  ids): twelve places in a 4 by 3 grid with jitter, four landmarks in the
  gaps, the squirrel takes each nut from a pile, buries it and pats it down
  (`round()` builds the trips, `pose(R, t)` says where it is); leaves blow
  over (`COVER`); she has nuts + 2 digs (`dig(x, y)` takes the nearest
  place within 60). 3 nuts, one more for every two rounds with all found, up
  to 6; from 4 nuts, every other round another squirrel watches from a
  stump, and the squirrel digs with its back to it and makes one pretend
  hole (never the last). `Save.data.stash` { n, wins, best, day, hinted };
  2 sparkles all found, 1 some, once a game day. Sources in the file
  (Scientific American; Jacobs & Liman 1991; UC Berkeley 2017; National
  Wildlife Federation 2008; Leaver et al. 2007; NPS; Penn State Extension).
  `tests167/stash.js` (outside the repo).
* **Smoother first seconds (v1.67.1)** - `GG.ringBiome(W, k)` (util.js)
  keeps `W.biomeAt` for each spot of `GG.houseRing()`, keyed on the water
  mask (a new world, a new list); the nine ring finders (clouds, galls,
  iceart, seedtower, shadowstick, snowdepth, stash, trailcam, winterplans)
  ask it instead. `GG.warmRingBiome(W, ms)` fills it on the title as the
  last `WARM_CACHES` step (a step that returns true is called again next
  frame). The stash is worked out at 75 garden frames (`WAIT`), the ice
  art table at 45. The ground prewarm skips a frame whose work so far is
  over twice the running average (`_workAvg`, at least 12 ms) or 30 ms.
  `tests1671/ring.js` (outside the repo): every kept place equals biomeAt,
  all kept before Play after 60 title frames, and every station's spot is
  the same as 1.67.0 with and without habitats and after 3, 8 or 60 title
  frames.
* **The compost heap (v1.68)** - `src/game/compost.js` (`GG.Compost`,
  `GG.COMPOST_FACTS`, `GG.drawCompostItem`). All year, a slatted bin with a
  caddy, a fork and a sack of leaves, on the first garden, meadow or orchard
  spot 360-1000 px from the house in the ring (using `GG.ringBiome`), clear
  of the other stations (the ice art table and the stash included), Bird
  Town, the door, the yard, the snow holes, track/rock spots, water and the
  pond, with only grass and flowers under it. Seed-7 world: 560,-420 (the
  orchard), with and without habitats. Worked out at 105 garden frames
  (`WAIT`), after the ice art table (45) and the stash (75). Card
  `#screen-compost` (`cp-` ids): a daily caddy of six (`caddyFor(day)`:
  three greens, a brown, a not-for-compost and one green or no, no repeats,
  shuffled) to sort with Into the heap / Not for compost (a compostable
  thing said no to goes in anyway, with why; a no-go said yes to does not,
  with why); then Add dry leaves (2 browns), Water it (damp for a game
  day), Turn it (air for 12 game hours). Mix good at 2-3 browns per green.
  Working (6+ units, good mix, damp, turned) warms it towards 58 C over
  about 3 game hours; it rots a game day's worth while hot (`advance()`, in
  steps of an hour, at most three days at once); ready at 100% with 10+
  units. `Save.data.compost` { g, b, warm, done, t, wet, turned, cday,
  caddy, right, wrong, paidSort, n, hinted }; 1 sparkle for a day's caddy
  all right, 4 for the first compost, 3 after. Sources in the file (US EPA;
  RHS; Cornell Waste Management Institute; Clemson HGIC; Penn State
  Extension). `tests168/compost.js` (outside the repo).
* **Quicker into the garden (v1.68.1)** - `GG.ringBioKnown(W)` (util.js)
  hands a finder the places `GG.ringBiome` has kept so far (or null). Each
  of the ten ring finders (clouds, compost, galls, iceart, seedtower,
  shadowstick, snowdepth, stash, trailcam, winterplans) turns a spot down
  straight after the cottage test when its place is already kept and is not
  one it wants; a spot whose place is not kept yet goes on to every test as
  before. Clouds, compost, galls, iceart and stash also make their
  `houseSolid` test before the loops over the other stations and the yard
  slots. Every test is still made and none has side effects, so every spot
  is the same (checked against 1.68.0 in four seasons, with 3, 9, 12 and 60
  title frames, and with and without habitats). Harness:
  first garden frame about 108 to 94 ms, the ice art frame 25 to 19 ms, and
  a frame after the props list changes 73 to 42 ms.
* **The beak buffet (v1.69)** - `src/game/beaks.js` (`GG.Beaks`,
  `GG.BEAK_FACTS`, `GG.BEAK_TOOLS`, `GG.BEAK_FOODS`, `GG.BEAK_BIRDS`,
  `GG.drawBeakHead`, `GG.drawBeakTool`). All year, a picnic table with six
  dishes and a jar of tools, on the first garden, meadow or orchard spot
  360-1100 px from the house in the ring, clear of the other stations (the
  ice art table, the stash and the compost bin included), Bird Town, the
  door, the yard, the snow holes, track/rock spots, water and the pond.
  Seed-7 world: 820,120 (the orchard), with and without habitats. Worked
  out at 135 garden frames (`WAIT`). Card `#screen-beaks` (`bk-` ids):
  `runFor(day)` puts seeds, nectar, pond water, bark bugs and a fish in a
  daily order with the pine cone last, and offers three birds per dish
  (the right one and two others). Each try of a tool animates for 1.3 s
  and records the count from the dish's `tries` table (a game, not a
  fact); once the dish's best tool has been tried (for the cone, any three
  tools), the birds appear; a wrong bird says what its beak is for.
  Birds: Evening Grosbeak, hummingbird, Northern Shoveler, Brown Creeper,
  Great Blue Heron, Red Crossbill. `Save.data.beaks` { got, rounds, day,
  hinted }; 1 sparkle per new bird, 2 for the first whole buffet, then 1
  for a whole buffet once a game day. Sources in the file (Cornell Lab All
  About Birds; Ducks Unlimited; Rico-Guevara & Rubega 2011, PNAS;
  University of Washington News 2024; American Bird Conservancy;
  Washington State Legislature). `tests169/beaks.js` (outside the repo).
* **A quicker start in winter (v1.69.1)** - `IcePond.grid` looks for the
  bank ring by ring (nearest first, stopping once no further ring can be
  nearer), and skips the search for a pond cell with no bank within R
  cells (running totals of non-pond cells); `Snow.makeDrifts` buckets only
  the props that can keep a drift away, by number in a Map, not by string;
  `World.plantPickables` makes its house-box and `blocked` tests before
  `biomeAt` (each attempt still takes the same three random numbers). The
  grid, the drifts and the props hash are identical. Harness: grid 19 to
  10 ms, drifts 20 to 10 ms (first build), pickables 23 to 19 ms.
* **Bark rubbings (v1.70.0)** - `src/game/bark.js`, `GG.Bark`. A crate with
  a clipboard and a tin of crayons, found like the other stations: an open
  patch of garden, meadow or orchard 360-1100 px from the house in the
  ring, with a tree 90-220 px away, clear of the other stations (the beak
  buffet included). Seed-7 world: -700,-500 (the meadow, by a willow),
  with and without habitats. Worked out at 165 garden frames (`WAIT`).
  Card `#screen-bark` (`bx-` ids): `runFor(day)` gives three trees a
  day (each run of eight days covers all eight) and three names for each.
  `paintBark` draws each bark as a crayon would pick it up (colour on the
  ridges, white in the furrows); a rub paints a soft mask and the bark is
  drawn through it, and a 22x20 grid counts what has been rubbed (60%
  opens the names). Drawing waits for the next frame, so a fast drag costs
  one draw a frame. Trees: Western redcedar, Douglas-fir, red alder, sweet
  cherry, ponderosa pine, Garry oak, black cottonwood, bigleaf maple.
  `Save.data.bark` { got, days, day, hinted }; 1 sparkle per new tree, 2
  for all eight, 1 for the day's three once a game day. Sources in the
  file (Natural Resources Canada; Virginia Tech Dendrology; City of
  Portland; US National Park Service; PBS KIDS for Parents; BBC Discover
  Wildlife; New York Botanical Garden). `tests170/bark.js` (outside the
  repo).
* **The garden loads a little faster (v1.70.1)** - in the world build:
  `buildTrackMud`, `buildRockSpots` and `buildLeafSpots` test the props
  on and in front of a spot before their `blocked` calls (a spot must
  still pass every test, so the answers are the same), and the leaf spots
  walk `propsNear.lists` instead of copying the props into a new list;
  `propBuckets` keeps the squares over the world in a plain array (a Map
  only for any square beyond it); `_fillMask` keeps one row of plain
  sea-or-land cells, turned to sea as the rows pass each cell's tide line,
  copies it into each row and works out only the stretches the water can
  reach, with `GG.noiseCache` for the four wobbles. Every prop, mask and
  distance field is identical. Harness: world build 213 to 184 ms warm,
  338 to 310 ms at boot (track mud 36 to 23, rock spots 14 to 10, leaf
  spots 10 to 6).
* **The sock walk (v1.71.0)** - `src/game/socks.js`, `GG.Socks`. A basket of
  woolly socks and a magnifying glass, found like the other stations
  (clear of the bark rubbings too). Seed-7 world: 880,-380 (the orchard),
  with and without habitats. Worked out at 195 garden frames (`WAIT`).
  "Put on a woolly sock" starts `Save.data.socks.walk`; while it is on,
  `track` adds up her walking (the ground is looked at every 0.25 s) in
  the meadow, garden, orchard or farmyard, and every 380 px a seed sticks
  (`nextSeed`: no kind twice in a row, at most two of a kind), five to a
  sock. Card `#screen-socks` (`sk-` ids): part way she can look now or
  keep walking; each seed goes under the glass with three plants to choose
  from. Then the sock goes in a bag in the window (`bag.day`), or in the
  wash if one is there; after 7 game days the bag has sprouted. Seeds:
  burdock, houndstongue, cleavers, devil's beggarticks, cheatgrass.
  `Save.data.socks` { got, walks, day, hinted, walk, bag, gardens }; 1
  sparkle per new kind, 2 for all five, 1 for a full sock named (once a
  game day), 1 for a sock garden. Sources in the file (Nature Canada; WSU
  Extension and HortSense; National Inventors Hall of Fame; King County;
  Minnesota Wildflowers; Colorado Department of Agriculture).
  `tests171/socks.js` (outside the repo).
* **A smoother step into the garden (v1.71.1)** - `WARM_CACHES` in main.js
  gets ten more steps, one a title frame after the ring places, in the
  order the first garden frame would make them: `UnderSnow.holes`,
  `Shadow.where`, `Nests.all` (in the snowy months), `SeedTower.where`,
  `WinterPlans.where`, `TrailCam.where`, `Pellets.spot`, `Lichens.spot`,
  `Clouds.spot` and `Galls.spot`. Each is kept until the props change
  (the pellets' spot until the day changes), and nothing changes the props
  between the title and the first garden frame, so every spot is the same
  (checked with 5 to 60 title frames, three seeds and with habitats). If
  Play comes first, the rest are made in the first frame as before.
  Harness: first garden frame 87 to 55 ms; title frames unchanged.
* **The wind watch (v1.72.0)** - `src/game/wind.js`, `GG.Wind`. A post with a
  flag, a weather vane and a notebook box, found like the other stations
  (clear of the sock walk too). Seed-7 world: 900,440 (the orchard), with
  and without habitats. Worked out at 225 garden frames (`WAIT`). The
  force of the wind is `forceAt(day, block)`, one for each two hours of the
  game day (weights 8/14/20/20/16/11/7/4 per cent for forces 0 to 7); the
  post's flag in the world flies out as far as it says. Card
  `#screen-wind` (`wd-` ids): `drawScene` animates the chimney smoke,
  vane, flag, a bush, a small tree, a big tree, paper and dust, and someone
  with an umbrella, by the land Beaufort descriptions (its own
  requestAnimationFrame loop while open, stopped on close); she picks the
  force from the scale 0 to 7, and a wrong pick says what that force looks
  like and whether it is windier or calmer. `Save.data.wind` { got, days,
  day, log (last 8), hinted }; 1 sparkle per new force, 2 for all eight, 1
  for the first right reading of a game day. Sources in the file (NOAA
  NCEI Land Beaufort Scale; Royal Meteorological Society).
  `tests172/wind.js` (outside the repo).
* **Less checking near the house (v1.72.1)** - `GG.STATIONS`, `GG.spotRuns`
  and `GG.stationStamp(n)` in `core/util.js`, and `spotReady()` on each yard
  station (IceArt, Stash, Compost, Beaks, Bark, Socks, Wind; not `ready`,
  which Compost already uses for the heap). A newer station's `spot()`
  used to call every older station's `spot()` for its cache key, and each
  of those did the same, so the calls doubled with each station (130 ice
  art calls a frame; `Wind.spot` 20.7 us a call). Now it first compares a
  stamp: the older stations' `spotReady()` bits plus a count of spots
  worked out afresh. An older spot can only change when one is worked out
  afresh (counted), when one becomes ready or stops (the bits) or when the
  props change (checked as before), so while the stamp holds the full key
  check is skipped; when it changes, the old check runs as it did. Every
  spot the same (8 title/day/seed variants, the ice art switched off and on,
  new props). Harness: 2 calls a frame each; `Wind.spot` 0.6 us. Also four
  more title steps in `WARM_CACHES`: `Evergreens.trees`, `ConeFeeder.tree`,
  `Rings.ensure` and her standing picture (`PlayerArt.sprite` at the
  world's scale); first garden frame 53 to 44 ms.
* **The water bear hunt (v1.73.0)** - `src/game/moss.js`, `GG.Moss`. A
  little table with a microscope, a jar of rainwater and a clump of moss,
  found like the other stations (eighth in `GG.STATIONS`, clear of the wind
  watch too). Seed-7 world: 620,900 (the meadow, by a willow), with and
  without habitats. Worked out at 255 garden frames (`WAIT`). She soaks the
  moss (`Save.data.moss.cur` = { day, at, list, named, sq }), and three game
  hours later squeezes it three times and looks at the drop at 40 times:
  `sampleFor(day)` gives 3 to 8 animals of 2 to 4 kinds (water bear,
  rotifer, nematode, moss mite; rotifers and nematodes the most often),
  each wandering near a home of its own in the circle. On some days a
  water bear starts as a tun and uncurls after `TUN_T` seconds; it cannot
  be named until then. Tap an animal (or its button) and pick its name
  from the four, with clues. `Save.data.moss` { got, days, day, cur, log
  (last 8), hinted }; 1 sparkle per new kind, 2 for all four, 1 for naming
  everything in a drop once a game day. Sources in the file (Science in
  School; SERC Carleton; Buglife; AMNH; UC Museum of Paleontology; NSF;
  Nature; Frontiers for Young Minds; Australian National Botanic Gardens).
  `tests173/moss.js` (outside the repo).
* **Fewer stutters by the water (v1.73.1)** - `world.js`: a chunk's water
  is now two steps of `_chunkStep`: step 7 paints the mesa and works out
  `_waterPrep` (which cells are water, their colour layer, the outline
  segments and its Path2D), step 8 draws it (`_waterDraw`), in the same
  order as before. `_paintWater` still does both at once. `_blotch` paints
  a quarter of the patch layers a go (was a half). Every chunk identical,
  painted all at once or a step at a time with `_settle` between (110
  chunks round the house), and every frame the same. Harness: blotch step
  median 9.8 to 5.1 ms, water step max 11.8 to 6.1 ms; on the long walk
  (`tests142/hitch.js`, FLUSH) frames over 50 ms 2 to 1, and 5 to 1 in snow;
  the frame at 44 in the garden 18 to 13 ms.
* **The bean jar (v1.74.0)** - `src/game/bean.js`, `GG.Bean`. A little
  plant stand with a clear jar, found like the other stations (ninth in
  `GG.STATIONS`, clear of the water bear hunt too). Seed-7 world: -200,560
  (the garden, beside a tree), with and without habitats. Worked out at 285
  garden frames (`WAIT`). She plants a pinto bean (`Save.data.bean.cur` =
  { start, wet, turnAt, log }) and wets the paper each game day; the bean
  is one stage further for each earlier day the paper was wet
  (`stageOf`): swollen, first root, root hairs, the hook, seed leaves,
  first leaves. From the first root she reads its length off a ruler
  (`ROOT_CM`, three lengths to pick from). From the root hairs to the
  seed leaves she can turn the jar on its side once; the root then grows
  round and down (`rootPath`) and the stem bends up, and she looks at the
  root instead of measuring it. At the first leaves she plants it out.
  `Save.data.bean` { got, grown, days, day, cur, hinted }; 1 sparkle for
  each stage the first time (and the first bent root), 1 for the day's
  reading once a game day, 2 for each bean planted out. The card's canvas
  is 600 by 400. Sources in the file (University of Minnesota; Ohio State;
  University of Nebraska-Lincoln; Science Buddies; Bayer; Scientific
  American; Wikipedia and Project Gutenberg; Live Science).
  `tests174/bean.js` (outside the repo).
* **The ground is ready in time (v1.74.1)** - `world.js` `prewarm`: among
  the chunks ahead, the one the screen will reach soonest at the camera's
  speed goes first (then the nearest), not the top-left one; and a chunk
  already painted ahead counts as just used each frame, so painting the next
  one pushes out a chunk behind her, not one she is about to reach (the
  cache holds 14, fewer than the ring round the screen). `_chunkStep`: the
  smooth blow-up of the colour samples is drawn in two halves through a clip
  on whole rows of pixels (steps 3 and 31, `_drawHalf`); `_blotch` paints
  one layer that shows a go (was a quarter of the layers). Every chunk is
  identical, and every frame. Harness (`tests142/hitch.js`, FLUSH): chunk
  misses on the long walk 2 to 0 (with and without snow); the colour step
  max 8.6 to 7.6 ms, a patch go max 12.4 to 11.0 ms. `tests1741/ahead.js` (outside the repo).
* **The cone in a bottle (v1.75.0)** - `src/game/bottle.js`, `GG.Bottle`.
  A bench with a bowl of water, a glass bottle and pine cones, and a weather
  cone on a post, found like the other stations (tenth in `GG.STATIONS`).
  The ring round the house is crowded by now, so this finder keeps 0.72 of
  the usual distance from the others, may also use the farmyard, a glade or
  the wood's edge, and keeps clear of any tree or bamboo just in front.
  Seed-7 world: -480,880 (the farmyard, among the vegetable patches), with
  and without habitats. Worked out at 315 garden frames (`WAIT`). The
  weather cone is shut while it rains or snows and opens over two game
  hours after (`wcOpen`, from the last wet minute seen this session); once a
  game day she says damp or dry (`wcAnswer`, no question while it is half
  open). The trick: `soak` (the cone shuts over 60 game minutes), `bottle`
  (a closed cone slides through the neck), and it dries open over two game
  days (`dried`); `keep` puts it on the shelf. `Save.data.bottle` { got,
  days, day, made, cur: { soak, inDay }, log (last 8), hinted }; 1 sparkle
  for the day's reading, 1 for the first cone to close, 2 for each bottle.
  `drawCone` draws a cone at any openness. Sources in the file (Advanced
  Science 2022; Nature 1997; Science Buddies; the Bloomfield Science Museum,
  Jerusalem; Farmers' Almanac; US National Park Service).
  `tests175/bottle.js` (outside the repo).
* **Smoother first seconds (v1.75.1)** - `core/util.js`: `GG.clearOf`
  (clear of every [x, y, r] in a list), `GG.slotHit` (within a margin of a
  habitat in the yard) and `GG.propsClear` (the props round a spot leave
  room: nothing to do within 140, only grass and flowers under the
  footprint, nothing tall in front, optionally no tree or bamboo just in
  front). The station finders (ice art to the cone in a bottle, and the
  older finders that had the same loops) call these instead of their own
  copies, so the shared code is warm after the first finder; each copy used
  to run cold once, in its own frame. Every spot is identical (all seeds and
  habitats checked). Harness (`/tmp/finderprof.js`): the ten finder frames
  averaged 11.3 ms (max 15.9), now about 8.7 ms (max 12.5).
* **The rainbow maker (v1.76.0)** - `src/game/prism.js`, `GG.Prism`. A
  table with a glass prism on a stand and a white card on an easel, found
  like the other stations (eleventh in `GG.STATIONS`, the same finder as the
  cone in a bottle). Seed-7 world: 360,960 (the meadow south of the house),
  worked out at 345 garden frames (`WAIT`). The card traces seven rays
  (Snell's law at each face, total internal reflection inside) through an
  equilateral prism that turns in 4-degree steps; a rainbow counts when
  every colour goes in one face and out the next and lands on the card,
  spread over 12 px (about 43 to 67 degrees). Each turn says where the light
  went (on the table, bouncing inside, past the card, or nearly). Only when
  sunny (7:00 to 18:00, no rain or snow). `Save.data.prism` { got, days,
  day, q, qday, hinted }; 1 sparkle a day for the rainbow, 1 for each of
  five questions the first time. Sources in the file (Met Office; NOAA
  SciJinks; OpenStax College Physics 25.4 and 25.5; Whipple Library,
  Cambridge). `tests176/prism.js` (outside the repo).
* **Quicker plant pictures (v1.76.1)** - `render/propart.js`, `stamped`
  `build`. The 27 stamped props that measure themselves (no box: grass
  tufts, flowers, ferns, cherry trees, stones and so on) are still painted on
  the roomy default picture, at the very same place, but only the part they
  can reach (`ROOM`, measured over every look and lean in three worlds, plus
  a quarter) is read back and scanned; if paint touches the edge of that
  part, the whole picture is read instead. The scan reads each pixel as one
  32-bit number and stops at the first painted pixel from each side. Every
  picture is bit-for-bit the same (checked for all 27 kinds at three scales
  in three worlds; every frame identical). Harness: making a cherry tree's
  picture about 19 to 10 ms (`/tmp/frameprobe.js`, walk frame 251).
* **The leaf compass (v1.77.0)** - `src/game/compass.js`, `GG.Compass`. A
  round table with a bowl of water, a needle, a bar magnet and leaves, found
  like the other stations (twelfth in `GG.STATIONS`; keeps 0.6 of the usual
  distance from the others, as the ring is crowded). Seed-7 world: -120,740
  (the farmyard, near the bean jar), worked out at 375 garden frames
  (`WAIT`). Five strokes (eye to point), then float it: the needle swings to
  north and settles (`needleAngle`), +1 the first time. Each game day the
  card turns the table to a new side (`today().rot`) and draws a dotted line
  to one of the places (`places()`: the house door, the other stations and
  Bird Town, only those within 15 degrees of one of the eight ways); she
  picks its way from four, +1 a day. `Save.data.compass` { made, days, day,
  pts, hinted }. Sources in the file (Science Buddies; US National Park
  Service; British Geological Survey; Royal Museums Greenwich; UNC Chapel
  Hill). `tests177/compass.js` (outside the repo).
* **Smaller steps for new ground (v1.77.1)** - `world.js`: `_bioGrid(cx,
  cy, out, y0, y1)` fills only some rows; chunk step 1 works out the top
  half of the places, the new step 21 (after step 2's colours for the top
  half) the bottom half. Every chunk is identical (chunk, paint and job
  hashes unchanged; a chunk now takes 12 steps). `propart.js`
  `GG.isCachedProp` (tree, pine, willow, mushroom, log, stump), which
  `warmSprites` now includes, so the title makes their shared pictures too
  (7 fewer to make in the first garden frame of the seed-7 start). Harness:
  the heaviest place-working step in the first seconds about 13 to 6 ms
  (`/tmp/startprobe.js`); every frame identical.
* **The bottle band (v1.78.0)** - `src/game/band.js`, `GG.Band`. A table
  with five glass bottles and a jug, found like the other stations
  (thirteenth in `GG.STATIONS`; keeps half the usual distance from the
  others, as at 0.6 nothing was left). Seed-7 world: -500,120 (the garden
  west of the house), worked out at 405 garden frames (`WAIT`). Each bottle
  has eight water marks; a tapped bottle plays note `7 - mark` (more water,
  lower), a blown one note `mark` (more water, higher), C to C. The day's
  tune (`tune()`, the twelve come round in turn) is five rings on the tune
  card; tapping a bottle shows its note as a dot and says too high or too
  low and what to do; when all five match, the tune plays, +1 a day. Days
  alternate tapping and blowing (`mode()`, by the days she has played).
  After each tune one question (five in all, each waiting for the way of
  playing it is about), +1 each. `Save.data.band` { days, day, tunes, modes,
  q, qDay, qId, lv, lvDay, hinted }. `GG.Sfx.bottleTap` / `bottleBlow`. The
  compass can point to it. `GG.stationStamp` now counts runs in steps of
  65536 (with 13 stations the ready bits went past 256). Sources in the file
  (Questacon; Science Buddies; Science World; Science News Explores; The
  Franklin Institute). `tests178/band.js` (outside the repo).
* **The title shows sooner (v1.78.1)** - `Snow.makeDrifts` and
  `IcePond.grid` no longer run in `boot` (from `Snow.init` and
  `IcePond.init`); they are two of the title's warm steps (`WARM_CACHES` in
  main.js, after `houseSolid`), done by about the eighth title frame. Both
  are kept once made and made lazily by `Snow.list()` / `IcePond.grid()` if
  wanted first, from the same props and water, so the drifts and the pond
  grid are identical (`/tmp/driftsame.js`, five variants including pressing
  Play at once). Harness boot about 428 to 398 ms (`/tmp/boottime.js`).
* **The pill bug choice box (v1.79.0)** - `src/game/choice.js`,
  `GG.Choice`. A table with a tray (a choice box) and a log, found like the
  other stations (fourteenth in `GG.STATIONS`; keeps 0.55 of the usual
  distance: at 0.5 it stood behind the seed tower, at 0.6 nothing was left).
  Seed-7 world: 180,-780 (the meadow north of the house), worked out at 435
  garden frames. Three questions in turn by the days she has done (`test()`:
  damp or dry, dark or light, which matters more); she wets or covers each
  half, `fair()` says what is wrong until only the one thing differs, she
  guesses, and ten pill bugs are run in a seeded model (`Sim`: each wanders
  faster and turns more where it is dry and light, and now and then rests,
  often and long where it is damp; `unease`), 140 model seconds played in
  10 real ones, then counted (6 or more on a side is "most"). +1 a day, +1
  for a right guess. `Save.data.pillbox` { days, day, right, tests, last,
  hinted }. Card ids `pb-`. Over 300 days the model sends most to the damp
  side every time, most to the dark side (both dry) about 97% of days, and
  damp over dark about 97%; with both sides damp, the light makes little
  difference (as the Nuffield guidance says). Sources in the file (Nuffield
  Foundation; Missouri Department of Conservation; Clemson Cooperative
  Extension). `tests179/choice.js` (outside the repo).
* **Settled in before you start (v1.79.1)** - `GG.prefindStations` (util.js)
  is the title's last warm step (`WARM_CACHES` in main.js): one station a
  frame, it sets every station's `_ticks` past its wait, calls that
  station's `spot()` and puts the ticks back. The props do not change from
  the title through the first 500 garden frames (`/tmp/propchanges.js`),
  and earlier stations' spots are cached, so each spot is the one the
  garden would have found; in the garden each station then takes its cached
  or key path. Checked: every `GG.STATIONS` spot, `_fallback` and `_under`
  identical to 1.79.0 after 480 garden frames over ten variants (title 2,
  5, 14, 18, 25, 60 frames; day 200; seeds 3 and 11; HAB) with
  `/tmp/allspots3.js`. The fourteen finder frames in the garden (frames 44
  to 434) lost their 1 to 6 ms extra (`/tmp/finderprof.js`); the title's 60
  frames total about the same (478 to 488 ms, none newly over 16 ms).
  `/tmp/stamptoggle.js` gives the same spots at every step; only the
  `_under` counts of stations not yet shown are known sooner, and `collect`
  does not use them until `spot()` returns the place.
* **Spore prints (v1.80.0)** - `src/game/spores.js`, `GG.Spores`. A table
  with a basket of shop mushrooms, card and a glass bowl, found like the
  other stations (fifteenth in `GG.STATIONS`, `stationStamp(14)`, keeps 0.55
  of the usual distance). Seed-7 world: -1020,40 (the meadow west of the
  house), worked out at 465 garden frames (and during the title since
  1.79.1). Three mushrooms in turn by the days she has printed (portobello,
  oyster, button). She picks white, black or half-and-half card and the bowl
  on or off, lays the cap down, guesses the spore colour, and the print is
  ready `READY` = 120 game minutes later (a minute of play), kept in
  `Save.data.spores.set` across closing the card, leaving the garden and
  midnight. `shows(K, paper)` says whether it is clear, faint or hidden (white
  spores on white card, dark on black); without the bowl the print is drawn
  thin and blurred. +1 for the day's first print (counted on the day it is
  lifted), +1 for the right colour, +1 for one question a day (seven, two
  waiting for the button and oyster prints); extra prints the same day are
  practice. `Save.data.spores` { days, day, right, kinds, set, last, q, qDay,
  qId, hinted }. Card ids `spr-`. Sources in the file (Wytham Woods,
  University of Oxford; Fungi4Schools worksheet; Imperial College London;
  MushroomExpert.com; Missouri Department of Conservation; UF/IFAS
  Extension; Royal Botanic Gardens Victoria; North American Mycological
  Association). `tests180/spores.js` (outside the repo).
* **A smoother title in winter (v1.80.1)** - the two winter warm steps
  that 1.78.1 moved onto the title were one frame each (`makeDrifts` about
  14 ms, `IcePond.grid` about 11 ms in the harness). Now each is a job:
  `Snow.warmDrifts` builds the buckets in one step and then does
  `DRIFT_ROWS` = 3 rows of the search a frame (`_driftJob`, `_driftRows`);
  `IcePond.warmGrid` works out every cell's kind in one step and then
  `GRID_ROWS` = 8 rows of the distances a frame (`_gridJobNow`,
  `_gridRows`). `makeDrifts()` and `grid()` still finish at once if asked
  first (grid carries on from the part done). Rows go in the same order from
  the same props and water, so both are identical (`/tmp/gridsame.js`:
  drift list and grid arrays hashed, eight title lengths, with partial jobs
  finished either way, against 1.79.0). Title frames 6 and 7 went from
  about 18 and 20 ms to 11 and 13 (`/tmp/titleprof.js`).
* **The soil jar (v1.81.0)** - `src/game/soil.js`, `GG.Soil`. A potting
  table with a jar and three buckets, found like the other stations
  (sixteenth in `GG.STATIONS`, `stationStamp(15)`, 0.55 of the usual
  distance). Seed-7 world: 180,1040 (the meadow south of the house), worked
  out at 495 garden frames (or on the title). The buckets in turn (garden
  bed 45/35/20, beach 90/5/5, stream bank 15/35/50, sand/silt/clay, the
  game's own mixes). Spoon, water, six shakes, a guess of the thickest
  layer; the jar is kept in `Save.data.soiljar.jar` and settles by the
  garden clock: sand at once, silt over `SILT` = 120 minutes, clay over
  `CLAY` = 1440 (a day; real clay can take longer, as the facts say). Then
  she measures it: 20 marks on the ruler, 5 in a hundred each. +1 a jar,
  +1 for the right thickest layer, +1 for one question a day (seven; the
  loam question waits for the garden bed). One jar settling at a time, one
  started a day. Card ids `sj-`. Sources in the file (Clemson HGIC 1656;
  WSU Extension; CSU Extension GardenNotes #214; OSU Extension; United
  States Botanic Garden). `tests181/soil.js` (outside the repo).
* **Smoother nests on the title (v1.81.1)** - in winter `Nests.all()` was
  the slowest title step (about 9 ms). It is now a job (`_allJob`,
  `_allKinds`, `_allDone`): the title's `warmAll()` sets it up in one frame
  and places one kind of nest (`PLACE_ORDER`) a frame after that, starting
  again if the props change; `all()` finishes a part-done job at once. Each
  kind is placed in the same order from the same props, so the nests are
  identical (`/tmp/nestsame.js`: nest list hashed at twenty title lengths,
  with part-done jobs and with Play part way, against 1.81.0). The slowest
  nest frame went from about 17 ms to 10 (`/tmp/titleprof.js`).
* **The ice melt race (v1.82.0)** - `src/game/melt.js`, `GG.Melt`. A
  little table with a tray of four ice cubes and three shakers, found like
  the other stations (seventeenth in `GG.STATIONS`, `stationStamp(16)`, half
  the usual distance, as the ring round the house is filling up, and 400 px
  from the tall seed tower). Seed-7 world: -860,-60 (the meadow west of the
  house), worked out at 525 garden frames (or on the title). She picks the
  sunny windowsill or the shady shelf (no sun at night), sprinkles salt,
  sugar and sand on three cubes and leaves the fourth plain, and says which
  will melt first; the race then runs on the card for `SPM` = 0.3 real
  seconds a stopwatch minute (the times are the game's own: shade 26, 40,
  54, 54; sun 20, 31, 36, 44). A race left part way is kept in
  `Save.data.melt.race` and ends when the card opens again. +1 a race, +1
  for picking salt, +1 for one question a day (seven; the sunshine question
  waits for a race in the sun). One race a day. Card ids `mr-`. Sources in
  the file (Scientific American and Science Buddies; Science News Explores;
  University of Minnesota MnLTAP; NASA Earth Observatory; UCAR; Minnesota
  Pollution Control Agency). `tests182/melt.js` (outside the repo).
* **A lighter first moment in the garden (v1.82.1)** - two lazy jobs the
  first garden frame still did now run as title steps of their own (main.js
  `WARM_CACHES`): `Shadow.clearAround()` (about 2.8 ms; it looks once for
  each build of the props) and, in season, `ConeFeeder.pines()` (about
  1.1 ms; kept once made). Props, the shadow stick's spot and clearing, and
  the pine list come out the same at every title length tried, before and
  after the steps run (`/tmp/firstsame.js`, against 1.82.0); the first
  garden frame went from about 42 ms to 38 (`/tmp/firstwrap.js`).
* **The blubber glove (v1.83.0)** - `src/game/blubber.js`, `GG.Blubber`. A
  bench with a bucket of icy water and a blubber glove, found like the
  other stations (eighteenth in `GG.STATIONS`, `stationStamp(17)`, half the
  usual distance and 400 px from the seed tower, as for the ice race).
  Seed-7 world: -40,1000 (the meadow south of the house), worked out at 555
  garden frames (or on the title). Each day an animal in turn (Weddell
  seal, sea otter, bowhead whale, duck, polar bear; the next one after each
  dip) and four ways to keep warm; then the dip on the card: the bare hand
  wants out after `BARE` = 3 real seconds, the dip ends at `LONG` = 10 (the
  game's own times). +1 a dip, +1 for the animal's way at the first try
  that day, +1 for one question a day (seven). One dip a day. Card ids
  `bg-`. Sources in the file (NOAA Office of Education; National Park
  Service, Glacier Bay; NOAA Fisheries; U.S. Department of the Interior;
  Missouri Department of Conservation; SeaWorld; National Weather Service).
  `tests183/blubber.js` (outside the repo).
* **Pictures ready before you play (v1.83.1)** - the title's
  `World.warmSprites` also warms the rock, leaf and track spots in the
  starting view (`OWN_PICS` in world.js: `rockSpot`, `leafSpot`, `trackMud`,
  whose drawings keep a picture each), and a new title step
  `Beds.warmPics()` paints each bed's boards and stake pictures at the
  garden's scale (reading the save without tidying it). Same paintings at
  the same scale, so the frames are identical; the first garden frame went
  from about 40 ms to 36 (five runs each, `/tmp/firstwrap.js`).
* **The cabbage colour test (v1.84.0)** - `src/game/cabbage.js`,
  `GG.Cabbage`. A table with a jug of red cabbage water, five glasses and
  five bottles (lemon juice and vinegar turn it red, plain water leaves it
  purple, baking powder water blue-green, washing powder water
  green-yellow). Found like the other stations (nineteenth in
  `GG.STATIONS`, `stationStamp(18)`, half the usual distance and 400 px
  from the seed tower), but the ring round the house had no room left at
  that distance, so when the usual 360-1100 px ring has no spot it looks on
  further out, 1100-1340 px, in the same order (`outerRing()`). Seed-7
  world: -160,1120 (the meadow south of the house, by the beach), worked
  out at 585 garden frames (or on the title). Each day a guess for every
  bottle, then the splash; +1 a rainbow, +1 for four or more right
  (`GOOD`), +1 for one question a day (seven). Card ids `cb-`. Sources in
  the file (Royal Society of Chemistry; Science Buddies; Science World).
  `tests184/cabbage.js` (outside the repo).
* **Less memory for pictures (v1.84.1)** - `GG.UI.close` now shrinks to
  1 x 1 every canvas in a closed card on the `FREE` list in ui.js (27
  station cards, each of which sizes its stage again in `fit()` and draws it
  afresh on every open; the ice art, shadow stick and evergreen cards are
  left out because they size or paint some of theirs only once). The
  title's sky, hills and own canvas are let go once the title is hidden (and
  painted again if it ever shows again), and the bark card drops its paper
  canvases on close. With every card opened once, live canvas memory went
  from about 220 MB to 114 on a 411 x 845 phone at 2x (`/tmp/canvasmem2.js`);
  `/tmp/freetest.js` checks each listed card comes back the same size with
  the same drawing.
* **The density tower (v1.85.0)** - `src/game/layers.js`, `GG.Layers`. A
  table with a tall jar and four bottles (honey, washing-up liquid, water,
  vegetable oil). She picks the order from the bottom up; they pour in her
  order and then settle into the true one, with a tick or cross by each
  layer; then a coin, a plastic bead and a bit of polystyrene are dropped
  in, each with a guess of where it stops (the bottom, on the water, on top
  of the oil). Found like the other stations (twentieth in `GG.STATIONS`,
  `stationStamp(19)`, half the usual distance, 400 px from the seed tower,
  the outer ring when the usual one is full). Seed-7 world: -460,1040 (the
  meadow south of the house), worked out at 615 garden frames. +1 a tower,
  +1 for all four layers right, +1 for one question a day (seven). Card ids
  `ly-`, and on the `FREE` list. Sources in the file (Royal Society of
  Chemistry; Science Buddies; RTE Learn). `tests185/layers.js` (outside the
  repo).
* **Less memory for pictures, part two (v1.85.1)** - the `FREE` list in
  ui.js also takes the evergreen key, tree rings, under the snow and sledge
  cards (each sizes its stage in `fit()` and draws it on every open), and,
  for the ice art card, only `ic-stage` (a value can now be a list of canvas
  ids; its little mould pictures are painted once and kept). About 22 MB
  more at 2x on a phone, each of the five opened once (`MORE=1
  /tmp/freetest.js` checks each comes back the same).
* **Things to do today (v1.86.0)** - `src/ui/today.js`, `GG.Today`, opened
  by `#menu-today` in the Garden Menu (`#screen-today`, ids `td-`). Lists
  every placed station in `GG.STATIONS` by the name the leaf compass uses
  (`GG.Compass.PLACES`, now exported; the compass itself is "the leaf
  compass"), waiting ones first and nearest first, with the compass way
  from the player (`GG.Compass.bearing`) and close by / a short walk / a
  long walk (under 400, 1000 px). Waiting means `busy()`, the twinkle's own
  test; the seven older stations that had their test only inside
  `drawEntry` (ice art, stash, compost, beaks, bark, socks, wind) now have a
  `busy()` with the same test (drawEntry unchanged). `tests186/today.js`
  (outside the repo) also checks each older twinkle matches its `busy()` by
  day and by night.
* **Less memory for the shop and character maker (v1.86.1)** - the `FREE`
  list in ui.js also takes `screen-shop` (`GG.Shop.refresh()` makes all its
  item pictures afresh on every open, about 10 MB at 2x) and `screen-char`
  (the character tiles and preview are sized and drawn again on every open,
  about 5.5 MB).
* **The static balloon (v1.87.0)** - `src/game/balloon.js`, `GG.Balloon`. A
  stand with a woolly jumper on a peg and a balloon. She rubs the balloon
  on the jumper (electrons move onto the balloon), then for each of four
  things says whether the charged balloon will pull it, push it or do
  nothing, and sees it happen: paper scraps (pull), a thin stream of tap
  water (pull, bends), an empty can (pull, rolls) and a second rubbed
  balloon (push). Found like the other stations (twenty-first in
  `GG.STATIONS`, `stationStamp(20)`, half the usual distance, the outer ring
  when the usual one is full). Seed-7 world: 1060,460 (the meadow by the
  wind watch), worked out at 645 garden frames. +1 a day's tries, +1 for
  all four right, +1 for one question a day (seven). Card ids `bl-`, and on
  the `FREE` list. Sources in the file (Royal Institution; Scientific
  American; UCSB Physics Circus; Library of Congress; McGill Office for
  Science and Society). `tests187/balloon.js` (outside the repo).
* **Cards rest when nothing moves (v1.87.1)** - `GG.cardRests(card)` in
  ui.js: a card with a `still(now)` method (balloon, cabbage, choice,
  layers, soil, spores, each from its own timers) is drawn by its rAF loop
  only twice a second while still, and every frame for 700 ms after any
  touch, click, key, resize or `GG.UI.open` (`GG.pokeCards`). An idle card
  goes from 60 draws a second to 2. `/tmp/restsame.js` (outside the repo)
  hashes each card every 100 ms through a tapped run in the old and new
  builds: identical, with 70 to 90 per cent fewer draws.
* **Fairer questions (v1.87.2)** - `GG.answerOrder(key, n)` in util.js: a
  shuffle of a question's answers seeded by the station, the question id
  and the day, so the right one is first, second or third about a third of
  the time each (it had always been first on the balloon, band, blubber,
  cabbage, layers, melt, soil and spores questions) and the order holds all
  day. Things to do today: a station may have `later()`, a phrase for when
  it is resting rather than done (the stash at night, ice art while the ice
  freezes, the wind watch once read for the block); those rows sit between
  the waiting and the done ones, with a grey-blue mark. The menu button
  `#menu-today` gets a round badge like the others (`--i-list`). `tests1872/fair.js`
  (outside the repo); the station tests now find the right answer by its
  words.
* **The pendulum race (v1.88.0)** - `src/game/pendulum.js`,
  `GG.Pendulum`. A frame with two pendulums; three races a day to ten
  swings (short string against one four times as long, bead against heavy
  weight, a little pull against a bigger one), each with a guess of left,
  right or both together. Each pendulum is drawn from its own period, the
  square root of its length, with the small extra time of a wider swing
  (1 + amp^2/16), so the short string wins by half and the two pulls finish
  0.5 per cent apart; the sides are shuffled each day (`GG.answerOrder`).
  The picture stops at the finish, and the card rests between races
  (`still()`). Found like the other stations (twenty-second in
  `GG.STATIONS`, `stationStamp(21)`). Seed-7 world: -1180,-220 (the meadow
  west of the house, by the ice art table), worked out at 675 garden
  frames. +1 a day's races, +1 for all three right, +1 for one question a
  day (seven). Card ids `pd-`, and on the `FREE` list. Sources in the file
  (American Physical Society; Science Buddies; University of Virginia;
  National Physical Laboratory). `tests188/pendulum.js` (outside the repo).
* **Cards rest when nothing moves, part two (v1.88.1)** - `still()` on
  blubber (not while dipping, nor on the sea animal's card), melt (no race,
  no shaker), band (tapping day only, no ring, pour or tune), bean (after
  the opening drip), bottle (no rain or snow, no bubbles from a closing
  cone) and moss (start and done only; moss draws from its `tick()`).
  `/tmp/restsame.js` with `CARDS`, `CLOCK` and `RAIN`: identical hashes,
  draws down by about two thirds through a tapped run.
* **The helicopter drop (v1.89.0)** - `src/game/heli.js`, `GG.Heli`. A
  stand with two paper helicopters on clothes pegs; three drops a day (long
  blades against short, one paper clip against three, a helicopter against
  the same paper crumpled into a ball), each with a guess of left, right or
  both together. Each falls at its own steady speed after a short speed-up
  (`fallen()`, time constant 0.3 s), and the landing time is found by
  bisection; the sides are shuffled each day (`GG.answerOrder`). The
  picture stops at the finish, and the card rests between drops
  (`still()`). Found like the other stations (twenty-third in
  `GG.STATIONS`, `stationStamp(22)`). Seed-7 world: -700,-1000 (the meadow
  north-west of the house, near Bird Town), worked out at 705 garden
  frames. +1 a day's drops, +1 for all three right, +1 for one question a
  day (seven). Card ids `hl-`, and on the `FREE` list. Sources in the file
  (Woodland Trust; Science Buddies; Scientific American).
  `tests189/heli.js` (outside the repo).
* **All sound off means off (v1.89.1)** - `src/core/audio.js`:
  `GG.Audio.sync()` suspends the context whenever nothing could be heard
  (all sound off, every slider at 0, or the page hidden) and resumes it
  otherwise; `ac()` no longer wakes it while it should sleep, and
  `pause()` only sets the hidden flag and syncs. `GG.Audio.level(which)`.
  The music box makes no notes with the music at 0 (`_schedule`), the
  ambience beds release and the callers stay quiet with the ambience at 0,
  and no sound effect is made with effects at 0. Noise bursts of 0.25 s or
  less are kept (three of each length, per context) instead of made for
  every footstep. `tests1891/quiet.js` (outside the repo) uses a pretend
  AudioContext that counts what is made.
* **Things to do on the map (v1.90.0)** - `GG.Today.waiting()` lists the
  stations still waiting today (`spotReady()` and `busy()`, the same test
  as the list's first group); `drawMapMarks` in `src/main.js` draws each
  as a teal dot (#22a890, white ring and four-pointed sparkle) under
  Guin's dot. The note under the map and the head of Things to do today
  say what the dots are. `tests1900/map.js` (outside the repo) reads the
  map's pixels at each spot.
* **The map opens straight away (v1.90.1)** - `paintMapBase` writes one
  pixel per 20 px square into an `ImageData` (400 x 208), puts it on a
  small canvas and draws that scaled up with smoothing off, instead of
  83,200 `fillRect` calls; the colour of each square is kept as palette
  indices (`_mapDots`, keyed on `W.mask`), so repainting after
  `freshPictures()` needs no look-ups. In the harness the first open went
  from about 500 ms to 80 ms and a repaint to about 15 ms; the map differs
  from the old painting by 0.8 of 255 on average. The prism card rests
  (`still()`: sunny, or no rain or snow). `tests1901/mapfast.js` (outside
  the repo).
* **Badges for things to do (v1.91.0)** - `GG.Today.tick(dt)` (from
  `updateWorld`, every 1.5 s) counts a station's day once it was `busy()`
  earlier that day and is now not busy and not only resting (`later()`).
  `Save.data.todo = { seen, done, n }`. Bronze at 3 days (+1), silver at 7
  (+2), gold at 15 (+3), each with a toast; Things to do today shows a
  medal (`.medal.bronze/.silver/.gold`, or a plain round with the count),
  the days to the next badge, and a line counting the badges
  (`#td-badges`). Counting starts with this version. The prism gets a
  `later()` (it needs sunshine) and the wind watch a `didToday()` (read at
  least once today), so neither counts wrongly. `tests1910/badges.js`
  (outside the repo).
* **Less memory, part three (v1.91.1)** - `FREE` gains the Garden Menu's
  `minimap`, What's new's `news-art` and the sky's `sky-canvas` (each listed
  by id, so only that drawing goes), and `GG.UI.whenFreed[id]` runs after a
  panel's drawings are freed: the menu drops `_mapBase` too. `drawMinimap`
  and `newsAnim` put their canvas back to 640 x 480 and 640 x 180; the sky
  sizes its own on open. About 2.4 MB for the map and its base, 0.46 MB for
  the strip, and the sky's drawing (its panel's size at up to twice the
  pixels). `tests1911/freemore.js` (outside the repo).
* **The cup telephone (v1.92.0)** - `src/game/tele.js`, `GG.Tele`. Two
  paper cups joined by a string, on two little posts; three tries a day in
  a new order each day (`GG.answerOrder('tele-order')`): the string tight,
  sagging, and tight but pinched by a hand, each with a guess of whether
  her friend will hear. Only the tight string carries the sound: the
  vibration fades out along a sagging string and spreads out in rings at
  the hand (`strength()`). A try takes 3.5 s, and the card rests between
  tries (`still()`). Found like the other stations (twenty-fourth in
  `GG.STATIONS`, `stationStamp(23)`). Seed-7 world: -940,-780 (the meadow
  north-west of the house, near the helicopter drop), worked out at 735
  garden frames. +1 a day's tries, +1 for all three right, +1 for one
  question a day (seven). Card ids `tp-`, and on the `FREE` list. Sources
  in the file (Scientific American; Let's Talk Science; NASA).
  `tests1920/tele.js` (outside the repo).
* **Smaller updates (v1.92.1)** - `sw.js`: `HASHES` holds the first 16 hex
  digits of each asset's SHA-256 (written by `tests/build.js`, which also
  stops if a page script is missing from `ASSETS`). On install, an asset
  whose hash matches the one in the newest older cache's note
  (`./__hashes.json`, kept in the cache) is copied from that cache; every
  other asset is fetched with `cache: 'reload'` and its hash checked, and
  only matching ones go in the new note, so a stale copy is fetched again
  next time. A failed fetch still stops the install. An update downloads
  only the changed files (a few hundred KB instead of about 5 MB).
  `tests1921/swdelta.js` (outside the repo) runs `sw.js` against a pretend
  cache and site.
* **The sink or float tub (v1.93.0)** - `src/game/tub.js`, `GG.Tub`. A
  clear tub of water on a little table; three tries a day, one from each
  family (an orange: with its peel, peeled, or a piece of peel; an egg: in
  tap water or very salty water; kitchen foil: a loose ball or a tight
  one), each with a guess of float or sink. The day's picks come from
  `GG.answerOrder`, and if all three would float or all would sink the egg
  goes in the other water. A floating thing dips and bobs up to where it
  rests (`sit`, how much of it is under), a sinking one eases to the
  bottom (`yAt()`); the water is drawn over the part under it. Found like
  the other stations (twenty-fifth in `GG.STATIONS`, `stationStamp(24)`).
  Seed-7 world: -1060,-660 (the meadow north-west of the house, next to
  the cup telephone), worked out at 765 garden frames. +1 a day's tries,
  +1 for all three right, +1 for one question a day (seven). Card ids
  `tb-`, and on the `FREE` list. Sources in the file (CSIRO Double Helix;
  Science Buddies; Scientific American). `tests1930/tub.js` (outside the
  repo).
* **Kinder to fast screens (v1.93.1)** - `src/main.js` `loop()`: a frame
  that comes less than 9.5 ms after the last one is skipped (no update, no
  drawing), and the next frame takes the whole time since, so a 120 Hz
  screen draws 60 times a second and a 144 Hz one 72; 60 and 90 Hz are
  untouched, and the first frame (a gap of 0) is never skipped. `ui.js`
  `FREE`: the whole Compendium (`screen-book`, made afresh on every open;
  a Bug Book page is about 190 drawings, 13 MB) and the terrarium's
  `tank-canvas` (sized again in `Terrarium.open`). `tests1931/fastfree.js`
  (outside the repo).
* **The pepper dish (v1.94.0)** - `src/game/pepper.js`, `GG.Pepper`. A
  white dish of water on a little table; four tries a day: a soapy
  toothpick and an oily or milky one (which, and their order, from
  `GG.answerOrder`) touch the peppery water, then a metal pin is placed on
  a fresh dish and a few drops of washing-up liquid go in. The guesses
  differ by family (`SAYS`: the pepper rushes away or stays put; it
  floats or sinks). The pepper is 170 fixed flakes that ease out to the
  rim for soap and barely jiggle otherwise; the pin rests in its dents,
  then sinks under a tint of water. Found like the other stations
  (twenty-sixth in `GG.STATIONS`, `stationStamp(25)`). Seed-7 world:
  1220,400 (east of the house, next to the static balloon), worked out at
  795 garden frames. +1 a day's tries, +1 for all four right, +1 for one
  question a day (seven). Card ids `pp-`, and on the `FREE` list. Sources
  in the file (Science Buddies; Scientific American, twice).
  `tests1940/pepper.js` (outside the repo).
* **Kinder to fast screens, part two (v1.94.1)** - `GG.cardRests(card)`
  (`ui.js`) now first skips a frame that comes more than 0 and less than
  9.5 ms after that card's last one (`card._frameAt`), so the cards that
  rest (seventeen of them) draw about 60 times a second on a 120 Hz screen;
  frames at the very same moment, as the tests make, all draw. The
  terrarium's own loop skips such frames too. `tests1941/cardcap.js`
  (outside the repo).
* **My science notebook (v1.95)** - `GG.Notebook` (`src/ui/notebook.js`),
  opened from the Garden Menu (`menu-notebook`, panel `screen-notebook`).
  One page for each station in `GG.STATIONS` she has tried (a badge day in
  `GG.Today`, or one of its saved counts `days`, `n`, `rounds`, `walks`,
  `races`, `dips` or `jars` above 0, or anything in `got`), holding that
  station's own `*_FACTS` list, open and shut with `<details>`. Lines that
  say how to try it at home are shown in italics and not counted as facts.
  A fact to remember today is picked from her pages by the game day. It only
  reads; nothing is saved. `tests1950/notebook.js` (outside the repo).
* **Smaller updates, part two (v1.95.1)** - in `sw.js`'s `install()`, a
  file not copied from the last cache is fetched first with
  `cache: 'no-cache'` (the site is asked whether the browser's own copy is
  newest, so a file the page has just downloaded comes back as a 304 with
  no body), and only if its hash does not match is it fetched again with
  `cache: 'reload'`. On a first visit this saves downloading every file a
  second time. Without `crypto.subtle` it makes the one `no-cache` fetch.
  `tests1951/swrevalidate.js` (outside the repo; `tests1921/swdelta.js`
  now accepts either mode).
* **The colour detective (v1.96)** - `GG.Chroma` (`src/game/chroma.js`):
  a tall glass of water with a paper strip hanging into it from a pencil.
  Three pens a day, one black, one green and one brown (`GG.answerOrder`),
  each a washable felt-tip (its dyes, `dyes`, climb the paper at their own
  part of the water's climb once the water reaches the dot) or a permanent
  marker (the dot stays put); at least one of each kind a day. The guess is
  whether the colours spread or the ink stays. Found like the other
  stations (twenty-seventh in `GG.STATIONS`, `stationStamp(26)`). Seed-7
  world: -180,-1300 (north of the house, 256 px from Bird Town), worked out
  at 825 garden frames. +1 a day's tries, +1 for all three right, +1 for
  one question a day (seven). Card ids `cr-`, and on the `FREE` list.
  Sources in the file (Science Buddies, twice; the Royal Institution; the
  American Chemical Society; Scientific American; the Children's Museum of
  Indianapolis). `tests1960/chroma.js` (outside the repo).
* **Little helps (v1.96.1)** - the Garden Menu's Things to do today
  button says how many are waiting (`GG.Today.waiting()`), set each time
  the menu opens. And the nine stations whose spot finders ask exactly the
  same questions (balloon, cabbage, colour detective, helicopter, layers,
  pendulum, pepper, cup telephone, tub) share the answers that do not
  depend on the other stations (`GG.spotShared`, kept per world props,
  yard and slots), so each ring spot is checked once; `clearOf` the other
  stations is still asked by each. Every spot is the same as before.
  `tests1961/little.js` (outside the repo).
* **The quiz of the day (v1.97)** - `GG.Quiz` (`src/ui/quiz.js`), opened
  from My science notebook (`nb-quiz`, panel `screen-quiz`). Three
  questions a day (`GG.answerOrder('quiz', n)`) from the pool of station
  questions she has already answered right (each station's `QS` whose id
  is set in its saved `q`; ninety-six questions over fourteen stations).
  Nothing new is asked: the question, choices and reason are the
  station's own. A wrong choice shows its reason and is greyed out; she
  tries again. +1 a day, +1 more when all three were right first time.
  Opens once the pool holds three. Saved as `Save.data.quiz`.
  `tests1970/quiz.js` (outside the repo).
* **Notebook news (v1.97.1)** - `GG.Notebook.tick` (every 2 s, only with
  no card open and no toast showing) toasts once for each new notebook
  page and once when the quiz of the day first opens. `Save.data.nbnews =
  { had: { station: 1 }, quiz }`; the first time it runs, the pages she
  already has are noted quietly. `tests1971/nbnews.js` (outside the repo).
* **Updates wait their turn (v1.97.2)** - `sw.js` no longer calls
  `skipWaiting()` when its install finishes. The browser checks for a new
  `sw.js` on every page load, and since the delta install (v1.92.1) an
  install can finish while the page is still fetching its scripts; taking
  over then (skipWaiting, then the old cache deleted in activate) served
  the rest of the scripts from the new version and could break the title
  (seen once on the live site, Dec 2026). A new version now waits: the
  page shows the update bar (`showUpdate`, as it always could when a
  worker was waiting) and its Update button posts `SKIP_WAITING`, then
  reloads on `controllerchange`; or it takes over when every tab of the
  game has closed. `tests1972/swwait.js` (outside the repo).
* **The ramp race (v1.98)** - `GG.Ramp` (`src/game/ramp.js`): a wooden
  ramp on a pile of books, a smooth board along the floor with a ruler, a
  toy car and a yellow flag where the first run (ramp on three books,
  smooth board) stopped. Three tries a day in a new order
  (`GG.answerOrder('ramp-order', 3)`): carpet on the floor (stops at half
  the flag's distance), a steeper ramp on five books (1.42 times, past the
  flag) and a gentler ramp on one book (0.6 times). The guess is further
  than the flag or not as far; `carAt(R, t)` gives the car's place. Found
  like the other stations (twenty-eighth in `GG.STATIONS`,
  `stationStamp(27)`), but its outer ring runs out to 1600 px, as the
  space to 1340 px is full; up to 1340 px each spot keeps its index, so
  the shared answers still match. Seed-7 world: 1340,280 (east of the
  house, 170 px from the pepper dish), worked out at 855 garden frames.
  +1 a day's tries, +1 for all three right, +1 for one question a day
  (seven). Card ids `rp-`, and on the `FREE` list. Sources in the file
  (Science Buddies, which Scientific American also runs; Science Sparks;
  PBS KIDS for Parents; Australian Geographic). `tests1980/ramp.js`
  (outside the repo).
* **Less memory, part four (v1.98.1)** - `GG.outerRing()` (util.js): the
  spots from 1100 to 1600 px round the house on a 20 px grid, nearest first
  (then dx, then dy), made once as two `Int16Array`s (`dx`, `dy`) with `n`
  and `near` (how many lie within 1340 px). The ten stations that look past
  the ring (balloon, cabbage, colour detective, helicopter, layers,
  pendulum, pepper, ramp, cup telephone, tub) each kept their own array of
  `[d, dx, dy]` arrays before, about 4 MB between them; the first `near` are
  in exactly their old order, so every spot and every shared answer is the
  same. Their `tryAt` also checks `GG.spotSharedLists(W)` first and passes
  over a spot already known to be no good before `clearOf` (about a quarter
  fewer `clearOf` calls on the title). `tests1981/outer.js` (outside the
  repo).
* **The bulb tester (v1.99)** - `GG.Bulb` (`src/game/bulb.js`): a
  battery, a bulb in a holder and wires with two crocodile clips and a gap.
  Eight things (spoon, kitchen foil, paper clip, coin conduct; lolly stick,
  plastic ruler, rubber band, glass marble do not); three a day
  (`GG.answerOrder('bulb-order', 8)`, at least one of each kind). The
  guess is lights up or stays dark; `clipAt(R, t)` closes the clips until
  they bite on the thing (`half`), and `glow(R, t)` lights the bulb for a
  conductor once they have, with dots for the electrons running round the
  loop. Found like the other stations (twenty-ninth in `GG.STATIONS`,
  `stationStamp(28)`, out to 1600 px with `GG.outerRing().n`). Seed-7
  world: -340,-1340 (north of the house, 240 px from Bird Town, 165 px
  from the colour detective), worked out at 885 garden frames. +1 a day's
  tries, +1 for all three right, +1 for one question a day (seven). Card
  ids `bu-` (`bt-` is the bottle band's), and on the `FREE` list. Sources
  in the file (Science Buddies; Science World; UK Power Networks; Western
  Power Distribution). `tests1990/bulb.js` (outside the repo).
* **New things first (v1.99.1)** - the What's new card after a long gap
  (more than four missed versions) shows in full the three newest versions
  ending in `.0` (new things to do), not simply the three newest; when
  fewer than three new things were missed, the newest fixes fill in after
  them. The other new things get a short line each and the fixes are
  counted, as in v1.66.1. Show everything now rebuilds the card with every
  missed version in full, newest first. `tests1991/news.js` (outside the
  repo; it takes the place of `tests1661/news-short.js` in the full check).
* **Will it dissolve? (v1.100)** - `GG.Dissolve` (`src/game/dissolve.js`):
  a glass of warm water, a spoon and six jars (sugar, salt, instant coffee
  dissolve; sand, flour, pepper do not). Three a day
  (`GG.answerOrder('dissolve-order', 6)`, at least one of each kind). The
  guess is dissolves or not; `left(R, t)` is how much of a soluble
  spoonful still shows while it is stirred, `settle(R, t)` how far an
  insoluble one has settled (sand sinks, flour clouds and settles, pepper
  mostly floats). Found like the other stations (thirtieth in
  `GG.STATIONS`, `stationStamp(29)`, out to 1600 px). Seed-7 world:
  1320,-460 (east of the house, in the forest, 447 px from the sock walk),
  worked out at 915 garden frames. +1 a day's tries, +1 for all three
  right, +1 for one question a day (seven). Card ids `dv-`, and on the
  `FREE` list. Sources in the file (Science Sparks; Science World;
  Scientific American with Science Buddies). `tests19100/dissolve.js`
  (outside the repo).
* **Updates on the title (v1.100.1)** - `showUpdate()` puts a waiting
  version in straight away (`applyUpdate(null, true)`: `SKIP_WAITING`, then
  the reload on `controllerchange`) when the game has not started and no
  panel but the title is open; it saves nothing first, as nothing has
  changed. `sessionStorage['gg-auto-update']` keeps it to once every two
  minutes, so a version that will not take cannot keep reloading the page.
  While she is playing, the bar and the menu's Update button wait for her,
  as in v1.97.2. `tests19101/autoupdate.js` (outside the repo).
* **The magnet test (v1.101)** - `GG.Magnet` (`src/game/magnet.js`): a bar
  magnet on a string over a tray. Eight things (iron nail, steel paper
  clip, steel food tin, steel screw are magnetic; aluminium drinks can,
  kitchen foil, silver ring, wooden spoon are not); three a day
  (`GG.answerOrder('magnet-order', 8)`, at least one of each kind). The
  guess is picks it up or not; `magnetAt(R, t)` brings the magnet down to
  touch the thing (`lowOf(R)`, from its height `h`) and back up, and
  `liftAt(R, t)` lifts a magnetic one with it. Found like the other
  stations (thirty-first in `GG.STATIONS`, `stationStamp(30)`, out to
  1600 px). Seed-7 world: 1400,-100 (east of the house, in the orchard,
  369 px from the dissolving glass and 385 px from the ramp race), worked
  out at 945 garden frames. +1 a day's tries, +1 for all three right, +1
  for one question a day (seven). Card ids `mg-`, and on the `FREE` list.
  Sources in the file (Brookhaven National Laboratory; Oak National
  Academy; CIEC, University of York; University of Illinois Physics Van;
  Western Power Distribution). `tests19110/magnet.js` (outside the repo).
* **A smoother title, part three (v1.101.1)** - `GG.outerRing()` gets a
  title job of its own, just before the station finds; it used to be made
  inside the first outer-ring station's find (the cabbage test's), the
  slowest title frame. `tests19111/outerjob.js` (outside the repo).
* **The soak test (v1.102)** - `GG.Soak` (`src/game/soak.js`): a dropper of
  blue water over a saucer. Eight things (kitchen roll, cotton wool, tissue
  paper, felt, sponge soak it up; plastic bag, kitchen foil, waxed paper do
  not); three a day (`GG.answerOrder('soak-order', 8)`, at least one of
  each kind). The guess is soaks it up or the drops stay on top; three
  drops fall (`dropAt(R, i, t)`, landing on `topOf(R)`), and on an
  absorbent one each spreads into a wet patch (`patchAt`) while its bead
  sinks in (`beadAt`); on the rest the beads stay. Found like the other
  stations (thirty-second in `GG.STATIONS`, `stationStamp(31)`, out to
  1600 px). Seed-7 world: -140,-1460 (north of the house, in the forest,
  165 px from the colour detective), worked out at 975 garden frames. +1 a
  day's tries, +1 for all three right, +1 for one question a day (seven).
  Card ids `ab-`, and on the `FREE` list. Sources in the file (Oak
  National Academy; American Chemical Society, Inquiry in Action; Science
  Foundation Ireland). `tests19120/soak.js` (outside the repo).
* **Room for more (v1.102.1)** - `GG.stationStamp(n)` keeps one bit for
  each of the first n stations and puts `GG.spotRuns` above them all (it
  used to start the count at bit 16, sharing bits with stations 17 and up,
  and `1 << i` wraps from i = 32); plain doubles, exact to 2^53, so nothing
  is allocated each frame. Spots unchanged. `tests19121/stamp.js` (outside
  the repo).
* **The torch test (v1.103)** - `GG.Torch` (`src/game/torch.js`): a torch,
  a sheet in a holder and a white screen, in a little dark tent. Eight
  sheets (glass and cling film transparent; tissue, waxed and printer
  paper translucent; cardboard, wood and kitchen foil opaque); three a day
  (`GG.answerOrder('torch-order', 8)`, never all one kind). Three guesses:
  all of it clearly, some but blurry, none at all. `reachAt(R, t)` takes
  the beam to the sheet and, if any light gets through (`through(R)`: 1,
  0.4 or 0), on to the screen; `glowAt` is how bright the middle of the
  screen gets. Found like the other stations (thirty-third in
  `GG.STATIONS`, `stationStamp(32)`, out to 1600 px), and also kept clear
  of the logs and stones in `GG.Under` (its first spot had a log beside
  it, so the button there said LOOK). Seed-7 world: -660,-1320 (north-west
  of the house, in the meadow, 321 px from the bulb tester and 322 px
  from the helicopter drop), worked out at 1005 garden frames. +1 a day's
  tries, +1 for all three right, +1 for one question a day (seven). Card
  ids `lt-`, and on the `FREE` list. Sources in the file (Oak National
  Academy; Science Buddies). `tests19130/torch.js` (outside the repo).
* **A smaller game (v1.103.1)** - `GG.tableSpot(S, n, fbx, fby, all,
  under)` (`src/core/util.js`) is the place finder that the fifteen
  outer-ring stations (cabbage test to torch test) each had a copy of; `n`
  is the station's place in `GG.STATIONS` (it keeps clear of the `n`
  before it, which were its hand-written `olds` list), `fbx, fby` the
  fallback offset, `all` whether it looks out to 1600 px (ramp race on)
  and `under` whether it also keeps clear of `GG.Under` (torch test). Their
  unused `OKB`, `TALL`, `UNDER`, `LOWOK` and `FAR` went too. About 80 KB
  less; every station's spot the same (md5 of all 33 on seed 7).
* **Clearer spots far from the house (v1.103.2)** - `GG.houseBins(W)` only
  bins props within 1400 px of the house (in x and in y), but the outer
  ring reaches 1600 px, so `propsClear` saw nothing past 1400. `GG.houseBins(W,
  true)` bins them out to 1760 px (1600 plus the 140 px looked at), and
  `GG.tableSpot(..., wide)` uses it, with its own shared-answer lists
  (`ringW`, `outerW`). The soak test and the torch test use it (neither was
  out yet; the soak test moves 20 px, to -160,-1460 on seed 7); the ramp
  race, bulb tester, dissolving glass and magnet test keep their spots.
  `tests19132/widebins.js` (outside the repo).
* **The mirror puzzle (v1.104)** - `GG.Mirror` (`src/game/mirror.js`): a
  7 x 4 board with a torch at the left of one row, a star card, cardboard
  boxes and mirrors on stands that turn between / and \ on a tap (on the
  board, or the Turn mirror buttons). Nine puzzles (`LEVELS`), three each
  with one, two and three mirrors; each day one of each, easiest first
  (`GG.answerOrder('mirror-' + tier, 3)`). `trace(L, st)` follows the beam
  square by square (a quarter turn at each mirror: the same angle out as
  in) until it leaves the board, meets a box or lands on the star;
  `fewest(L, st)` is the fewest turns that light the star (every puzzle
  needs each of its mirrors turned once). Found with `GG.tableSpot(this,
  33, -300, -1180, true, true, true)`. Seed-7 world: -480,-1420 (north of
  the house, in the meadow, 161 px from the bulb tester and 206 px from
  the torch test), worked out at 1035 garden frames. +1 a day's puzzles,
  +1 when all three took the fewest turns, +1 for one question a day
  (seven). Card ids `rf-`, and on the `FREE` list. Sources in the file
  (Oak National Academy, two lessons). `tests19140/mirror.js` (outside the
  repo).
* **A smaller game, part two (v1.104.1)** - `GG.tableBase(T, o)`
  (`src/core/util.js`) gives a table the methods that all sixteen tables
  from the cabbage test on had word for word but for names: `peek`,
  `doneToday`, `canStart`, `busy`, `near`, `front`, `act`, `update` (the
  first-time hint), `question`, `collect`, `close`, `say`, `fit` and `loop`.
  `o` is `{ key, pre, hint, wait, qs, cw, ch }`; a table keeps any method of
  its own (the layer jar keeps its `doneToday`). Each file's now unused
  `REACH` and `HINT` went too. About 40 KB less.
  `tests19141/tablebase.js` (outside the repo).
* **Parts of a plant (v1.105)** - `GG.Parts` (`src/game/parts.js`): a big
  picture on a stand, the whole plant (roots in a cut-away pot of soil) on
  one side and its flower cut in half on the other. Eight jobs (`JOBS`),
  four on the whole plant (roots, stem, leaf, flower) and four in the
  close-up (petal, anther, stigma, ovary); each day three of them, with at
  least one of each kind (`GG.answerOrder('parts-order', 8)`). `partAt(x,
  y)` tries the small parts first (`TRY`) against hit ellipses (`AT`); a
  wrong tap names the part and what it does. Found with `GG.tableSpot(this,
  34, 300, 1180, 2, true, true)`: with the wide checks there was no clear
  spot within 1600 px, so `all === 2` also tries a far ring out to 1900 px
  (`GG.farRing()`, its own shared-answer list `farW`; `GG.houseBins(W,
  true)` now bins out to 2040 px). Seed-7 world: -1620,600 (west of the
  house, in the meadow near the foot of the mountains, 821 px from the spore
  prints), worked out at 1065 garden frames. +1 a day's three jobs, +1 when
  all three were found with the first tap, +1 for one question a day
  (seven). Card ids `pt-`, and on the `FREE` list. Sources in the file
  (Oak National Academy, three lessons). `tests19150/parts.js` (outside the
  repo).
* **A lighter one-file copy (v1.105.1)** - `tests/build.js` runs each script
  through `bare()` before it goes into `dist/index.html` and
  `dist/artifact.html`: comments, blank lines and the spaces at the start
  and end of lines go; strings, regular expressions and every line break where code was
  stay, so no statement changes. A file it cannot read stays as it is.
  5.25 MB down to 4.05 MB. The scripts the site serves keep their comments.
  Checked outside the repo: every script's tokens and syntax tree are the
  same before and after (acorn), and `tests19151/distsame.js` plays the same
  steps from the scripts and from both one-file pages (same frames, save and
  no errors).
* **The minibeast key (v1.106)** - `GG.BugKey` (`src/game/bugkey.js`): a big
  drawing of one minibeast under a magnifying glass, and beside it a
  classification key in five numbered couplets (`STEPS`, listed on the card
  from `LINES`): legs or no legs; 6, 8, 14 or more than 14 legs; one or two
  pairs of legs on each body part; a shell or not; a body of rings or not.
  It ends at insect, arachnid, crustacean, centipede, millipede, mollusc or
  annelid (`GROUPS`). Ten minibeasts (`BEASTS`, Bug Book names, drawn with
  the right number of legs in `DRAW`), each with its answers; each day three
  from three different families (`GG.answerOrder('bugkey-order', 10)`). The
  answers are buttons; a wrong one is struck out on the key and says what to
  look at again (`lookAgain`). Found with `GG.tableSpot(this, 35, -300,
  1180, 2, true, true)`. Seed-7 world: 1680,580 (east of the house, in the
  meadow at the edge of the Cherry Grove, 453 px from the ramp race), worked out at 1095 garden frames. +1 a
  day's three, +1 when there was no wrong answer, +1 for one question a day
  (seven). Card ids `mk-`, and on the `FREE` list. Sources in the file (ZSL
  Whipsnade Zoo, the Natural History Museum, the Australian Museum and the
  Missouri Department of Conservation). `tests19160/bugkey.js` (outside the
  repo).
* **Fewer sums each moment (v1.106.1)** - `GG.stationStamp(n)` (asked several
  times a frame by every table, through `spot()`) added up the readiness of
  the n tables before it each time. Now the sums for every n, and the powers
  of two, are made once a frame (`GG.frameNo`, counted in `loop()`) and kept;
  `GG.stampFresh()` forgets them (the title's `prefindStations` calls it
  round each look). A table that becomes ready partway through a frame is
  seen the next frame; a look again (`GG.spotRuns`) is seen at once. The
  tables' share of a frame's work (update, near, collect) went from about
  185 ms to 115 ms over 600 frames in `/tmp/stationcost.js` (outside the
  repo). `tests19161/stampcache.js` (outside the repo).
* **Groups in the Bug Book (v1.107)** - `src/data/buggroups.js`:
  `GG.BUG_GROUPS` (insects, arachnids, crustaceans, centipedes and
  millipedes, molluscs, annelid worms, other animals), `GG.bugGroup(def)`
  ('insect' unless listed in `GG.BUG_GROUP_NOT`) and `GG.bugGroupName(def)`
  (with ', a young one' for the caterpillars, nymphs and grubs in
  `GG.BUG_YOUNG`). 144 insects, 15 arachnids, 7 crustaceans, 4 myriapods,
  8 molluscs, 3 annelids and 9 others (springtails, the water bear, the
  horseshoe crab, the sea star, the urchin and the anemone). The Bug Book's
  grid has a row of group buttons (`Book.groupRow`, `#group-row`) with how
  many of each she has found; one shows just that group with what they have
  in common, and the book opens on All. Each bug's page has a Group tag.
  Sources in the file. `tests19170/buggroups.js` (outside the repo) also
  checks that nothing drawn as a spider, crab, snail or worm is left as an
  insect, and that the minibeast key agrees with the book.
* **A quicker Bug Book (v1.107.1)** - the Bug, Fish, Friends and Garden
  Books' grids make each thumbnail's canvas but paint it (`paintThumb`) only
  when an `IntersectionObserver` on the book's scrolling page
  (`#screen-book .body`, 240 px ahead) says it is in view or nearly
  (`lazyThumb`); a grid filled afresh stops watching the old ones
  (`lazyReset`). With no `IntersectionObserver` they are all painted at
  once, as before. In jsdom the Bug Book opened in about 20 ms instead of
  about 100 (270 the first time). `tests19171/lazythumbs.js` (outside the
  repo) checks that every thumbnail comes out exactly as before.
* **The shape race (v1.108)** - `GG.ShapeRace` (`src/game/shaperace.js`): two
  tall jars of water and lumps of modelling clay, the same amount each:
  `SHAPES` torpedo, ball, folded pancake and flat pancake, each with its fall
  time (1.7, 2.2, 2.9 and 3.8 s; the game's own model, not measured). Four
  `RACES`, each a shape in the left jar and one in the right; each day three
  of them (`GG.answerOrder('shaperace-order', 4)`). She says which reaches
  the bottom first, or both together (never right: `winner(R)` is 'L' or
  'R'); `lumpAt(shape, t)` drops each lump (a moment speeding up, then a
  steady speed; the flat pancake wobbles). Found with `GG.tableSpot(this,
  36, 300, -1180, 2, true, true)`. Seed-7 world: -1040,1480 (south-west of
  the house, in the meadow just south of the Cattail Marsh, 728 px from the
  density tower), worked out at 1125 garden frames. +1 a day's three, +1
  when all three were right, +1 for one question a day (seven). Card ids
  `sr-`, and on the `FREE` list. Sources in the file (Oak National Academy,
  two lessons). `tests19180/shaperace.js` (outside the repo).
* **Groups when you catch (v1.108.1)** - `GG.bugGroupA(def)` (in
  `buggroups.js`: 'an insect', 'a young insect', 'an arachnid' ..., or ''
  for the ones in no group) goes on the catch card of a minibeast caught for
  the first time (`UI.showCatch`: "new page in your Bug Book: it is an
  insect!"). In the Bug Book, a group button with every one found gets the
  class `full` and a star. `tests19181/catchgroup.js` (outside the repo).
* **Solid, liquid or gas? (v1.109)** - `GG.States` (`src/game/states.js`):
  a closed glass box and eleven `THINGS`, each a `kind` (lump, grains,
  liquid or gas) and a `state`: pebble, ice cube, sponge, sand and sugar
  (solids; sand and sugar pour but heap up, with a close-up of the grains),
  water, cooking oil, milk and honey (liquids; honey piles up for a moment
  before it settles flat), and the air in a balloon and the gas from fizzy
  water (gases, coloured on the card so she can see them, spreading to fill
  the whole box). Each day three (`order()`, from
  `GG.answerOrder('states-order', 11)`, never all three the same state).
  She puts each in the box (`lumpAt`, `heapAt`, `poured`/`moundAt`,
  `spreadAt`; the game's own picture, not measured), then says solid,
  liquid or gas. Found with `GG.tableSpot(this, 37, -1180, -300, 2, true,
  true)`. Seed-7 world: 1820,380 (east of the house, in the meadow at the
  edge of the Cherry Grove, 244 px from the minibeast key), worked out at
  1155 garden frames. +1 a day's three, +1 when all three were right, +1
  for one question a day (seven). Card ids `sg-`, and on the `FREE` list.
  Sources in the file (Oak National Academy, Curriculum Visions, Science
  Learning Hub, RSC, Wellcome Explorify). `tests19190/states.js` (outside
  the repo).
* **A smaller game, part three (v1.109.1)** - `GG.tableBase` (util.js) now
  also installs `at` (fourteen tables had it word for word), `answer` (the
  day's question; eighteen), `bind` (the card's close buttons, from
  `'screen-' + key`; eighteen) and `drawEntry` (the table's sprite and its
  glowing star; thirteen). Each file that had the very same text lost it,
  and its unused `PAY_Q`; the rest keep their own. dist 4154320 -> 4131316
  bytes. `tests19191/shared.js` (outside the repo).
* **The circuit detective (v1.110)** - `GG.Circuits` (`src/game/circuits.js`):
  a board with a battery, two wires with crocodile clips, a switch, and a
  bulb in a holder or a buzzer. Seven `FAULTS`, one thing wrong in each: a
  loose wire, both wires on the same end of the battery, the switch open,
  the buzzer the wrong way round, a clip on the holder's plastic, no
  battery, a broken bulb. Each day three
  (`GG.answerOrder('circuits-order', 7)`); `choices(F)` offers the right
  fix and two that do not help (none for a part the circuit lacks); a wrong
  one says why and is greyed, and only a first try counts as right. `board`
  draws it `f` of the way from broken to fixed. The near rings had no room
  left, so `GG.tableSpot(this, 38, 1180, -300, 3, true, 2)`: `all` 3 also
  looks in `GG.fartherRing()` (1900 to 2600 px, inside the world's edges,
  answers kept as `farW2`), and `wide` 2 bins props out to 2740 px
  (`GG.houseBins`). Seed-7 world: 1800,700 (east of the house, in the meadow
  between the Cherry Grove and Shell Beach, 170 px from the minibeast key),
  worked out at 1185 garden frames. +1 a day's three, +1 when all three
  were found at the first try, +1 for one question a day (seven). Card ids
  `cd-`, and on the `FREE` list. Sources in the file (Oak National Academy,
  two lessons; UK Power Networks; Science Buddies).
  `tests19200/circuits.js` (outside the repo).
* **A smoother title, part four (v1.110.1)** - what `GG.tableSpot` asks
  about a spot (apart from how near it is to the other things to do) is now
  `GG.spotStillFn(W, wide)`, word for word, and `GG.warmSpots(W, n)` works
  the answers out on the title for the widest searches (`ringW`, `outerW`,
  `farW`), 400 spots a frame, after their own frames for `GG.farRing`,
  `GG.fartherRing` and `GG.houseBins(W, true)` / `(W, 2)` (main.js
  `WARM_CACHES`). `gridRing` makes the far rings by sorting one number per
  spot (distance squared, dx, dy), then puts spots the same distance apart
  in Math.hypot's order, so the lists are exactly the old ones; the
  further ring took about 20 ms to make, now a few. Spots unchanged (md5
  6bc8e911... for all 39 on seed 7). `tests19201/titlewarm.js` (outside
  the repo).
* **The lever lift (v1.111)** - `GG.Lever` (`src/game/lever.js`): a plank
  10 steps long on a pivot block that slides from step 2 to step 6 (from
  the load's end); her push (`PUSH` 10) on the far end is always the same.
  Five `LOADS` (watering can, big pumpkin, sack of compost, big stone, log;
  weights 6, 9, 14, 20, 35, the game's own), each day three
  (`GG.answerOrder('lever-order', 5)`). `lifts(L, p)`: push x (10 - p) >=
  weight x p; `best(L)`: the furthest step that still lifts (6, 5, 4, 3, 2).
  `tiltAt` swings the plank from resting (`restTilt`, the load down) to
  pushed right down (`downTilt`), or only strains; `rise(p)` grows the
  further the pivot is from the load (what you gain in force, you lose in
  distance), shown with a flag on a measuring stick. A load is done when
  pushed at its best step; right when found in two pushes or fewer.
  `GG.tableSpot(this, 39, -1180, 300, 3, true, 2)`. Seed-7 world: 1920,520
  (east of the house, in the meadow at the edge of the Cherry Grove, 172 px
  from solid, liquid or gas), worked out at 1215 garden frames. +1 a day's
  three, +1 when all three were found in two pushes or fewer, +1 for one
  question a day (seven). Card ids `lv-`, and on the `FREE` list. Sources in
  the file (Oak National Academy; Science Buddies).
  `tests19210/lever.js` (outside the repo).
* **Tries remembered (v1.111.1)** - `GG.tableBase` adds `pendGet(id)`,
  `pendSet(id, n, k)` and `pendClear()`: the tries on the puzzle she is part
  way through today, kept in the table's save as `pend` { day, id, n, k }.
  The minibeast key and plant parts keep their wrong answers, the circuit
  detective its tried fixes (`restoreTried`), and the lever lift its pushes,
  highest rise and pivot step; each clears it when the puzzle is done, and
  another day's is ignored. `tests19211/remember.js` (outside the repo).
* **The gear train (v1.112)** - `GG.Gears` (`src/game/gears.js`): gears in
  a row on a board, a handle on the first. Seven `PUZZLES` (teeth per gear,
  `ask` 'dir' or 'turns', `opts`, `right`): two, three and four in a row
  (which way the last turns) and 40 to 20, 40 to 10, 20 to 40 and 30 to 30
  (how far the second goes round). `answerOf(P)` works each answer out from
  the teeth, and `angles(P, a)` turns each gear the other way to the one
  before by the ratio of their teeth, its teeth in the other's gaps; a
  gear's radius is 2.5 px a tooth (`layout`). Each day three
  (`GG.answerOrder('gears-order', 7)`, never all of one kind); she answers,
  then the handle goes round once in 3 s with each gear's turns counted.
  `GG.tableSpot(this, 40, 300, 1180, 3, true, 2)`. Seed-7 world: 2000,340
  (east of the house, in the meadow at the edge of the woods by the Cherry
  Grove, 184 px from solid, liquid or gas), worked out at 1245 garden
  frames. +1 a day's three, +1 when all three were right, +1 for one
  question a day (seven). Card ids `gr-`, and on the `FREE` list. Sources in
  the file (Oak National Academy; Explain that Stuff).
  `tests19220/gears.js` (outside the repo).
* **Notebook topics (v1.112.1)** - `GG.Notebook.TOPICS` lists seven topics
  (plants and fungi, animals, materials, weather and ice, forces and
  magnets, light and sound, electricity), each with its stations; a station
  in none of them goes in a last group, 'More things to find out'.
  `groups(P)` gives the topics in order, each with her pages (in garden
  order) and how many pages it has in all, leaving out topics she has no
  pages in yet. `#nb-list` now holds one `li.topic` per topic, with a
  `.topic-head` (name, 'n of m pages') and a `ul.pages` of the old page
  items (`li.page`). `tests19221/topics.js` (outside the repo).
* **The pulley lift (v1.113)** - `GG.Pulley` (`src/game/pulley.js`): a
  frame with a beam, a crate of flowerpots (`LOAD` 40 N lifted by hand) and
  a rope with a force meter. Six `PUZZLES` (pulleys, `ask` 'dir', 'force'
  or 'rope', `opts`, `right`): with one pulley which way to pull and how
  hard, with two and four how hard and how much rope for one metre of lift.
  `answerOf(P)` and `pullOf(P)` work each answer out from the number of
  strands holding the crate; `layout(P)` places the strands, the wheels
  (over each one on the beam, under each one on the block that goes up with
  the crate) and the free end. Each day three (`GG.answerOrder('pulley-
  order', 6)`, never all asking the same thing); she answers, then pulls for
  3 s: the crate rises a metre by a metre stick, the meter shows the pull,
  and a coloured tag comes over the wheel for every metre of rope.
  `GG.tableSpot(this, 41, -300, 1180, 3, true, 2)`. Seed-7 world: 1880,840
  (east of the house, at the edge of the meadow by Shell Beach, 161 px from
  the circuit detective), worked out at 1275 garden frames. +1 a day's
  three, +1 when all three were right, +1 for one question a day (seven).
  Card ids `pu-`, on the `FREE` list, and in the notebook's forces and
  magnets topic. Sources in the file (Oak National Academy; Explain that
  Stuff). `tests19230/pulley.js` (outside the repo).
* **Quiz variety (v1.113.1)** - `GG.Quiz.today()` walks the day's own
  order (`GG.answerOrder('quiz', n)`) three times: first taking only
  questions from a new table and a new notebook topic
  (`GG.Notebook.topicOf`), then from a new table, then any; questions she
  has already answered today are kept first, so an update part way through
  a day does not change her quiz. It reads the save with `peek()`, so
  opening the notebook still saves nothing. The new-page note names the
  page's topic. `tests19231/quizmix.js` (outside the repo).
* **Can it change back? (v1.114)** - `GG.Changes` (`src/game/changes.js`):
  seven `CHANGES` (`rev` true or false, `what`, `did`, `back` for the ones
  that can be undone, `says`): an ice cube melting, salt dissolving, sand
  mixed into water and water evaporating from a pan (freezing, evaporating,
  sieving and condensing undo them), and paper burning, a nail rusting and
  vinegar on bicarbonate of soda (new materials). Each day four
  (`GG.answerOrder('changes-order', 7)`, two of each kind); she sees the
  before and after, says yes or no, then for 3 s watches it change back
  (`back()`) or a cross over the arrow. `GG.tableSpot(this, 42, 300, -1180,
  3, true, 2)`. Seed-7 world: -1520,1440 (south-west of the house, in the
  meadow just south of the Cattail Marsh, 482 px from the shape race),
  worked out at 1305 garden frames. +1 a day's four, +1 when all four were
  right, +1 for one question a day (seven). Card ids `cn-`, on the `FREE`
  list, and in the notebook's materials topic. Sources in the file (Oak
  National Academy; Royal Society of Chemistry). `tests19240/changes.js`
  (outside the repo).
* **A smaller game, part four (v1.114.1)** - `main.js` no longer names
  each thing to do near the house. Where it used to say, for each of the
  43, `update`, a tap on it, the five lines that check she is near it, its
  `act`, `promptOf` and `labelOf`, `collect`, `drawEntry` and `init`, it now
  loops over `GG.STATIONS` in order: the first table whose `near(P)` answers
  (with the same checks on what else has the moment, a busy friend, a bug
  to catch or the fruit she was asked for) is `tableAt` / `tableK`;
  `GG.tableTapped(x, y)` (util.js) finds the first one a tap lands on; and
  `init` sets each table's `_entry.tbl`, so `drawWorld` draws any of them
  with `d.tbl.drawEntry`. main.js went from 196.6 KB to 132.7 KB. A new
  table now needs no lines in main.js at all, only its name at the end of
  `GG.STATIONS` (with its script, card, compass name, notebook facts and
  `FREE` entry as before). `tests19241/oneloop.js`
  (outside the repo).
* **Which animal group? (v1.115)** - `GG.AnimalGroups`
  (`src/game/animalgroups.js`): a chart of the five `GROUPS` of vertebrates
  (fish, amphibian, reptile, bird, mammal, each with what to look for) and
  18 `ANIMALS` drawn from the game's own books (`GG.FISH_BY_ID` with
  `GG.drawAny`, `GG.ANIMAL_BY_ID` with `GG.AnimalArt` and `GG.animalFit`),
  among them the tricky ones: the bat, the otter, the axolotl and the
  snakes. Each day four, each from a different group
  (`GG.answerOrder('animalgroups-order', n)`); she picks a group, and the
  right row lights up with the group's full line. `GG.tableSpot(this, 43,
  -300, -1180, 3, true, 2)`. Seed-7 world: -1420,1580 (south-west of the
  house, in the meadow south of the Cattail Marsh, near the change-back
  table), worked out at 1335 garden frames. +1 a day's four, +1 when all
  four were right, +1 for one question a day (seven). Card ids `ag-`, on
  the `FREE` list, and in the notebook's animals topic; it needed no lines
  in main.js. Sources in the file (Oak National Academy; Oxford University
  Museum of Natural History; US National Park Service).
  `tests19250/animalgroups.js` (outside the repo).
* **Bigger words on the newest tables (v1.115.1)** - a card's picture is
  600 px wide but shown about 350 px wide on a phone, so 13 px words came
  out at about 8 px. The animal groups chart (names 19 px, what to look
  for 16 px, shorter), the change-back table (panel titles 18 px, labels
  16 px with a width cap), the pulley lift (each reading now a 16 px name
  over a 21 px value) and the gear train (16 to 17 px) were made bigger;
  the drawings are unchanged. Long animal names drop to 17 px when they
  would not fit.
* **The planet line-up (v1.116)** - `GG.Planets` (`src/game/planets.js`):
  a model of the solar system, the Sun at the left and eight places in a
  row (`slotX`, sizes `radius` = 6 + 6 x the square root of the width, not
  to scale), with a strip under it drawn to scale (`stripX`, Neptune at
  30.18 times the Earth's distance). The Earth is always in its place;
  each day four of the other seven `POOL` planets come up
  (`GG.answerOrder('planets-order', 7)`), she picks a place, 1st to 8th
  (3rd is the Earth's and cannot be picked), and the planet glides into
  its real place with a fact. `GG.tableSpot(this, 44, 1180, -300, 3, true,
  2)`. Seed-7 world: -1680,1480 (south-west of the house, just west of the
  change-back table), worked out at 1365 garden frames. +1 a day's four, +1
  when all four were right, +1 for one question a day (seven). Card ids
  `pl-`, on the `FREE` list, in a new notebook topic, Earth and space.
  Sources in the file (Oak National Academy; NASA Science; NASA's
  Planetary Fact Sheet). `tests19260/planets.js` (outside the repo).
* **Bigger words on the older tables (v1.116.1)** - the row of tags along
  the top of 17 older cards (bulb, chroma, circuits, dissolve, heli, lever,
  magnet, mirror, pendulum, pepper, ramp, shaperace, soak, states, tele,
  torch, tub) went from 12 or 13 px to 16 px, each name with a maxWidth so
  it stays clear of its tick; the nine tables with three 128 px tags
  (bulb, chroma, dissolve, magnet, mirror, ramp, soak, torch, tub) now use
  three 184 px tags at 104 + 196 i, like the shape race, so long names
  such as "Egg in salt water" fit; the balloon's four tags went to 14 px in
  boxes 52 px wide. The one-line caption at bulb, chroma, dissolve, ramp,
  tub and torch (centred at 300, maxWidth 560) and at magnet and soak
  (centred at 260, maxWidth 480) went from 14 to 16 px.
* **The shadow puppet (v1.117)** - `GG.Puppet` (`src/game/puppet.js`): a
  torch, a card hare on a stick and a screen (its surface at `WX` 530). Six
  `TRIES` (puppet nearer or further, torch nearer or further, turned round,
  tracing paper), two of each answer, three a day
  (`GG.answerOrder('puppet-order', 6)`); she says bigger, smaller or the
  same size, then `pose(T, f)` slides the torch or puppet, turns it or
  fades it to paper while the shadow is drawn live at `scaleAt(tx, px)` =
  (WX - tx) / (px - tx) times the hare, clipped to the lit patch. The
  shadow has no painted eye; the turned hare's back has none either.
  `GG.tableSpot(this, 45, -1180, 300, 3, true, 2)`. Seed-7 world: 2260,0
  (east of the house, in the woods past the gear train), worked out at
  1395 garden frames. +1 a day's three, +1 when all three were right, +1
  for one question a day (seven). Card ids `pz-`, on the `FREE` list, in
  the notebook's light and sound topic. Sources in the file (Oak National
  Academy, "How shadows form" and "Shadow size: review").
  `tests19270/puppet.js` (outside the repo).
* **Bigger words, part three (v1.117.1)** - the last small canvas labels on
  the tables, found by measuring every fillText in the station tests: the
  plant parts game (headings 15 px, part names 14 px, jobs 15 px), the
  density tower (names and places 14 px, the hint 15 px), the circuit
  detective (switch and battery 15 px), the solid, liquid or gas close-up
  (15 px), the soil jar (buckets 15 px, scale 12 px), the bottle band
  (notes 15 px), the cabbage scale (15 px), the mirror letters (15 px) and
  the minibeast key's bottom row (14 px with a maxWidth).
* **The washing line (v1.118)** - `GG.Washing` (`src/game/washing.js`): two
  wet cloths on a line. Four `RACES` (sun or shade, breeze or fence, flat
  or bunched, just the same), each with two ways of hanging a cloth and a
  speed; which side `a` goes on is shuffled daily (`aLeft`), three races a
  day. She says left, right or both together; then `wet(C, t)` fades each
  cloth from soaking to dry over `DRY / speed` seconds (`DRY` 2.2), with
  drips, wisps and a bar. `GG.tableSpot(this, 46, 1180, 300, 3, true, 2)`.
  Seed-7 world: 2140,740 (east of the house, by Shell Beach, past the
  pulley lift), worked out at 1425 garden frames. +1 a day's three, +1
  when all three were right, +1 for one question a day (seven). Card ids
  `wl-`, on the `FREE` list, in the notebook's materials topic. Sources in
  the file (Oak National Academy; NSTA, Science and Children; New Zealand
  Council for Educational Research). `tests19280/washing.js` (outside the
  repo).
* **Less memory, part five (v1.118.1)** - every table in `GG.STATIONS` has
  its `sprite()` wrapped on init (`GG.wrapSprite`) so it notes the frame
  it was last asked for (`_sprF`). `GG.spriteSweep()`, called from the
  garden loop after the tables' updates, looks once every 120 frames and
  lets go of the picture of any table not drawn for `GG.SPRITE_IDLE` (1800)
  frames (`GG.dropSprite`: each canvas shrunk to 1 by 1, then `_spr` null,
  or `{}` for the tables that keep a picture per key, like the stash's day
  and night ones). With seed 7, walking past every table held 4.7 MB of
  pictures; after a minute at the house only the few on screen are held.
  The pictures are painted again the same. `tests19281/spritesweep.js`
  (outside the repo).
* **Circuit symbols (v1.119)** - `GG.Symbols` (`src/game/symbols.js`):
  seven `PARTS` (cell, battery, bulb, buzzer, motor, open and closed
  switch), each drawn by `drawSymbol` on squared paper (the cell a long thin
  and a short thick line, the battery two cells, the bulb a circle with a
  cross, the buzzer a half circle, the motor a circle with an M, the switch
  a hinged lever) and by `drawReal` as the part itself in a tray. Four a
  day (`GG.answerOrder('symbols-order', 7)`); she picks from all seven
  names. `GG.tableSpot(this, 47, -300, 1180, 3, true, 2)`. Seed-7 world:
  -1840,1360 (south-west of the house, past the planet line-up), worked
  out at 1455 garden frames. +1 a day's four, +1 when all four were right,
  +1 for one question a day (seven). Card ids `sy-`, on the `FREE` list,
  in the notebook's electricity topic. Sources in the file (Oak National
  Academy; IET Education; Rapid Electronics' guide to BS EN 60617; Doc
  Brown). `tests19290/symbols.js` (outside the repo).
* **A smaller game, part five (v1.119.1)** - `GG.pickTable(T, o)` (util.js,
  after `GG.tableBase`) gives the tables that ask about one thing at a time
  from a row of buttons their `data`, `got`, `next`, `score`, `open`,
  `still`, `guess`, `tell`, `finished`, `finish`, `render`,
  `renderButtons` and `init`. Each table passes only its own parts: `key`,
  `pre`, `per`, `order`, `qs`, `facts`, `right(S)`, `choices(S)` (`{ id,
  label, off }`), the lines `ask(n, S)`, `run`, `more`, `rest`, `done(n,
  pay)` and `note(D, qn)`, and `next` (its old name for `next()`, such as
  `nextAnimal`, kept as an alias). The animal groups, planet line-up,
  shadow puppet, washing line and circuit symbols use it; their files are
  about 5 KB smaller each and dist 16 KB smaller. `tests19291/picksame.js`
  (outside the repo) plays four days at each of the five on the old and
  new builds and compares every word, button and save: the same.
* **Louder or quieter? (v1.120)** - `GG.Loudness` (`src/game/loudness.js`),
  built on `GG.pickTable`: a drum on a stand and a sound meter on a tripod.
  Six `TRIES` (meter further, meter nearer, hit harder, tapped gently, a
  cardboard box over the drum, a red stick), three a day and never all with
  the same answer; she picks louder, quieter or just the same. The meter's
  bar is `level(h, m, box)`, falling with distance from the drum and to
  0.45 under the box, with a dashed line at the level before. Rings of sound
  spread from each beat. `GG.tableSpot(this, 48, 300, -1180, 3, true, 2)`.
  Seed-7 world: -1980,1280 (south-west of the house, past the circuit
  symbols), worked out at 1485 garden frames. +1 a day's three, +1 when all
  three were right, +1 for one question a day (seven). Card ids `ld-`, on
  the `FREE` list, in the notebook's light and sound topic. Sources in the
  file (Oak National Academy). `tests19300/loudness.js` (outside the repo).
* **A smaller game, part six (v1.120.1)** - nine more tables moved onto
  `GG.pickTable`: the ramp race, magnet, torch, soak, dissolve, bulb,
  chroma, tub and cup telephone. `pickTable` takes three more options for
  them: `yes` and `no` (the start of what it says after a try; default
  'Right! ' and 'Not quite. '; these nine say 'Just as you said! ' and
  'Not what you said. ') and `qkey` (the `GG.answerOrder` key before a
  question's id; default `key + '-q-'`, the cup telephone's is 'tele-').
  The converter is `conv6/conv.js` (outside the repo, using acorn); dist is
  about 39 KB smaller. `tests19310/picksame6.js` (outside the repo) plays
  four days at each of the nine on the old and new builds and compares
  every word, button and save: the same.
* **Separating mixtures (v1.121)** - `GG.Separate` (`src/game/separate.js`),
  built on `GG.pickTable`: eight `MIXES` (soil and stones, pebbles in water:
  sieve; sand in water, muddy water: filter paper; salt water, sugar water:
  evaporating; iron filings in sand, steel paper clips in rice: magnet),
  three a day, each with a different best way; she picks from the four
  `WAYS`. The card pours the jug into the best way and shows it working
  (`drawWay`): the sieve keeping the stones, the filter paper keeping the
  sand while water drips into a beaker, the water going from a dish by a
  sunny window and crystals appearing, the magnet lifting the iron or the
  clips. Grains are placed by `rnd(i)`, so every frame is the same.
  `GG.tableSpot(this, 49, -1180, -300, 3, true, 2)`. Seed-7 world: 2300,640
  (east of the house, past the washing line), worked out at 1515 garden
  frames. +1 a day's three, +1 when all three were right, +1 for one
  question a day (seven). Card ids `sx-`, on the `FREE` list, in the
  notebook's materials topic. Sources in the file (Oak National Academy).
  `tests19320/separate.js` (outside the repo).
* **A smaller game, part seven (v1.121.1)** - the pulley lift, gear train,
  change-back table and pepper dish moved onto `GG.pickTable` too. Two more
  options: a button from `choices(S)` may carry its own class (`cls`, such
  as 'half' for two buttons side by side), and `run` may be a function of
  the thing being tried (the change-back table says 'Changing it back' or
  'Trying to change it back'). The converter is `conv7/conv.js` (outside the
  repo); dist is about 17 KB smaller. `tests19330/picksame7.js` (outside the
  repo) plays four days at each of the four on the old and new builds and
  compares every word, button and save: the same.
* **The water cycle (v1.122)** - `GG.WaterCycle` (`src/game/watercycle.js`),
  built on `GG.pickTable`: a model of a mountain, a river, a path with a
  puddle and the sea. Six `MOMENTS` (the sea in the sun and a drying
  puddle: evaporation; a cloud forming and a cloud growing over the sea:
  condensation; rain on the hills and snow on the mountain: precipitation),
  three a day, one of each; she picks from the three `NAMES`. Before, a
  dashed ring shows where to look; then the moment plays: vapour rising,
  specks drawn into a cloud, rain or snow falling (the mountain's snowy
  top grows). `GG.tableSpot(this, 50, -300, -1180, 3, true, 2)`. Seed-7
  world: -1820,1560 (south-west of the house, past the planet line-up),
  worked out at 1545 garden frames. +1 a day's three, +1 when all three
  were right, +1 for one question a day (seven). Card ids `wc-`, on the
  `FREE` list, in the notebook's weather topic. Sources in the file (Oak
  National Academy; NOAA SciJinks). `tests19340/watercycle.js` (outside the
  repo).
* **Bigger words, part four (v1.122.1)** - css only: every card's words
  line (`#xx-say`) 15px to 16px (the bubble ones, 13px to 14px; the Moon
  diary's 14px to 15px), each question (`#xx-pick .q`) 14px to 15px, and
  each list of facts (`#xx-facts`) 13px to 15px.
* **Skeletons (v1.123)** - `GG.Skeleton` (`src/game/skeleton.js`), built on
  `GG.pickTable`: a light box. Ten `PUZZLES` of two kinds: four `body` ones
  (brain: skull; heart, lungs: rib cage; spinal cord: spine), with the
  organ lit on an X-ray of a human skeleton and the right bones glowing
  after; six `animal` ones (snake, robin: a skeleton inside; beetle, ant: a
  hard outside; earthworm, jellyfish: no bones, filled with fluid), with an
  X-ray sliding across the animal. `choices(P)` gives each kind its own
  three buttons. Three a day, both kinds, all different answers. It is the
  first table to pass `all` 4 to `GG.tableSpot`: within 2600 px the
  meadows, gardens, orchards and woods were full, so a table passing 4 also
  takes the hills and the Spruce Taiga (`TB_OKB4`, via `GG.spotStillFn(W,
  wide, okb)`), from 1900 px (`farW2b`) and on to 3400 px
  (`GG.farthestRing`, `farW3`), at least 240 px inside the world's edges.
  The wide props bins now reach 3540 px; nearer spots ask only about props
  within 80 px, so every older table stays where it was. Seed-7 world:
  -20,-1900 (north of the house, in the Spruce Taiga), worked out at 1575
  garden frames. +1 a day's three, +1 when all three were right, +1 for one
  question a day (seven). Card ids `xr-`, on the `FREE` list, in the
  notebook's animals topic. Sources in the file (Oak National Academy;
  Smithsonian). `tests19350/skeleton.js` (outside the repo).
* **Where to find things (v1.123.1)** - `GG.Today.rows()` gives each row
  its `place` (`placeOf`: the map's `W.placeName` there, as 'in the Spruce
  Taiga', 'on Shell Beach' or 'in Bird Town'), and the list adds it to a
  waiting row's direction when it is 400 px or more away.
  `tests19351/todayplace.js` (outside the repo).
* **Go there (v1.124.0)** - a waiting row in Things to do today that is
  80 px or more away gets a Go button. `GG.Today.guideTo(k)` walks there in
  legs of up to about 420 px with `Input.walkTo`, ending at the station's
  `front()`; `goStep` runs first in each tick, pauses while a panel is open,
  and stops on the stick, a key, a tap or a jump in frames (going indoors).
  After two legs with no progress it stops and says so.
  `tests19360/gothere.js` (outside the repo).
* **Finding the way (v1.124.1)** - `GG.Today.route(sx, sy, tx, ty)` works
  out the whole walk first: A* over 24 px squares of the garden (open if
  `World.blocked` is clear at the middle, radius 13, at most 40000 squares
  looked at), pulled tight into straight legs, so the Go button crosses the
  stream upstream, where it can be waded, instead of walking at the river. Each leg is then walked with
  `Input.walkTo`; a leg that ends short makes it look again once. From the
  house every one of the 52 things to do is reached (it was 48), and no
  route takes more than about 15 ms. `tests19370/gosweep.js` (outside the
  repo).
* **Tables come first (v1.124.2)** - `GG.tableNear(P)` (util.js) is the
  first table she is standing at. In deep snow a snowman drift
  (`GG.Snow.near`) can lie within reach of a table, and drifts come before
  tables in main.js, so the table's button could not be had (on the
  harness's seed-7 world: the blubber glove, the sink or float tub and the
  changes table; later the spinning globe too). On about one winter day in
  seven the ice-pond peek (`GG.IcePond.near`) did the same at the moss
  table. A drift gives way when she stands at a table, unless she tapped
  the drift, and so does the ice. `tests19540/driftblock.js` and
  `tests19540/buttonsweep.js` (outside the repo, `DAY=` a day): none taken.
* **Fossils (v1.125.0)** - `src/game/fossil.js` (`GG.Fossil`, on
  `GG.pickTable`): twelve fossils on a stone slab, three a day. Eight ask
  which living thing today each is related to (ammonite, belemnite,
  trilobite, fossil sea urchin, sea lily, shark tooth, fern, Devil's
  toenail), with three choices each, and a brush sweeps across to show the
  living relative; one a day of the other four (dinosaur footprint,
  burrows, dinosaur bone, insect in amber) asks whether it is part of the
  body or a sign it left behind. Second table to pass `all` 4: seed-7 world
  160,-1900, in the Spruce Taiga beside the skeleton table, worked out at
  1605 garden frames. +1 a day's three, +1 when all three were right, +1 for
  one question a day (seven). Card ids `fo-`, in the notebook's Earth and
  space topic. Sources in the file (Oak National Academy; Natural History
  Museum; British Geological Survey; American Museum of Natural History;
  BBC Countryfile). `tests19380/fossil.js` (outside the repo).
* **A shorter list (v1.125.1)** - Things to do today shows its first ten
  rows (waiting first, nearest first) and folds the rest (`li.folded`)
  behind `#td-more`, Show all / Show only the nearest 10, remembered while
  the game is open (`GG.Today._all`). A list of twelve or fewer shows whole.
  `tests19390/shortlist.js` (outside the repo).
* **What do plants need? (v1.126.0)** - `src/game/plantneeds.js`
  (`GG.PlantNeeds`, on `GG.pickTable`): eight plant tests, three a day with
  three different answers. Each plant is kept without light, water or
  warmth, or with all three (two tests for each), and she says how it will
  look: green and strong, tall and yellow, dry and droopy, or stopped
  growing. A calendar runs through the days while the plant changes.
  Seed-7 world -220,-1900, in the Spruce Taiga beside the skeleton table,
  worked out at 1635 garden frames. +1 a day's three, +1 when all three were
  right, +1 for one question a day (seven). Card ids `pn-`, in the
  notebook's plants topic. Sources in the file (Oak National Academy).
  `tests19400/plantneeds.js` (outside the repo).
* **Go there from the map (v1.126.1)** - a tap on `#minimap` within 26
  (in the map's 640 by 480) of a waiting thing to do's teal dot
  (`GG.Today.atMap`) closes the Garden Menu and walks her there with
  `guideTo`. `guideTo` now says no, with a toast, anywhere but out in the
  garden (`GG.debugScene()`). `tests19410/mapgo.js` (outside the repo).
* **Where does it live? (v1.127.0)** - `src/game/wherelive.js`
  (`GG.WhereLive`, on `GG.pickTable`): ten animals, three a day. Six ask
  which habitat each lives in (camel, polar bear, clownfish, squirrel,
  iguana, crab; desert, the Arctic, a coral reef, a woodland, a rainforest,
  the sea shore), and the habitat fills in round it; one a day of the other
  four (hedgehog, turtle, stick insect, bee) asks how it keeps itself safe.
  Seed-7 world -680,-1860, in the Spruce Taiga west of the plant test,
  worked out at 1665 garden frames. +1 a day's three, +1 when all three were
  right, +1 for one question a day (seven). Card ids `hw-`, in the
  notebook's animals topic. Sources in the file (Oak National Academy; San
  Diego Zoo Wildlife Alliance; Two Oceans Aquarium).
  `tests19420/wherelive.js` (outside the repo).
* **A smaller game, part eight (v1.127.1)** - the lines of every
  changelog entry before 1.100 moved out of `src/data/changelog.js` into
  `HISTORY.md` (180 entries, 551 lines; the entries keep their version and
  title, with `lines: []`, so the What's new card still counts and lists
  them). The single-file build is about 105 KB smaller.
* **Alive, dead or never alive? (v1.128.0)** - `src/game/living.js`
  (`GG.Living`, on `GG.pickTable`, save key and card `livingthings`):
  eleven things (four alive, three dead, four never alive), three a day,
  one for each box, and each slides into its box. Seed-7 world
  -1280,-1520, at the edge of the Spruce Taiga, worked out at 1695 garden
  frames. +1 a day's three, +1 when all three were right, +1 for one
  question a day (seven). Card ids `al-`, in the notebook's animals topic.
  Sources in the file (Oak National Academy). `tests19430/living.js`
  (outside the repo).
* **Finding the way, part two (v1.128.1)** - `GG.Today.route` also needs
  the point halfway between two squares to be open (`between`, remembered
  in a `Map`), so a thin snag between two open squares no longer strands
  her (one by the stream stopped walks from the tundra). Worst route about
  30 ms. `tests19370/gosweep.js` with `SX`/`SY` (a start in a rock moves to
  the nearest open spot), from the house, the tundra, the desert and the
  beach (outside the repo).
* **Reading the scales (v1.129.0)** - `src/game/scales.js` (`GG.Scales`, on
  `GG.pickTable`, save key and card `scales`): fifteen readings, five on a
  ruler (two not starting at 0, one on a snapped ruler, two in
  millimetres), five on a thermometer (marks worth 1, 2 or 5 degrees, one
  below zero) and five on a force meter (marks worth 1, 2 or 5 newtons,
  with a close-up of the pointer). Three a day, one on each; the buttons
  come in each reading's own order (`answerOrder('scales-opt-' + id)`),
  and once chosen the marks are counted out in steps from the nearest
  number (`steps`). Seed-7 world 920,-1800, in the Spruce Taiga, worked
  out at 1725 garden frames. +1 a day's three, +1 when all three were
  right, +1 for one question a day (nine). Card ids `rs-`, in the
  notebook's forces and magnets topic. Sources in the file (Oak National
  Academy). `tests19440/scales.js` (outside the repo).
* **A smaller game, part nine (v1.129.1)** - `tests/build.js`: `bare()` now
  also drops the spaces inside a line, keeping one only between two word
  characters, between two `+`, two `-` or two `/`, between a digit and a
  dot, and before a comment. dist/artifact.html 4.37 MB to 3.88 MB.
  `tests19450/tokens.js` (outside the repo) tokenises every script with
  acorn, the old way and the new, and finds the same tokens on the same
  lines; `tests19151/distsame.js` still plays the same.
* **Helping or harming? (v1.130.0)** - `src/game/nature.js` (`GG.Nature`,
  on `GG.pickTable`, save key and card `nature`): ten cards (five that help
  nature: planting trees, a bat box, a pond, a meadow, picking up rubbish;
  five that harm it: felling a forest, car exhaust, a smoky chimney, a bag
  used once, litter), three a day with both trays among them, and each
  slides into its tray. Seed-7 world 1100,-1760, in the Spruce Taiga,
  worked out at 1755 garden frames. +1 a day's three, +1 when all three
  were right, +1 for one question a day (eight). Card ids `hn-`, in the
  notebook's animals topic. Sources in the file (Oak National Academy,
  living things and the environment). `tests19460/nature.js` (outside the
  repo).
* **Finding the way, part three (v1.130.1)** - `GG.Today.route` keeps the
  open squares and the ways between them (`_known`: a `Uint8Array` of
  squares and one of four ways per square, in place of a `Map`) for the
  next route, until `W.gridN`, `W.solids.length` or the yard's list
  changes; and `clear()` looks at every sixteenth point along a line first,
  then the eighths and so on (the same points, so the same answer). Over
  232 routes from four places, the same routes; mean 6.4 ms to 1.7 ms (1.2
  ms the second time), worst 80 ms to 14 ms. `tests19470/routefast.js`
  (outside the repo, `OLD=` the build before).
* **Day and night (v1.131.0)** - `src/game/daynight.js` (`GG.DayNight`, on
  `GG.pickTable`, save key and card `daynight`): a lamp and a globe seen
  from above the North Pole (lit half towards the lamp, an arrow showing
  it spins anticlockwise), with a flag at one of ten angles (three night,
  two morning, three midday, two evening, each its own colour). Three a
  day, three different times of day; four buttons. Then the globe spins
  once and a window shows the sky there (east on the left). Seed-7 world
  1480,-1540, in the Spruce Taiga, worked out at 1785 garden frames. +1 a
  day's three, +1 when all three were right, +1 for one question a day
  (eight). Card ids `dn-`, in the notebook's earth and space topic.
  Sources in the file (Oak National Academy, science and geography).
  `tests19480/daynight.js` (outside the repo).
* **Ready when you are (v1.131.1)** - `GG.prefindStations` marks each
  station it works out on the title (`_prefound`), and `GG.readyPrefound`
  (called from `startGame`, and when a visit starts from the title) sets
  their waits as done, so they show at once. They are always worked out in
  order, so the ready ones are a prefix of `GG.STATIONS`, as when each
  waits its turn, and every spot is found waiting (no spot is worked out
  again). In the harness the title works them all out after about 6 s;
  tapping Play sooner leaves the rest to wait as before.
  `tests19490/readysooner.js` (outside the repo, `OLD=` the build before):
  59 ready at once instead of 0, the same spots, and the same as before
  when Play is tapped straight away or part way.
* **The right material (v1.132.0)** - `src/game/materials.js`
  (`GG.Materials`, on `GG.pickTable`, save key and card `materials`):
  eight jobs (window, warm hat, oven gloves, inside a wire, a plug case, a
  cool box, a chair, a dress), each with three materials (the first is the
  most suitable; the buttons in `answerOrder('materials-opt-' + id)`).
  Three a day. The job's outline is filled with the chosen material
  (`paint`: glass, wood, metal, wool, paper, thick fabric, plastic, foam,
  cotton, rubber) from the bottom up. Seed-7 world -1380,-1660, in the
  Spruce Taiga, worked out at 1815 garden frames. +1 a day's three, +1
  when all three were right, +1 for one question a day (eight). Card ids
  `mt-`, in the notebook's materials topic. Sources in the file (Oak
  National Academy). `tests19500/materials.js` (outside the repo).
* **Finding places faster (v1.132.1)** - `GG.tableSpot` keeps, in
  `tsMemo`, where the last table to look stopped in each list of spots
  (the house ring, the outer ring, `farW`, `farW2`, `farW2b`, `farW3`). A
  table looks for the first spot clear of every table before it and of the
  other things (`fixed`: the snow stick, shadow stick, seed tower and the
  rest, the torch test's logs, Bird Town, the door, the holes under the
  snow), and the rest of what it asks about a spot is kept per spot for the
  same list. So a spot passed over by table n is passed over by every later
  table whose list of tables before it starts with the same places, and
  the next table starts where n stopped. Used only while the props, the
  shared answers (`spotSharedLists`), the house, `fixed` and those places
  are the same; otherwise it starts at the beginning. The title's place
  finding drops from about 390 ms to about 220 ms in the harness, and the
  newest tables each take 1 to 6 ms instead of 10 to 26.
  `tests19510/spotmemo.js` (outside the repo): the same spots, `under`
  lists and spot runs as the build before, after plants are taken, when
  everything is worked out afresh newest first, when only some are ready,
  and in winter (the world is the same for everyone; three harness seeds).
  Also `GG.stationStamp` is now exact past 53 tables: the sums of powers of
  two lost their low bits, so a change to an early table's readiness could
  be missed by the newest. Each readiness list (a string of 0s and 1s for
  the first n tables) gets its own number the first time it is seen
  (`stampIds`), and the stamp is `spotRuns * 2^21` plus it.
  `tests19511/stampexact.js` (outside the repo; `tests19161/stampcache.js`
  checking what a stamp means rather than its sum): all good on this build
  and on 1.124.1, and it fails on 1.125.0 to 1.132.0 as the old check does.
* **Brighter or dimmer? (v1.133.0)** - `src/game/brightness.js`
  (`GG.Brightness`, on `GG.pickTable`, save key and card `brightness`):
  eight changes to a circuit (another cell, one cell fewer, a second bulb,
  one bulb fewer, the bulb moved closer to the cell, a 3 V battery for a
  1.5 V cell and back, a bigger 1.5 V cell), each brighter, dimmer or the
  same. Three a day, with three different answers. The board draws the
  circuit before, fades in the circuit after with its bulbs' glow (the
  push shared between the bulbs, `glow`), and the light sensor shows a bar
  before and after. Seed-7 world, in the Spruce Taiga, worked out at 1845
  garden frames. +1 a day's three, +1 when all three were right, +1 for one
  question a day (eight). Card ids `bd-`, in the notebook's electricity
  topic. Sources in the file (Oak National Academy).
  `tests19520/brightness.js` (outside the repo).
* **Fairer questions (v1.133.1)** - in the questions after the tables
  (`QS` on each), the right answer was the strictly longest option in 200
  of 340 (59%, chance about a third). 76 wrong options on 21 tables are
  now longer (still plainly wrong), leaving 124 (36%); no table has more
  than four. Questions, right answers and their reasons are unchanged.
  `tests19530/fairq.js` (outside the repo, `OLD=` the build before; it
  runs `tests19530/qjson.js` for each build).
* **The heart rate watch (v1.134.0)** - `src/game/heartrate.js`
  (`GG.HeartRate`, on `GG.pickTable`, save key and card `heartrate`): six
  readings from two of Oak National Academy's quiz sets (60, 79 and 125
  bpm lying down reading, a slow walk and sprinting; 63, 100 and 132 bpm
  sitting and writing, walking to school and playing football). Three a
  day, one resting, one walking and one fast; the choices are the set's
  three heart rates, slowest first. The card's heart (drawn pear-shaped,
  not as a love heart) beats at the reading (`beat`), the watch counts up
  to it, and a trace draws a spike for each beat. +1 a day's three, +1
  when all three were right, +1 for one question a day (eight). Card ids
  `hr-`, in the notebook's animals topic. Sources in the file.
  `tests19540/heartrate.js` (outside the repo).
* **A clearer map (v1.134.1)** - `GG.mapLabelLayout(c, sx, sy)` (main.js)
  places the 27 place names (`MAP_NAMES`): each tries offsets up to 64 map
  px across and 42 down (`MAP_NUDGE`, nearest first) for a spot clear of
  every ready table's dot, the telescopes, the house, the Lava Tube and the
  footbridge and of the names before it, keeping the clearest. Worked out
  again only when a table moves or the letters' widths change. The names
  are now drawn after the dots and twinkles (before Guin's dot), so none is
  hidden. On the seed-7 map 13 names had dots on them and now 6 touch one,
  all drawn on top. `tests19550/maplabels.js` (outside the repo).
* **The life cycle wheel (v1.135.0)** - `src/game/lifewheel.js`
  (`GG.LifeWheel`, on `GG.pickTable`, save key and card `lifewheel`): four
  animals (`ANIMALS`: frog eggs, tadpole, froglet, frog; ladybird egg,
  larva, pupa, adult; robin egg, hatchling, fledgling, adult; rabbit baby,
  young, adult) and eight wheels (`WHEELS`), each hiding one stage, with
  three choices (the first right; the others are stages of other animals,
  shuffled by `answerOrder('lifewheel-opt-' + id)`). Three a day, three
  different animals. The wheel lights its arrows round in turn once
  answered. +1 a day's three, +1 when all three were right, +1 for one
  question a day (eight). Card ids `lw-`, in the notebook's animals topic.
  Sources in the file (Oak National Academy KS1 and KS2 life cycle
  lessons). `tests19560/lifewheel.js` (outside the repo).
* **Snowmen out of the way (v1.135.1)** - `GG.Snow.byTable(d)`: a drift
  within 70 px of a ready table's spot. `GG.Snow.near` and `GG.Snow.at`
  pass over such a drift unless a snowman is already begun on it, so no
  snowman is started in front of a table (on the seed-7 world 8 of 114
  drifts: by the heart rate watch, measuring table, spinning globe, sink
  or float tub, sock walk, blubber glove, sound meter and changes table).
  `tests19570/snowaway.js` (outside the repo; fails on 1.135.0).
* **The seed tray (v1.136.0)** - `src/game/seedtravel.js`
  (`GG.SeedTravel`, on `GG.pickTable`, save key and card `seedtravel`):
  eight seeds (`SEEDS`: dandelion and sycamore by wind, coconut by water,
  burdock, cleavers and geum by animals, Himalayan balsam and squirting
  cucumber by bursting pods) and four answers (`WAYS`). Three a day, each a
  different way. Once answered the seed goes on its way (blown, floating,
  caught on a dog, or the pod bursting). +1 a day's three, +1 when all
  three were right, +1 for one question a day (eight). Card ids `sv-`, in
  the notebook's plants topic. Sources in the file (Oak National Academy,
  RHS, Natural Resources Wales, New York Botanical Garden).
  `tests19580/seedtravel.js` (outside the repo).
* **A quicker start (v1.136.1)** - `gridRing(r0, r1)` in `src/core/util.js`
  (the spots on a 20 px grid between two distances from the house, nearest
  first) counts the spots out by distance squared instead of sorting them,
  and puts each handful at the same distance in order where it lies (by
  `Math.hypot`, then dx, then dy) without a list for each. The four rings
  (`outerRing`, `farRing`, `fartherRing`, `farthestRing`) are exactly the
  same; the farthest went from about 8 ms to under 2 ms on the title.
  `tests19590/gridring.js` (outside the repo; OLD= the build before).
* **Push or pull? (v1.137.0)** - `src/game/pushpull.js` (`GG.PushPull`, on
  `GG.pickTable`, save key and card `pushpull`): nine cards (`CARDS`:
  doorbell and kick, pushes touching; sledge, zip and catch, pulls
  touching; paperclip and apple, pulls not touching; two magnets and the
  magnet car, pushes not touching) and four answers (`WAYS`). Three a day,
  each a different kind. Once answered the card plays, with an arrow for
  the force and a "touching" or "not touching" tag. +1 a day's three, +1
  when all three were right, +1 for one question a day (eight). Card ids
  `fp-`, in the notebook's forces topic. Sources in the file (Oak National
  Academy KS2 Contact forces, Magnetic force at a distance, Putting magnets
  together; KS3 The different kinds of force). `tests19600/pushpull.js`
  (outside the repo).
* **Teal dots on top (v1.137.1)** - the map draws the place names from
  `GG.mapLabelLayout` first, right after the background, as before 1.134.1,
  so the teal dots of `GG.Today.waiting()`, the twinkles, the telescopes
  and the house always show whole (`tests1900/map.js` again all good). The
  nudging off the dots from 1.134.1 stays. `tests19550/maplabels.js` now
  checks the names come first (NAMES_LAST=1 for the old order).
* **Passed on or picked up? (v1.138.0)** - `src/game/inherit.js`
  (`GG.Inherit`, on `GG.pickTable`, save key and card `inherit`): eight
  photos (`PHOTOS`, each the girl and one parent alike in one way:
  inherited brown eyes, curly hair, freckles, red hair; environmental short
  haircut, yellow jumper, accent, skill with tools) and two answers
  (`WAYS`). Three a day with at least one of each. Once answered, a dotted
  line runs from parent to child, or what it came from shows (scissors, a
  shop bag, speech bubbles, a hammer and bird box). +1 a day's three, +1
  when all three were right, +1 for one question a day (eight). Card ids
  `ih-`, in the notebook's animals topic. Sources in the file (Oak National
  Academy KS2 Inherited characteristics; Offspring: similar but not
  identical). `tests19620/inherit.js` (outside the repo).
* **Grey squirrels and square metres (v1.138.1)** - five American spellings
  in `src/data` (animals.js: eastern and western gray squirrels; bugs.js and
  leaves.js: toward; dipping.js: square meter) spelt the British way.
  `tests19620/amspell.js` (outside the repo) reads every string with a space
  in it in `src` (acorn's tokenizer) for a list of American spellings, with
  force, newton and sound meters, thermometers and the dog Cookie allowed.
* **New plants from old (v1.139.0)** - `src/game/newplants.js`
  (`GG.NewPlants`, on `GG.pickTable`, save key and card `newplants`): seven
  plants (`PLANTS`: sunflower and broad bean from seeds; strawberry and
  spider plant from runners; daffodil and garlic from bulbs; potato from a
  tuber) and four answers (`WAYS`). Three a day, each a different way. Once
  answered the plant grows, with the soil seen through glass below it. +1 a
  day's three, +1 when all three were right, +1 for one question a day
  (eight). Card ids `np-`, in the notebook's plants topic. Sources in the
  file (Oak National Academy KS2 Asexual reproduction in plants; Plants from
  cuttings; RHS growing guides). `tests19640/newplants.js` (outside the
  repo).
* **Ready sooner (v1.139.1)** - if she presses Play before the title has
  worked out every thing to do's place (`GG.prefindStations`, v1.79.1),
  the main loop goes on with it in the garden: one table every four frames,
  only on a frame with time to spare (`_spare`), then `GG.readyPrefound`,
  which now also counts a table already ready by its own turn as found. The
  same order and the same rules, so every spot is the same; from a 0.5 s
  look at the title all 67 are ready in 268 frames instead of 2025.
  `tests19650/readygarden.js` (outside the repo).
* **Three kinds of rock (v1.140.0)** - `src/game/rocktypes.js`
  (`GG.RockTypes`, on `GG.pickTable`, save key and card `rocktypes`): ten
  rocks (`ROCKS`: granite, basalt, obsidian and pumice igneous; sandstone,
  limestone and chalk sedimentary; marble, slate and gneiss metamorphic)
  and three answers (`KINDS`). Three a day, one of each kind. Once answered
  the left of the card shows how it was made (magma cooling underground,
  lava cooling on a volcano, sediment settling in water and pressed, or the
  older rock squeezed and heated into the new one). +1 a day's three, +1
  when all three were right, +1 for one question a day (eight). Card ids
  `rt-`, in the notebook's Earth and space topic. Sources in the file (Oak
  National Academy KS2 How can we identify different types of rock?; BGS
  Rocks and minerals; Wellcome Explorify; RGS A guide to rock types;
  geology.com chalk and gneiss). `tests19660/rocktypes.js` (outside the
  repo).
* **A smoother title, part five (v1.140.1)** - `GG.warmSpots` (util.js)
  now also answers, on the title, the spots of `farW2` (the further ring,
  the rules of a wide table), `farW2b` and `farW3` (the further and
  farthest rings, hills and pine woods allowed), with the props out to
  3540 px and the same edges a table rules out (120 or 240 px), three times
  as many a moment as the nearer lists, and now stops a moment at 4 ms as
  well. The first table to look that far (the family photos) used to make
  a 38 ms moment of the title in the harness; now no table takes more than
  about 11 ms, and every spot is the same (`tests19670/warmfar.js`, outside
  the repo).
* **The blood's round trip (v1.141.0)** - `src/game/bloodtrip.js`
  (`GG.BloodTrip`, on `GG.pickTable`, save key and card `bloodtrip`): eight
  puzzles (`STOPS`): four ask where a drop of blood goes next (`GOES`: to
  the lungs, back to the heart, out to the body) and four which blood
  vessel carries it (`TUBES`: artery, vein, capillary). Three a day, both
  kinds and three different answers. The chart shows the girl's lungs,
  heart (her right side on the left), vessels (all red: blood is always
  red) and a leg muscle; once answered the drop runs along its way,
  turning from low to rich in oxygen in the lungs and back in the muscle,
  with a lens on the capillaries. +1 a day's three, +1 when all three were
  right, +1 for one question a day (eight). Card ids `hc-`, in the
  notebook's animals topic. Sources in the file (Oak National Academy KS2
  Function of blood vessels; KidsHealth; NLM Circulation Station).
  `tests19680/bloodtrip.js` (outside the repo).
* **Facts that stay true (v1.141.1)** - four facts that said something
  goes on until now put in the past instead, so they cannot go out of date:
  the burrowing owl (animals.js), the Japanese beetle (bugs.js), the tench
  (fish.js) and the dog's play pant (friends.js). `tests19690/staytrue.js`
  (outside the repo, with `staytrue-scan.js`, acorn's tokenizer) reads every
  string in `src` but the changelog for words like "ever since", "has been
  doing", "to date" or "studied ... so far".
* **Shines or reflects? (v1.142.0)** - `src/game/lightsrc.js`
  (`GG.LightSource`, on `GG.pickTable`, save key and card `lightsrc`):
  thirteen things (`THINGS`: the Sun, lightning, a torch, a lamp, a candle,
  a campfire and a television make their own light; the Moon, a mirror,
  kitchen foil, a silver coin, a high-vis vest and a bike reflector reflect
  it) and two answers (`WAYS`). Three a day with at least one of each.
  Once answered, a light source sends rays out in straight lines in every
  direction and one into her eye; a reflector is lit by the Sun (the Moon)
  or a torch, and the light bounces off into her eye. +1 a day's three, +1
  when all three were right, +1 for one question a day (eight). Card ids
  `ls-`, in the notebook's light and sound topic. Sources in the file (Oak
  National Academy KS2 Light sources and light reflectors; Light sources).
  `tests19700/lightsrc.js` (outside the repo).
* **A smoother first minute (v1.142.1)** - in the garden, while tables
  are still being found (v1.139.1), the frames between their looks each run
  a moment of `GG.warmSpots(W, 400, 4)` until it has answered every list, so
  the far tables find their spots ready. `GG.warmSpots` also now makes each
  list's ring of spots, and then its rules (the props it looks at), in
  moments of their own before its first answers. From a 0.5 s title the
  slowest look from the soak test on went from 30 to 52 ms in the harness to
  about 3 ms, all ready on the same frame, every spot the same
  (`tests19710/gardenwarm.js`, outside the repo).
* **Which force is it? (v1.143.0)** - `src/game/forcekind.js`
  (`GG.ForceKind`, on `GG.pickTable`, save key and card `forcekind`):
  a table with a force finder, in the garden's 70th table slot. Each day
  three of twelve pictures (three each for gravity, friction, air
  resistance and water resistance, never all one force) show one at a
  time; she picks the force, then the picture plays with the force as a
  yellow arrow and the movement as a dashed white one. Eight questions,
  one a day, and seven facts in the notebook under Forces and magnets.
  Facts from Oak National Academy (KS2 forces: Introduction to gravity,
  Friction, Air resistance, Water resistance, What are contact forces?)
  and Wellcome Explorify (Forces: tackle the tricky bits). Test:
  `tests19720/forcekind.js` (outside the repo).
* **Ready sooner, part two (v1.143.1)** - `src/main.js` (title steps)
  and `src/core/util.js` (`GG.prefindEarly`): the title works out where
  the stations before the soak test stand (one a frame, as
  `GG.prefindStations` always does) before it warms the far spots
  (`GG.warmSpots`), since none of those stations searches there; the rest
  follow after the warming, in order. A short look at the title (1.5 to
  2.5 s in the test harness) now has about thirty tables ready at once in
  the garden instead of none, every spot the same. Test:
  `tests19730/earlyready.js` (outside the repo).
* **Up the stem (v1.144.0)** - `src/game/flowerdye.js`
  (`GG.FlowerDye`, on `GG.pickTable`, save key and card `flowerdye`):
  a table with a flower vase, in the garden's 71st table slot. Each day
  three of eight set-ups (blue, red or green water, plain water, a split
  stem in blue and yellow, an empty glass, a marked water level, a look
  after two hours; never all three of the coloured-water ones) show one
  at a time, each with its own three answers; then the coloured water
  climbs the stem and the petals take the colour. Eight questions, one a
  day, and seven facts in the notebook under Plants and fungi. Facts from
  Oak National Academy (How water is transported in plants; Plants
  without water), Science Foundation Ireland (How plants drink), Science
  Buddies (Dyed flowers), Scientific American (Capillary action), Steve
  Spangler Science (Colourful carnations) and National Geographic Kids
  (Rainbow flowers). Test: `tests19740/flowerdye.js` (outside the repo).
* **Bigger words, part five (v1.144.1)** - canvas words under 15 px on
  the newest cards raised: heart chart labels 13 to 16 px (leader lines
  moved to clear them), light box captions 13 to 16 px, force finder
  labels to 16 px and "moving" to 15 px, the flower vase's mark 14 to
  16 px, the soil jar ruler numbers 12 to 15 px, and the soil jar's
  two-word bucket names on two lines (the stream bank was clipped at the
  right edge). Tests: the cards' own tests (tests181/soil, 19680, 19700,
  19720, 19740), pictures checked.
* **Squash, bend, twist or stretch? (v1.145.0)** - `src/game/shapechange.js`
  (`GG.ShapeChange`, on `GG.pickTable`, save key and card `shapechange`):
  a table with a shape tray, in the garden's 72nd table slot. Fourteen
  puzzles: eight ask how a thing changes shape (two each of squashing,
  bending, twisting and stretching), six what happens on letting go (goes
  back, stays changed, or never changes: the pebble); each day three,
  with both kinds. Yellow arrows show her hands. Eight questions, one a
  day, and seven facts in the notebook under Materials. Facts from Oak
  National Academy KS1 (Changing shape: plan and do; Changing shape:
  review). Test: `tests19750/shapechange.js` (outside the repo).
* **A tidier map, part two (v1.145.1)** - `src/ui/today.js`
  (`GG.Today.mapDots`) and `src/main.js` (minimap): each thing to do's
  teal dot is drawn at its place, but dots that would overlap (36 pairs
  before) are pushed apart, at most 16 map px (6.5 in practice), worked
  out from every placed thing to do so dots stay put all day, and cached
  until one moves. Taps (`atMap`) and the place-name layout use the same
  positions. Test: `tests19760/mapdots.js` (outside the repo).
* **A day, a month or a year? (v1.146.0)** - `src/game/cycles.js`
  (`GG.Cycles`, on `GG.pickTable`, save key and card `cycles`): a table
  with a sky clock, in the garden's 73rd table slot. Nine happenings,
  three each taking about a day (the Earth's spin, sunrise to sunrise,
  night to night), a month (the Moon's orbit, full to full, new to new)
  and a year (the Earth's orbit, the seasons, the shortest day); each day
  three, never all the same. The picture turns the Earth, the Moon or the
  Earth's orbit, with a dial of hours or days. Eight questions, one a day,
  and seven facts in the notebook under Earth and space. Facts from Oak
  National Academy (The movement of the Moon; The movement of the planets
  around the Sun), NASA Space Place (Moon phases; What causes the
  seasons?) and NASA (December solstice). Test: `tests19770/cycles.js`
  (outside the repo).
* **A smoother title, part six (v1.146.1)** - `src/core/util.js`
  (`GG.warmSpots`): a far spot past the world's edge is set to null before
  it counts towards the moment's share (`done`), so warming the far lists
  (most of farW3 and farW4 lie outside the world) takes 127 moments in
  the harness instead of 202, and every station is worked out by frame
  262 instead of 337. The lists' answers and every spot are unchanged.
  Test: `tests19780/edgefast.js` (outside the repo).
* **Plug, batteries or neither? (v1.147.0)** - `src/game/appliances.js`
  (`GG.Appliances`, on `GG.pickTable`, save key and card `appliances`): a
  table with a gadget shelf, in the garden's 74th table slot. Twelve
  things, four each on the mains with a plug (kettle, washing machine,
  hair dryer, iron), on batteries (torch, TV remote, remote-control car,
  digital watch) and needing no electricity (candle, bicycle, reflective
  jacket, kite); each day three, never all the same. The picture runs a
  cable to a socket, slides batteries in, or shows a no-electricity sign.
  Eight questions, one a day, and seven facts in the notebook under
  Electricity. Facts from Oak National Academy (Electrical appliances),
  UK Power Networks (Power Up, Using electricity safely) and BC Hydro
  (Safety for kids). Test: `tests19790/appliances.js` (outside the repo).
* **Bigger words, part six (v1.147.1)** - text of 13 px or less on the
  600-wide card canvases raised to 15 px: `bark.js` (Rubbed, Bark book,
  the book's tree names, with a maxWidth), `beaks.js` (tool names and the
  bird line, with a maxWidth), `compost.js` (too green / too brown),
  `socks.js` (the bag's days, kept off the right edge), `moss.js` (name
  pills 20 px tall, drawn after every animal and clamped inside the lens,
  or above the animal near the bottom), `bottle.js` (weather cone) and
  `bean.js` (ruler numbers 13 px). Each card's own test still passes; the
  only small text left is jar labels, symbols and the life-cycle strip,
  which is shown at its own size. Test: `tests19800/bigwords.js` (outside
  the repo).
* **Which season is it? (v1.148.0)** - `src/game/seasonsigns.js`
  (`GG.SeasonSigns`, on `GG.pickTable`, save key and card `seasonsigns`):
  a table with a season window, in the garden's 75th table slot. Twelve
  signs, three for each season (spring: frogspawn, blossom, a queen
  bumblebee; summer: bright flowers, the longest day, the hottest days;
  autumn: leaves turning, conkers, swallows leaving; winter: a bare tree,
  frost, the shortest day); each day three, never all one season. The
  window shows the sign; a wheel of the seasons with their UK months turns
  its pointer to the answer while that season's petals, sunshine, leaves
  or snow drift past. Eight questions, one a day, and seven facts in the
  notebook under Weather and ice. Facts from Oak National Academy (Signs
  of spring, summer, autumn and winter), the Woodland Trust (First signs
  of spring; When are conkers ready), Forestry England (Signs of spring;
  Autumn wildlife), NASA (June and December solstices) and NASA Space
  Place (What causes the seasons?). Test: `tests19810/seasonsigns.js`
  (outside the repo).
* **Bigger words, part seven (v1.148.1)** - every 14 px canvas font on the
  card pictures raised to 16 px in `balloon`, `band`, `bark`, `beaks`,
  `bugkey`, `compost`, `daynight`, `heli`, `layers`, `lever`, `parts`,
  `pepper`, `planets`, `pulley`, `scales`, `shaperace`, `soil`, `spores`,
  `states` and `tele` (`src/game/*.js`); the answer tabs that would have
  been squashed are 15 px instead (balloon's tabs 56 wide, 58 apart; the
  pulley's, the shape race's and the minibeast key's names kept clear of
  their ticks). Each card's own test still passes, and no canvas text
  runs off its card or onto other text (`/tmp/clipsweep.js`,
  `/tmp/overlapsweep.js`). Test: `tests19820/bigwords7.js` (outside the
  repo).
* **Muscles and joints (v1.149.0)** - `src/game/muscles.js` (`GG.Muscles`,
  on `GG.pickTable`, save key and card `muscles`): a table with a moving
  model, in the garden's 76th table slot. Ten puzzles of two kinds: six
  joints (elbow and knee: hinge; shoulder and hip: ball and socket; the
  head turning: pivot; the skull's plates: fixed), with four answers, and
  four arm moves (bending or lifting a bucket: the biceps; straightening
  or pushing a wall: the triceps), with two; each day three, never all one
  answer and never all arm moves. The model then swings, circles, turns
  or stays locked, or the arm bends or straightens with the pulling
  muscle red and fat. Eight questions, one a day, and seven facts in the
  notebook under Animals. Facts from Oak National Academy (KS2 Muscles
  for movement; KS3 Movement), Science Learning Hub (Skeletal arm) and
  KidsHealth (Bones, Muscles, and Joints). Test: `tests19830/muscles.js`
  (outside the repo).
* **Ready sooner, part three (v1.149.1)** - `src/main.js` (the garden's
  prefind step): once `GG.warmSpots` has answered every spot
  (`_warmedHere`), the next table's place is worked out on every frame
  with time to spare instead of every fourth, still one look a frame.
  Straight from a 0.5 s title, all 77 are ready 205 garden frames in
  instead of 308 (3 s title: 129 instead of 184), each in the same place.
  Test: `tests19840/readyfaster.js` (outside the repo). Also
  `GG.houseBins(W, 2)` now keeps the props out to 4500 px (was 3540), so
  the tables in the edge ring (`GG.edgeRing`, to 4400 px) see the props
  near them: the season window moves to -3540,-1660 and the moving model
  to -3520,-1900 from the house, clear of a labrador tea bush and a moss
  hummock; every other table stays where it was. The moving model's
  sprite is bigger (a stand, thicker bones). Test:
  `tests19850/edgebins.js` (outside the repo).
* **How does it help? (v1.150.0)** - `src/game/adapt.js` (`GG.Adapt`, on
  `GG.pickTable`, save key and card `adapt`): a table with an animal
  album, in the garden's 77th table slot. Twelve animals, three for each
  use of a feature (keeping warm: musk ox, polar bear, moose; keeping
  cool: fennec fox, elephant, a desert animal out at night; hiding:
  snowshoe hare, arctic fox, stick insect; getting about: caribou, walrus,
  gecko); each day three, never all one answer. The page shows snow and a
  warm glow, heat drifting away, the animal fading into its
  surroundings, or it moving along. Eight questions, one a day, and seven
  facts in the notebook under Animals. Facts from Oak National Academy
  (Animal adaptations; How are organisms adapted to hot environments?),
  the US National Park Service (Bering Land Bridge, Alaskan animal
  adaptations), San Diego Zoo Wildlife Alliance (Fennec fox; Elephant)
  and Scientific American (How geckos get a grip). Test:
  `tests19860/adapt.js` (outside the repo).
* **A smaller game, part ten (v1.150.1)** - `tests/tidy.js`, used by
  `tests/build.js` for the two single-file pages only: the style sheet
  loses its comments, and rules written the same for every table
  (`#ad-say`, `#mj-say` ...) are written once with all their selectors,
  unless moving one could change which of two equally specific rules that
  might reach the same element and set the same kind of property wins;
  the markup loses its comments and indenting (line breaks kept). The
  What's new words for 1.100 to 1.129 move to HISTORY.md, as 1.127.1 did
  for the versions before them. dist/artifact.html 4.30 MB to 4.19 MB.
  `tests19870/tidy.js` (outside the repo) checks that every selector keeps
  its own settings and that, on every element of the page plus stand-ins
  for what the scripts add, the settings of each kind come in the same
  order; and that the tidied markup is the same tree with the same words.
* **What wore it away? (v1.151.0)** - `src/game/erosion.js` (`GG.Erosion`,
  on `GG.pickTable`, save key and card `erosion`): a postcard rack, in the
  garden's 78th table slot. Twelve postcards, three for each thing that
  wears rock away (running water: a canyon, river pebbles, the Channeled
  Scablands; waves: a sea cave, a sea arch, a sea stack; wind: dunes, a
  dune's two slopes, a grooved desert rock; ice: a U-shaped valley,
  glacial scratches, frost wedging); each day three, never all one
  answer. Each card shows its answer at work: water flowing, waves
  splashing, sand blowing, a glacier sliding or a crack freezing. Eight
  questions, one a day, and seven facts in the notebook under Earth and
  space. Facts from Oak National Academy (Weathering and erosion of
  rocks), the US National Park Service (Grand Canyon geology; Ice Age
  Floods trail; sea caves; Hawai'i Volcanoes sea arches; aeolian
  landforms; U-shaped valleys; glacial striations), the US Fish and
  Wildlife Service (How did the Channeled Scablands form?), PLoS ONE (How
  river rocks round, 2014), the National Snow and Ice Data Center (frost
  wedging) and Earle's Physical Geology (BCcampus). Test:
  `tests19880/erosion.js` (outside the repo).
* **Go there from What's new (v1.151.1)** - `src/main.js` (`showNews`,
  `stationFor`): out in the garden, each new version (x.y.0) shown in full
  on the What's new card gets a Go there button when a thing to do's card
  (`screen-<key>`) has the version's title as its heading. A tap closes
  the card and calls `GG.Today.goWhenReady` (`src/ui/today.js`), which
  starts `guideTo` at once if the place is known, or waits for it
  (`pendStep`, from `tick`: called off by her own walking or tapping,
  going indoors, or after a minute). From the title the card has no
  buttons. Test: `tests19890/newsgo.js` (outside the repo).
* **Which instrument? (v1.152.0)** - `src/game/gauges.js` (`GG.Gauges`,
  on `GG.pickTable`, save key and card `gauges`): a weather station, in
  the garden's 79th table slot. Twelve cards, three for each instrument
  (thermometer: how warm, the Stevenson screen, freezing; rain gauge: rain
  in the night, the funnel, wetter than yesterday; anemometer: kite
  weather, the cups, a storm; wind vane: the arrow, which way, north or
  south); each day three, never all one answer. Each shows its
  instrument at work in a panel at the side: the thermometer rising or
  falling past 0 degrees, the gauge filling, the cups spinning, the vane
  swinging round. Eight questions, one a day, and eight facts in the
  notebook under Weather and ice. Facts from the Met Office (How do we
  measure the weather?; How we measure temperature; How we measure
  rainfall; How wind speeds are measured). Test: `tests19900/gauges.js`
  (outside the repo).
* **Go from the short list too (v1.152.1)** - `src/main.js` (`showNews`,
  `goButton`): out in the garden, each row of the What's new card's short
  list ("Also new since you last played") that is a thing to do, found by
  its card's title, ends with a green Go button (`.newsgo2`), which does
  what Go there does. The row's own text stays its first child. Test:
  `tests19910/newsgo2.js` (outside the repo); `tests1991/news.js` reads
  each row's first child.
* **Which plant group? (v1.153.0)** - `src/game/plantgroups.js`
  (`GG.PlantGroups`, on `GG.pickTable`, save key and card `plantgroups`):
  a plant sorting table, in the garden's 80th table slot. Twelve cards,
  three for each group (flowering plant: sunflower, oak tree with catkins,
  grass; conifer: pine, larch, spruce; fern: bracken, the brown dots
  (sori) under a frond, fiddleheads; moss: cushions on a wall, capsules on
  stalks, dry and wet); each day three, never all one answer. Each shows
  its group's secret in a panel at the side: a flower turning to seed, a
  cone opening, spores drifting from a fern's dots, a moss capsule losing
  its lid. Eight questions, one a day, and eight facts in the notebook
  under Plants and fungi. Facts from Oak National Academy (How and why we
  group plants; Grouping plants), the USDA Forest Service (What are
  ferns?; Fern structure; Wind pollination), the Australian National
  Botanic Gardens (What is a moss?), the Woodland Trust (catkins; English
  oak; larch; Norway spruce), Forestry England (Six surprising facts about
  conifers) and the University of Minnesota (Introduction to grasses).
  Test: `tests19920/plantgroups.js` (outside the repo).
* **A smaller game, part eleven (v1.153.1)** - `src/core/util.js`
  (`GG.dr`): the four little drawing helpers that most scripts had a copy
  of (`ell` as it was, `ell0` that never lets a radius reach 0, `clamp`,
  `ease`) are shared; each script takes them in one line after
  `'use strict'` (so they are there before any of its own code runs).
  `GG.tableBase` gives each table its `spotReady` (`_ticks >= o.wait`),
  so the 63 tables that had the same line leave it out. What's new words
  for 1.130 to 1.139 moved to `HISTORY.md` (titles stay). Test:
  `tests19930/smaller11.js` (outside the repo).
* **Inside a volcano (v1.154.0)** - `src/game/volcano.js` (`GG.Volcano`,
  on `GG.pickTable`, save key and card `volcano`): a model volcano cut in
  half, in the garden's 81st table slot. Fifteen cards, three for each
  part (magma: deep down, on its way up, close up; lava: a red-hot river,
  pahoehoe, aa; vent: the way out, puffs of gas, the top of the pipe;
  crater: the bowl, from the edge, from the sky; ash cloud: rising,
  falling grit, blown sideways); each day three, never all one answer.
  The cut-away model at the side lights up the part. Eight questions, one
  a day, and nine facts in the notebook under Earth and space. Facts from
  Oak National Academy (KS2 geography, Volcanoes and their features), the
  USGS (magma and lava; Volcano Hazards Program glossary) and the
  Geological Society's KS2 volcano factsheet. Test:
  `tests19940/volcano.js` (outside the repo).
* **Lighter plant and volcano cards (v1.154.1)** - `src/core/util.js`
  (`GG.dr.dot`, which adds an ellipse to the path being built), and in
  `src/game/plantgroups.js` and `src/game/volcano.js` a `layer(c, key,
  fn)` that paints the parts of a scene that never move once, at the
  card's pixel ratio, and copies them in each frame (one layer at a time,
  let go when the card closes). The moss cushions, the fern's brown dots,
  the spruce and the moss carpet are layers, and so are the folds of the
  ropy lava; the many small dots and lines elsewhere are filled or
  stroked in one go. Test: `tests19950/lighter.js` (outside the repo).
* **Which sense? (v1.155.0)** - `src/game/senses.js` (`GG.Senses`, on
  `GG.pickTable`, save key and card `senses`): a senses table, in the
  garden's 82nd table slot. Twelve animals, three for each sense (sight:
  bee and ultraviolet, dragonfly, chameleon; hearing: bat, barn owl,
  fennec fox; smell: snake, moth, dog; touch: cat's whiskers, spider's
  web, star-nosed mole); each day three, never all one answer. The bat,
  snake, bee, dragonfly, moth and spider are the garden's own pictures
  (`GG.AnimalArt`, `GG.BugArt`). Eight questions, one a day, and nine
  facts in the notebook under Animals. Facts from the NPS (echolocation),
  USDA Forest Service (visual cues), WWT (dragonfly eyes), Smithsonian's
  National Zoo (chameleon; fennec fox; snakes), Barn Owl Trust, Butterfly
  Conservation, PBS NOVA (dogs' noses), Cats Protection (whiskers),
  Smithsonian Magazine (spider webs) and the National Wildlife Federation
  (star-nosed mole). Test: `tests19960/senses.js` (outside the repo).
* **A smaller game, part twelve (v1.155.1)** - `src/core/util.js`
  (`GG.dr.stand`, the little wooden table with its shadow, drawn in a
  sprite's units; `GG.dr.run`, how far into its run a card is, which also
  calls `tell` and `finished` at the right moments and returns null when
  moving on has drawn the next card). They take the place of the same
  lines in 34 sprites and 50 cards' `draw`. What's new words for 1.140 to
  1.149 moved to `HISTORY.md` (titles stay). Test:
  `tests19970/smaller12.js` (outside the repo).
* **A river's journey (v1.156.0)** - `src/game/river.js` (`GG.River`, on
  `GG.pickTable`, save key and card `river`): a river model, in the
  garden's 83rd table slot. Fifteen cards, three for each part (source:
  bubbling up, the hilltop, the very start; tributary: joining in, where
  they meet, on the map; waterfall: over the edge, high in the hills,
  hard and soft rock; meander: the big loop, the outside bank, the inside
  beach; mouth: the end, an estuary, a delta); each day three, never all
  one answer. A small map of the whole river at the side lights up the
  part. Eight questions, one a day (one on the surprise that rivers are
  faster lower down), and eight facts in the notebook under Earth and
  space. Facts from Oak National Academy (KS2 geography, The river's
  journey) and the Royal Geographical Society's KS2 Journey of a river
  factsheet. Test: `tests19980/river.js` (outside the repo).
* **A smaller game, part thirteen (v1.156.1)** - `src/core/util.js`
  (`GG.dr.pen`, start a new path at a point; `GG.dr.shut`, close the path
  and fill it; `GG.dr.rect`, set the fill colour and fill a rectangle, the
  colour staying set as before). They take the place of 2750
  `beginPath(); moveTo(` pairs, 896 `closePath(); fill();` pairs and 1769
  `fillStyle = ...; fillRect(` pairs in 153 scripts (only where the line
  before had ended, and nothing in the arguments touches the canvas).
  About 80 KB off the single file. Test: `tests19990/smaller13.js`
  (outside the repo).
* **Which simple machine? (v1.157.0)** - `src/game/machines.js`
  (`GG.Machines`, on `GG.pickTable`, save key and card `machines`): a
  shelf of six tiny simple machines, in the garden's 84th table slot.
  Eighteen cards, three for each machine (lever: seesaw, claw hammer,
  crowbar; wheel and axle: handcart, roundabout, well winder; pulley:
  flagpole, crane, window blind; inclined plane: wheelchair ramp, ferry,
  skate ramp; wedge: axe, doorstop, spade; screw: light bulb, nut and
  bolt, screwdriver); each day three, never all one answer. The shelf at
  the side lights up the machine. Eight questions, one a day (one on the
  misconception that every machine needs an engine), and eight facts in
  the notebook under Forces and magnets. Facts from Oak National Academy
  (KS2 science, Simple machines), TeachEngineering (University of
  Colorado Boulder), NOAA Ocean Exploration's simple machines handout and
  Science Trek (Idaho Public Television). Test: `tests20000/machines.js`
  (outside the repo).
* **Smaller and smoother (v1.157.1)** - `src/core/util.js`
  (`GG.dr.nib`, set the stroke colour and line width; `GG.dr.sline`, one
  straight stroked line; `GG.dr.cfont`, set a font centred on the point,
  both ways). They take the place of 1922 `strokeStyle = ...; lineWidth =
  ...;` pairs, 762 `pen(); lineTo(); stroke();` runs and 192 font,
  `textAlign = 'center'` and `textBaseline = 'middle'` runs in 149
  scripts (only where the line before had ended, and nothing in the
  arguments touches the canvas). About 53 KB off the single file. Test:
  `tests20010/smaller14.js` (outside the repo). And `GG.warmSpots` now
  also answers `farW5a` on the title (the farther ring with `TB_OKB5`, where
  the tables from the weather station on look), copying an answer from
  `farW2b` where the ground was allowed there already (`sameAs4`; only the
  kinds of ground differ), so their looks drop from up to 21 ms to under
  6 ms; `tableSpot` takes the same short cut. Every table stands where it
  did. Test: `tests19670/warmfar.js` (outside the repo).
* **Day, night or dusk? (v1.158.0)** - `src/game/awake.js` (`GG.Awake`,
  on `GG.pickTable`, save key and card `awake`): a day and night board,
  in the garden's 85th table slot. Ten animal cards (at night: little
  brown bat, raccoon, luna moth; at dawn and dusk: mule deer, mountain
  cottontail, black bear; in the day: fox squirrel, honey bee,
  hummingbird, butterfly), drawn with `GG.AnimalArt` and `GG.BugArt`;
  each day three, never all one answer. The sky behind the animal turns
  to its time, and a dial at the side lights up day, night or both
  twilights. Eight questions, one a day, and nine facts in the notebook
  under Animals. Facts from the National Park Service (Arches, Jewel
  Cave, Devils Tower, Shenandoah), the National Wildlife Federation, the
  North Carolina Wildlife Resources Commission, Clemson University's Home
  and Garden Information Center, UC Riverside, Butterfly Conservation,
  the Florida Museum of Natural History and the Cornell Lab of
  Ornithology. Test: `tests20020/awake.js` (outside the repo).
* **A smoother title, part seven (v1.158.1)** - `src/core/util.js`
  (`GG.propsClear`): the test of whether a prop is tall (a tree or bush,
  a regular expression) now comes after the cheap test of whether it is
  in the box in front of the spot, instead of before it. The same answer
  for every spot; on the title about 120 thousand of these tests instead
  of 1.07 million. Test: `tests20030/smoother7.js` (outside the repo).
* **Which change of state? (v1.159.0)** - `src/game/statechange.js`
  (`GG.StateChange`, on `GG.pickTable`, save key and card `statechange`):
  a chart of solid, liquid and gas, in the garden's 86th table slot.
  Twelve cards, three for each change (melting: candle, snowman, dripping
  icicles; freezing: lava to rock, pond, growing icicles; evaporating:
  washing line, puddle, sinking pond; condensing: steamy mirror, bathroom
  wall, glasses); each day three, never all one answer. Each scene shows
  the change happening, and the chart at the side lights up its arrow.
  Eight questions, one a day (one on where a dried-up puddle's water has
  gone), and eight facts in the notebook under Materials. Facts from Oak
  National Academy (KS2 science: everyday examples of changing state,
  everyday examples of evaporation and condensation, changing state from
  liquid to gas). Test: `tests20040/statechange.js` (outside the repo).
* **Ready sooner, part four (v1.159.1)** - `src/core/util.js`
  (`GG.warmSpots`): each spot's kind of ground is looked at first, and a
  spot on ground the list does not allow is ruled out at once (as a
  table's own look rules it out, before the props), counting as a fifth
  of a whole answer towards a moment's share, as does an answer copied
  from the farther ring for farW5a. A moment's share of the further spots
  is 800 whole answers or 4000 quick looks, no more work than the busiest
  moment did before, and the clock is checked by share used. Every
  answer in every list the same; 97 moments to answer them all instead
  of 144; after 3 s on the title every table is ready 131 frames into the
  garden instead of 156 (0.5 s: 184 instead of 232). Test:
  `tests20050/quicklook.js` (outside the repo).
* **Renewable or not? (v1.160.0)** - `src/game/renew.js` (`GG.Renew`,
  on `GG.pickTable`, save key and card `renew`): an energy sources table,
  in the garden's 87th table slot. Ten cards, five renewable (solar
  panels, wind turbine, dam, hot springs, log pile) and five non-renewable
  (coal, oil pump, gas pipeline, nuclear power station, petrol pump);
  each day three, never all one answer. Each scene shows the source at
  work, and a gauge at the side shows how much is left: topped up again
  for a renewable source, running down for the others. Eight questions,
  one a day, and ten facts in the notebook under Electricity. Facts from
  the U.S. Energy Information Administration's Energy Kids pages (energy
  sources, nonrenewable sources, geothermal, hydropower, wind, biomass,
  coal, oil, natural gas, uranium) and its Energy Explained page on solar.
  Test: `tests20060/renew.js` (outside the repo).
* **Ready sooner, part five (v1.160.1)** - `src/main.js` (the garden's
  place-finding on frames with time to spare): while the things to do
  near the house, up to the soak test (`GG.prefindEarly`), are still to be
  worked out, one is worked out every frame, not one every fourth frame
  with the far spots answered ahead between, as none of them looks among
  those spots. Still one look a frame, in the same order, so every one
  stands where it did. Pressing Play straight away, the 31 near the house
  are ready 31 frames into the garden instead of 124, and all 88 by frame
  166 instead of 185. Test: `tests20070/nearfirst.js` (outside the repo).
* **Inside the Earth (v1.161.0)** - `src/game/earthlayers.js`
  (`GG.EarthLayers`, on `GG.pickTable`, save key and card `earthlayers`):
  a model of the Earth with a quarter cut away, in the garden's 88th table
  slot. Twelve clue cards, three for each layer (crust, mantle, outer
  core, inner core), each with a little picture of its clue; each day
  three, never all one answer. A drill goes down into the cut to the
  layer, which lights up, and a key at the side names the four layers.
  Eight questions, one a day, and eight facts in the notebook under Earth
  and space. Facts from National Geographic Education's encyclopedia
  entries on the crust, the mantle and the core. Test:
  `tests20080/earthlayers.js` (outside the repo).
* **A smaller game, part fourteen (v1.161.1)** - `src/core/util.js`:
  three blocks that the older tables each wrote out are shared:
  `GG.spotOthers` (the other things a table keeps clear of, in the same
  order and at the same distances, times the table's own share, with the
  seed tower's 400 px where a table asked for it; 17 tables),
  `GG.wetNear` (the pond and the water round a spot; 17) and
  `GG.hintNear` (the first-time hint when she comes near; 18). 29 KB less
  source, 21 KB less in the single-file copy. Every table in the same
  place, with the same plants under it, on three worlds, and every hint
  the same. Test: `tests20090/smaller15.js` (outside the repo).
* **Star, planet or moon? (v1.162.0)** - `src/game/skybodies.js`
  (`GG.SkyBodies`, on `GG.pickTable`, save key and card `skybodies`): a
  chart of things in space, in the garden's 89th table slot. Twelve cards,
  three each for stars (the Sun, Proxima Centauri, Sirius), planets
  (Jupiter, Mars, Neptune), dwarf planets (Pluto, Ceres, Eris) and moons
  (the Moon, Titan, Charon); each day three, never all one answer. A star
  glows, a planet goes round the Sun on a clear path, a dwarf planet goes
  round among lots of other bits, and a moon goes round its planet. Eight
  questions, one a day, and nine facts in the notebook under Earth and
  space. Facts from NASA (Space Place on the Sun and the Kuiper Belt;
  NASA Science on Proxima Centauri, Sirius, what a planet is, dwarf
  planets, moons and Titan). Test: `tests20100/skybodies.js` (outside the
  repo).
* **Less to do each frame (v1.162.1)** - `src/core/util.js`:
  `GG.stationStamp` keeps each table's answer to "are you ready?" from the
  last frame, with the string for each prefix of the list and its number.
  Each new frame it asks every table again, and makes the strings and their
  numbers again only from the first table whose answer changed (none, most
  frames), so every stamp is the very same number as before. Making the list
  takes about 9 microseconds a frame instead of 22 to 36 on a computer.
  Test: `tests20110/stampsame.js` (outside the repo).
* **Which kind of bridge? (v1.163.0)** - `src/game/bridges.js`
  (`GG.Bridges`, on `GG.pickTable`, save key and card `bridges`): a model
  river in the garden's 90th table slot. Twelve cards, three each for beam
  bridges (a log over a stream, Tarr Steps, a deck on piers), arch bridges
  (the Sydney Harbour Bridge, the Pont du Gard, a stone arch), suspension
  bridges (the Golden Gate Bridge and two described ones) and cable-stayed
  bridges (the Queensferry Crossing, the Millau Viaduct, a fan of cables);
  each day three, never all one answer. The bridge is built from both banks
  at once, a car (or a walker, or water) crosses it, and orange arrows show
  where its weight goes. Eight questions, one a day, and eleven facts in the
  notebook under Forces and magnets. Facts from PBS (Building Big, NOVA),
  Historic England and Exmoor National Park (Tarr Steps), the Institution
  of Civil Engineers (Sydney Harbour Bridge, Queensferry Crossing, Millau
  Viaduct), pontdugard.fr and goldengate.org. Test:
  `tests20120/bridges.js` (outside the repo).
* **No bumps after a quick start (v1.163.1)** - `src/main.js`: in the
  garden, before every table has its place, the tables up to the soak test
  (`GG.prefindEarly`) are still worked out one a frame, but the rest now wait
  until `GG.warmSpots` has answered the far spots (as on the title), instead
  of looking every fourth frame between warming moments. Since v1.160.1 the
  first of them looked before any far spot was answered, which made the
  slowest moments of the first seconds (the soak test about 23 to 28 ms in
  the test). Now the slowest of those looks is under 4 ms and all of them
  together about a third; every table stands exactly where it did, ready
  about 14 frames later. If warming ever took more than 600 frames, they go
  back to one look every fourth frame. Test: `tests20130/farwait.js`
  (outside the repo).
* **Down through the ocean (v1.164.0)** - `src/game/oceanzones.js`
  (`GG.OceanZones`, on `GG.pickTable`, save key and card `oceanzones`): a
  tall model of the ocean in the garden's 91st table slot. Twelve clue
  cards, three each for the sunlight zone, the twilight zone, the midnight
  zone and the abyss (depths, light, bioluminescence, cold, the sperm whale,
  the name, the deep-sea floor); each day three, never all one answer. A
  yellow submersible dives to the zone, turning its lights on as the water
  darkens, and the zone lights up. Eight questions, one a day, and nine
  facts in the notebook under Earth and space. Facts from NOAA JetStream,
  "Layers of the Ocean". Test: `tests20140/oceanzones.js` (outside the
  repo).
* **A smaller game, part fifteen (v1.164.1)** - `src/core/util.js`:
  `GG.dr.cardLabel` (a card's name in a white box, for the 15 tables with
  their own `label`), `GG.dr.resultBar` (the right answer at the top right
  once a card has run, for 18 tables) and `GG.dr.topCards` (today's three
  cards along the top with ticks and crosses, for 32 tables; it takes the
  card being shown, the name of each card's right answer and where its name
  sits once ticked). Moved word for word (`/tmp/part16.py`); dist 4.307 MB
  to 4.289 MB. Test: `tests20150/smaller16.js` (outside the repo; 1,027
  card pictures, every table before and at five moments of three runs, all
  the same).
* **Which orchestra family? (v1.165.0)** - `src/game/orchestra.js`
  (`GG.Orchestra`, on `GG.pickTable`, save key and card `orchestra`): a
  music stand in the garden's 92nd table slot. Twelve instruments, three
  each for the strings (violin, cello, double bass), woodwind (flute,
  clarinet, bassoon), brass (trumpet, trombone, tuba) and percussion
  (timpani, snare drum, cymbals); each day three, never all one answer.
  Each is played (a bow drawn, strings plucked, a reed shaking, lips
  buzzing, a slide moving, drums struck, cymbals crashed) and the sound
  spreads out from it. Eight questions, one a day, and nine facts in the
  notebook under Light and sound. Facts from the San Francisco Symphony
  ("Meet the Instrument Families"), Carnegie Hall Link Up and Oak National
  Academy. Uses `GG.dr.cardLabel`, `GG.dr.resultBar` and `GG.dr.topCards`.
  Test: `tests20160/orchestra.js` (outside the repo).
* **A smaller game, part sixteen (v1.165.1)** - `src/core/util.js`:
  `GG.dr.glint` (the four-pointed glint over a table while something waits
  there, for 28 tables), `GG.dr.fit` (sizing a card's canvas to the
  screen, for 24), `GG.dr.askToday` (the day's question once the cards are
  done, for 15) and `GG.dr.cardAt` (which card the picture shows and how far
  through its run, leaving the card in `v._C`, for 15). Moved word for word
  (`/tmp/part17.py`); dist 4.308 MB to 4.295 MB. Test:
  `tests20170/smaller17.js` (outside the repo; every card picture of every
  table before and at five moments of three runs, and every table in the
  garden with and without its glint, all the same).
* **Which continent? (v1.166.0)** - `src/game/continents.js`
  (`GG.Continents`, on `GG.pickTable`, save key and card `continents`): a
  globe in the garden's 93rd table slot. Fourteen famous places and things,
  two for each of the seven continents (Mount Everest and the highest
  peaks; the Sahara and the Nile; the Rockies and the Great Lakes; the
  Andes and the Amazon; Antarctica's ice and its having no one living there
  all the time; the Alps and Europe's rivers; the Great Barrier Reef and
  the koala); each day three, never all one answer. Seven buttons. A world
  map drawn from rough outlines (`LAND`, longitude and latitude), a pin
  drops on the place, the range, river, lakes, desert, reef, ice, research
  hut or koala is drawn in, and the continent lights up in its colour.
  Eight questions, one a day, and nine facts in the notebook under Earth
  and space. Facts from National Geographic Education, "Continent". Uses
  `GG.dr.cardAt`, `GG.dr.cardLabel`, `GG.dr.resultBar` and
  `GG.dr.topCards`. Test: `tests20180/continents.js` (outside the repo).
* **Less to do each frame, part two (v1.166.1)** - `src/core/util.js`
  `GG.collectTables(list, cam)`, called from `drawWorld` in place of the
  loop over every table's `collect`. It keeps each table's spot (looked at
  again when `GG.stationStamp` or the props change, or every 30 calls) and
  asks only the tables within 160 px of the screen (200 below; every
  table's own test is at most 70 px to the side, 20 above, 100 below), and
  every table with no spot yet, as before. Test: `tests20190/fewerasks.js`
  (outside the repo; two worlds from a fresh start, 2,400 frames each with
  jumps from table to table: the same tables drawn in the same order every
  frame and the same pictures; gathering about 11 us, was 30 to 120 us).
* **Which organ? (v1.167.0)** - `src/game/organs.js` (`GG.Organs`, on
  `GG.pickTable`, save key and card `organs`): a body model in the
  garden's 94th table slot. Twelve cards, three each for the heart (a pump
  for blood, four chambers, lub-dub), the lungs (oxygen in, tiny air sacs,
  the diaphragm), the brain (the boss, balance, messages on nerves) and the
  skin (the largest organ, sweating, keeping germs out); each day three,
  never all one answer. The model shows the organ at work: blood sent out
  to the arms and legs, air in and out of the windpipe, messages down the
  spinal cord, the skin glowing with sweat drops and germs kept out. Eight
  questions, one a day, and nine facts in the notebook under Animals.
  Facts from Nemours KidsHealth's pages for kids on the heart, the lungs,
  the brain and the skin. Test: `tests20200/organs.js` (outside the repo).
* **Less to do each frame, part three (v1.167.1)** - `src/core/util.js`
  `GG.tablesKnown()` keeps where every table stands (looked at again when
  `GG.stationStamp` or the props change, or 30 frames on, by
  `GG.frameNo`), and `GG.collectTables` and the table loop in
  `updateWorld` share it: a table more than 120 px from her either way is
  not asked whether she is near (each reaches 50 px to the side and about
  55 below). Test: `tests20210/nearask.js` (outside the repo; two worlds
  from a fresh start with jumps to every table's front and round its edge:
  the same button every frame and the same tables drawn).
* **Where is Earth's water? (v1.168.0)** - `src/game/earthwater.js`
  (`GG.EarthWater`, on `GG.pickTable`, save key and card `earthwater`): a
  water model in the garden's 95th table slot. Twelve clues, three each for
  the oceans (nearly all of it, salt water, up into the sky), ice and
  glaciers (frozen fresh water, mostly in Antarctica, snow pressed down),
  groundwater (in tiny spaces, pumped up by wells, thirty percent) and lakes
  and rivers (Lake Baikal, mostly fresh, creeks and streams); each day
  three, never all one answer. A cut-open slice of land: the waves send
  vapour up, snow falls on the glacier, water creeps through the rock and up
  the well, or the river runs, and that part is ringed. Eight questions,
  one a day, and nine facts in the notebook under Earth and space. Facts
  from the USGS Water Science School. Test: `tests20220/earthwater.js`
  (outside the repo).
* **A smaller game, part seventeen (v1.168.1)** - `src/core/util.js`:
  `GG.dr.sprite(T, oy, h, paint)` (the start and end of 83 tables'
  `sprite`, a canvas 52 by h at three times the size with the table's foot
  at 26, oy; `paint(c)` draws on it) and `GG.dr.ctx(T, v, cv)` (the start of
  81 cards' `draw`: the canvas's context, sized for the screen, or null when
  the card is not open). Moved word for word (`/tmp/part18.py`); dist 4.351
  MB to 4.332 MB. Test: `tests20230/smaller18.js` (outside the repo; every
  card picture of every table before and at five moments of three runs,
  every table in the garden with and without its glint, and the question
  it asks, all the same).
* **Which kind of energy? (v1.169.0)** - `src/game/energy.js` (`GG.Energy`,
  on `GG.pickTable`, save key and card `energy`): an energy table in the
  garden's 96th slot. Twelve cards, two each for light (sunshine, radio
  waves), heat (deep in the Earth, faster particles), motion (the wind, down
  a steep hill), sound (a twanging string, a drum), electrical (lightning,
  along a wire) and chemical (a battery, coal and gas); each day three,
  never all one answer. Six buttons. Each card has its own little picture
  that comes alive once answered. Eight questions, one a day, and nine
  facts in the notebook under Electricity. Facts from the U.S. Energy
  Information Administration's Energy Kids, "Forms of energy". Uses
  `GG.dr.sprite`, `GG.dr.ctx` and `GG.dr.cardAt`. Test:
  `tests20240/energy.js` (outside the repo).
* **Less drawn off the edges (v1.169.1)** - `src/render/propart.js`:
  `GG.stampFrame` reads the game canvas's size in device pixels once a
  frame (`__cw`, `__ch` on the watched context; `resize()` in `main.js`
  clears it). A stamped prop's strips are each tested with the very matrix
  they are drawn with, and a strip two pixels clear of every edge is not
  drawn; `GG.offScreen(c, x, y, w, h)` does the same test for one picture
  under the canvas's own upright matrix, used by tree crowns (`stamp`),
  ripe crops (`fruitart.js`) and sprited plants (`plantart.js`). Any other
  canvas, or a turned matrix, draws as before. About 224 to 123 pictures a
  frame on a 411x845 phone, 383 to 235 at 1280x720. Test:
  `tests20250/offedge.js` (outside the repo; 40 screens at home, round the
  tables, in the wilds and indoors, standing and walking, at both sizes,
  pixel for pixel the same).
* **Up through the sky (v1.170.0)** - `src/game/skylayers.js`
  (`GG.SkyLayers`, on `GG.pickTable`, save key and card `skylayers`, ids
  `ky-`): a sky tower in the garden's 97th table slot. Twelve cards: three
  for the troposphere (rain and storms, water vapour, climbing higher), two
  for the stratosphere (the ozone layer, warmer going up), three for the
  mesosphere (a shooting star, the coldest air, the highest clouds), two for
  the thermosphere (the Space Station, the aurora) and two for the
  exosphere (air drifting away, the very outside); each day three, never all
  one answer. Five buttons. Each card has its own little picture that comes
  alive once answered, and the tower at the side lights up its layer. Eight
  questions, one a day, and nine facts in the notebook under Earth and
  space. Facts from the UCAR Center for Science Education's "Layers of
  Earth's Atmosphere", NASA Science's "Earth's Atmosphere: A Multi-layered
  Cake" and NASA Space Place's "Earth's Atmosphere". Test:
  `tests20260/skylayers.js` (outside the repo).
* **A smaller game, part eighteen (v1.170.1)** - `src/core/util.js`:
  `GG.dr.circ`, `GG.dr.poly`, `GG.dr.finder(list, first)` (a look-up by
  id; with `first`, the list's first entry when nothing matches),
  `GG.dr.night()` (before 7:00 or from 19:00) and `GG.dr.dusk(c, CW, CH,
  a, lamp)` (a card's night dimming, with or without the warm glow in the
  middle). 124 look-ups by id, 14 dots, 18 shapes, 6 ovals (`GG.dr.ell0`),
  48 night checks and 47 dimmings in 86 table files now use them, by
  `/tmp/part19.py` (outside the repo). Test: `tests20270/smaller19.js`
  (outside the repo; every card's pictures by day and by night, and every
  table in the garden, the same as before).
* **Which ocean? (v1.171.0)** - `src/game/oceans.js` (`GG.Oceans`, on
  `GG.pickTable`, save key and card `oceans`, ids `fv-`): an ocean map in
  the garden's 98th table slot. Twelve cards: three for the Pacific (the
  biggest of all, room for continents, the oldest ocean), two for the
  Atlantic (between continents, named after Atlas), two for the Indian (the
  warmest ocean, the Java Trench), three for the Southern (all round
  Antarctica, the newest name, a mighty current) and two for the Arctic (the
  smallest of all, ice all year); each day three, never all one answer.
  Five buttons. The map is the globe table's own (`GG.Continents.LAND`, and
  now `WATER` for the Caspian), with the five oceans as rough regions
  (`GG.Oceans.SEA`) drawn under the land; once answered the ocean lights
  up, a pin goes in and each card adds its own mark. Eight questions, one a
  day, and nine facts in the notebook under Earth and space. Facts from
  NOAA's National Ocean Service, NOAA Ocean Exploration and National
  Geographic Education. Test: `tests20280/oceans.js` (outside the repo).
* **Less drawn off the edges, part two (v1.171.1)** -
  `src/render/propart.js`: each stamped picture keeps the box round all its
  strips (`sp.box`, made the first time by `boxOf`), and `drawIt` leaves the
  whole picture out, before the canvas's matrix is set, when that box (with
  the same matrix, lean included) lies two pixels clear of the screen.
  About 297 to 131 matrix settings a frame on a 411x845 phone, 531 to 297
  at 1280x720, with the same pictures drawn. Test:
  `tests20290/offwhole.js` (outside the repo; the same 40 screens as
  `tests20250/offedge.js`, pixel for pixel the same).
* **How does heat travel? (v1.172.0)** - `src/game/heatmove.js`
  (`GG.HeatMove`, on `GG.pickTable`, save key and card `heatmove`, ids
  `hm-`): a heat table in the garden's 99th table slot. Twelve cards, four
  each for conduction (a spoon in a pot, a hot pan handle, warm ground,
  cool ground at night), convection (a rising bubble, a boiling pot, a
  puffy cloud, a breeze) and radiation (by a campfire, sunshine, a dark
  road, invisible warm rays); each day three, never all one answer. Three
  buttons. Each card has its own little picture that comes alive once
  answered. Eight questions, one a day, and nine facts in the notebook
  under Materials. Facts from NOAA's JetStream, "The Transfer of Heat
  Energy", and the UCAR Center for Science Education's "Conduction". Test:
  `tests20300/heatmove.js` (outside the repo).
* **A clearer map, part two (v1.172.1)** - `src/ui/today.js`:
  `GG.Today.mapDots()` now puts things to do within 30 of each other on the
  640 by 480 map into one group (each into the first group close enough,
  in `GG.STATIONS` order; the group's middle is the mean of its places),
  and moves the groups apart as it used to move single dots;
  `GG.Today.mapGroups()` gives the groups ({x, y, ks}). `drawMapMarks` in
  `main.js` draws one teal dot per group with any waiting, 11 across with
  the number waiting when that is more than one; `atMap` sends her to the
  waiting one of the tapped group nearest her. About 49 dots for 100
  things to do; place names with a dot on them 8 to 2. The map's note says
  what the numbers mean. Test: `tests20310/mapgroups.js` (outside the
  repo); `tests19760/mapdots.js` and `tests19410/mapgo.js` updated for
  shared dots.
* **Which kind of storm? (v1.173.0)** - `src/game/storms.js`
  (`GG.Storms`, on `GG.pickTable`, save key and card `storms`, ids `sw-`):
  a storm table in the garden's 100th table slot. Twelve cards, three each
  for thunderstorms (a rumble of thunder, a flash in the cloud, a towering
  cloud), tornadoes (a spinning column, on the plains, about 1,200 a year),
  hurricanes (over warm sea, a calm eye, winds of 74 mph) and blizzards (a
  white-out, snow off the ground, three hours or more); each day three,
  never all one answer. Four buttons. Each card has its own gentle little
  picture that comes alive once answered. Eight questions, one a day, and
  nine facts in the notebook under Weather and ice. Facts from NOAA's
  National Severe Storms Laboratory (Severe Weather 101: thunderstorms and
  winter weather), NOAA's "Tornadoes 101" and NOAA SciJinks, "How does a
  hurricane form?". Test: `tests20320/storms.js` (outside the repo).
* **A smaller game, part nineteen (v1.173.1)** - `css/style.css`: the
  rules each table's page repeated with its own two-letter prefix (`say`,
  `guess`, `pick`, `acts`, `note`, `facts` and the rest; not `stage`, whose
  background differs) are now one rule each, with every table's id in its
  selector list, where the first table's rule stood: 1,517 copies gone, 224
  to 163 KB. Each rule keeps its own specificity, and no two rules that can
  style the same element with the same weight changed order. The wiring of
  a new table adds its prefix to every list that names the table before it.
  Test: `tests20330/cssgroup.js` (outside the repo): for 12,933 elements,
  with and without the @media rules, every property's winning value (by
  !important, specificity, then order) is the same as before.
  Also, as in v1.155.1, the What's new words for 1.150 to 1.159 moved from
  `src/data/changelog.js` to `HISTORY.md` (titles stay in the game): 46.5
  to 38 KB.
* **Which layer of the rainforest? (v1.174.0)** - `src/game/rainlayers.js`
  (`GG.RainLayers`, on `GG.pickTable`, save key and card `rainlayers`, ids
  `rl-`): a rainforest model in the garden's 101st table slot. Twelve
  cards, three each for the emergent layer (the tallest trees, seeds with
  wings, small waxy leaves), the canopy (a green roof, pointed tips, the
  busiest layer), the understorey (big, wide leaves, bright flowers, a tree
  frog) and the forest floor (the darkest layer, leaves breaking down,
  shallow roots); each day three, never all one answer. Four buttons. Each
  card has its own little picture that comes alive once answered. Eight
  questions, one a day, and nine facts in the notebook under Plants and
  fungi. Facts from National Geographic Education's "Rain Forest" and the
  Smithsonian Tropical Research Institute's "Rainforest layers". Test:
  `tests20340/rainlayers.js` (outside the repo).
* **A smaller game, part twenty (v1.174.1)** - `index.html` and
  `src/core/util.js`: the 84 tables on `GG.tableBase` whose pages were the
  standard fourteen lines (title, close button, picture, say, guess, pick,
  acts, note, notebook heading, facts list, footer) now keep only the
  page's outer box in place, carrying `data-title`, `data-fav`, `data-w`
  and `data-h`; `GG.tablePage` (called first thing in `GG.tableBase`)
  builds the rest with the same tags, ids, classes and words, and takes
  the four data attributes off. index.html 149 to 101 KB, the single-file
  page 4.418 to 4.380 MB. The wiring of a new table copies the box line.
  Test: `tests20350/tablepage.js` (outside the repo): the whole page, part
  for part, after loading and after every table has been opened, is the
  same as before.
* **Which kind of wetland? (v1.175.0)** - `src/game/wetlands.js`
  (`GG.Wetlands`, on `GG.pickTable`, save key and card `wetlands`, ids
  `wt-`): a wetland model in the garden's 102nd table slot. Twelve cards,
  three each for marshes (cattails and reeds, with the tides, herons and
  otters), swamps (trees in the water, river floodwater, shrubs by a
  stream), bogs (fed by rain, a carpet of moss, a pond filling in) and fens
  (fed by groundwater, less acidic, sedges and flowers); each day three,
  never all one answer. Four buttons. Each card has its own little picture
  that comes alive once answered. Eight questions, one a day, and nine
  facts in the notebook under Earth and space. Facts from the US EPA's
  "Classification and Types of Wetlands". Test: `tests20360/wetlands.js`
  (outside the repo).
* **Easier to tell apart (v1.175.1)** - the little pictures in the garden
  of `src/game/earthlayers.js` (now half a ball cut through, rings for the
  layers), `src/game/oceanzones.js` (a wide tank, waves on top, a fish and
  weed) and `src/game/skylayers.js` (a cloud at its side, a crescent Moon
  over it). Each stood within about 320 px of a table that looked much the
  same (the globe table; each other). Found with `/tmp/lookalike.js`
  (outside the repo: tables within 700 px, pictures compared on an 8 by 8
  grid, then by eye). Test: `tests20370/apart.js` (outside the repo): only
  those three pictures changed, each the same size as before.
* **Which kind of coral reef? (v1.176.0)** - `src/game/reefs.js`
  (`GG.Reefs`, on `GG.pickTable`, save key and card `reefs`, ids `rz-`): a
  reef model in the garden's 103rd table slot. Eleven cards: four for
  fringing reefs (right by the shore, the most common kind, round a
  volcano, 10,000 years), three for barrier reefs (across a lagoon, a
  sinking island, the Florida Keys) and four for atolls (a ring of coral, a
  volcano sunk, islands on a ring, round or oval); each day three, never
  all one answer. Three buttons. Each card has its own little picture that
  comes alive once answered. Eight questions, one a day, and nine facts in
  the notebook under Earth and space. Facts from NOAA's National Ocean
  Service ("What are the three main types of coral reefs?" and the Corals
  tutorial's "Types of reefs") and NOAA's Florida Keys National Marine
  Sanctuary ("Coral Reefs"). Test: `tests20380/reefs.js` (outside the
  repo).
* **Less work in dry places (v1.176.1)** - `src/game/fishing.js`
  `stock()`: when `randomWaterPoint` finds no fishable spot (both looks,
  40 tries each), stocking rests until half a second has passed or she has
  walked 80 px (`_dryT`, `_dryX`, `_dryY`). Out west, looks a frame 2.00
  to about 0.13. Also the What's new words for 1.160 to 1.169 moved to
  `HISTORY.md`. `tests19870/tidy.js`'s budget for the single-file page is
  now 4.5 MB (each new table adds about 20 KB). Test:
  `tests20390/dryfish.js` (outside the repo).
* **Which kind of glacier? (v1.177.0)** - `src/game/glaciers.js`
  (`GG.Glaciers`, on `GG.pickTable`, save key and card `glaciers`, ids
  `gc-`): a glacier model in the garden's 104th table slot. Twelve cards,
  three each for ice sheets (covering Antarctica, spreading every way,
  continent-sized), valley glaciers (a giant tongue, between the walls, up
  in the mountains), tidewater glaciers (reaching the sea, icebergs break
  off, Chenega Glacier) and piedmont glaciers (a fan of ice, out onto a
  plain, Malaspina Glacier); each day three, never all one answer. Four
  half-width buttons. Each card has its own little picture that comes alive
  once answered. Eight questions, one a day, and nine facts in the notebook
  under Weather and ice. Facts from the National Snow and Ice Data
  Center's "Science of glaciers" and the US Geological Survey's "Glacier
  types" (Open-File Report 2004-1216). Test: `tests20400/glaciers.js`
  (outside the repo).
* **A smaller game, part twenty-one (v1.177.1)** - `GG.dr.dayPick(key,
  list, per, field)` in `src/core/util.js` is the day's cards for the 34
  tables whose `order()` was the same loop word for word (day order by
  `GG.answerOrder(key + '-order')`, never all one answer); each keeps a
  one-line `order()` so nothing else changes. In `css/style.css` the 114
  `#xx-stage` rules that differed only by `background` now share their other
  declarations in five selector lists, each table keeping a
  `#xx-stage{background:...}` of its own (164,399 to 150,471 bytes). Tests:
  `tests20410/orders.js` (every table's cards for 90 days, the same) and
  `tests20410/cssgroup2.js` (every element's winning style values the same,
  on the page as the game builds it) (outside the repo).
* **Which kind of desert? (v1.178.0)** - `src/game/deserts.js`
  (`GG.Deserts`, on `GG.pickTable`, save key and card `deserts`, ids `ds-`):
  a desert model in the garden's 105th table slot. Twelve cards, three each
  for trade wind deserts (dry winds, the Sahara, sunshine on sand), rain
  shadow deserts (behind the mountains, rain on one side, the Turpan
  Depression), coastal deserts (a cold current, fog from the sea, the
  Atacama) and polar deserts (cold and dry, rock and gravel, the Dry
  Valleys); each day three, never all one answer (`GG.dr.dayPick`). Four
  half-width buttons. Each card has its own little picture that comes alive
  once answered. Eight questions, one a day, and nine facts in the notebook
  under Earth and space. Facts from the US Geological Survey's "Deserts:
  Geology and Resources" (its page on the types of deserts). Test:
  `tests20420/deserts.js` (outside the repo).
* **Names that never sit on each other (v1.178.1)** - `GG.mapLabelLayout`
  in `src/main.js`: another name's box counts 50 against a spot (it was 2),
  so a name gives way to a name before a dot; and after the first pass, up
  to three rounds where each name that still touches something looks again
  with every other name in place (`place`, `put`, `covers(x, y, w,
  skip)`). Orchard and Cherry had overlapped since 1.172.1 grouped the teal
  dots. Tests: `tests19550/maplabels.js` passes again, and
  `tests20430/maplabels2.js` counts names under the teal dots as they are
  drawn now (3) and checks no two names overlap (outside the repo).
* **Which kind of weather front? (v1.179.0)** - `src/game/fronts.js`
  (`GG.Fronts`, on `GG.pickTable`, save key and card `fronts`, ids `fr-`):
  a weather map board in the garden's 106th table slot. Twelve cards, three
  each for cold fronts (cold air pushes in, blue triangles, storms then
  clear), warm fronts (warm air moves in, red half circles, clouds come
  lower), stationary fronts (not moving, red and blue, rain that stays) and
  occluded fronts (catching up, a purple line, a grown-up storm); each day
  three, never all one answer. A shared `front()` draws each kind's map
  symbol along a path, in the pictures and the key. Four half-width
  buttons. Eight questions, one a day, and nine facts in the notebook under
  Weather and ice. Facts from NOAA's JetStream ("How to read surface
  weather maps") and NOAA NESDIS ("How to read a weather map"). Test:
  `tests20440/fronts.js` (outside the repo).
* **The map opens sooner (v1.179.1)** - `src/main.js`: `mapRows(W, n)`
  works out the map's colour for each 20 px square (`_mapDots`, the palette
  in first-seen order, as before) a few rows at a time: two a frame as the
  last title warm-up step (`WARM_CACHES`), one a spare frame in the garden
  once every place is found, and the rest at once if the map opens first.
  `GG.mapLabelLayout` gives each name only the dots and names that can
  touch any of its nudged spots (`MAP_NUDGE.x0` and so on), counts names
  first, and stops counting once a spot cannot beat the best so far. First
  opening about 200 ms to 40 ms in the test harness. Tests:
  `tests20450/mapsame.js` (the same map picture, opened at once or later)
  and `/tmp/laycmp.js`-style layout hashes (outside the repo).
* **Which layer of soil? (v1.180.0)** - `src/game/soillayers.js`
  (`GG.SoilLayers`, on `GG.pickTable`, save key and card `soillayers`, ids
  `sz-`): a model of the ground cut open in the garden's 107th table slot.
  Fifteen cards, three each for the organic layer (fallen leaves, dark with
  humus, sometimes missing), topsoil (where roots grow, minerals and humus,
  darker than below), subsoil (washed down here, clay builds up, lighter
  and denser), parent material (what soil came from, broken-up rock, above
  the bedrock) and bedrock (solid rock, not soil at all, near or far down);
  each day three, never all one answer. Five half-width buttons; once
  answered, a little cut through the ground (`profile`) lights the layer.
  Eight questions, one a day, and nine facts in the notebook under Earth
  and space. Facts from the Soil Science Society of America's Soils 4
  Teachers ("Soil Horizons") and the USDA NRCS booklet "From the Surface
  Down". Test: `tests20460/soillayers.js` (outside the repo).
* **A smaller game, part twenty-two (v1.180.1)** - `tests/build.js`:
  `bare()` now runs a line on into the next when it ends with `;`, `{`,
  `,`, `(`, `[` or `:`, or with `}` just before a line that starts with
  `}`, `)`, `]`, `,` or `;` (never where the browser would add a missing
  semicolon), and drops the `0` of a number like `0.5` (not after `?`).
  The one-file pages go from about 98,000 lines to 9,000 and 4.48 MB to
  4.37 MB. `src/game/deserts.js`: the coast card's Tropic label is 16 px.
  Test: `tests20470/joined.js` (outside the repo) parses every script
  squeezed the old way and the new way and finds the same tree in all 213.
* **Which kind of plate boundary? (v1.181.0)** - `src/game/plateedges.js`
  (`GG.PlateEdges`, on `GG.pickTable`, save key and card `plateedges`, ids
  `pe-`): a model of two pieces of crust in the garden's 108th table slot.
  Twelve cards, four each for pulling apart (the Mid-Atlantic Ridge,
  Iceland, the East African Rift, the Red Sea), pushing together (the
  Andes, the Himalayas, the Mariana Trench, the Aleutian Islands) and
  sliding past (the San Andreas Fault, the Point Reyes fence, zig-zag
  ridges on the sea floor, the Pinnacles rocks); each day three, never all
  one answer. Three buttons; once answered, a little sign in the corner
  (`motion`) shows which way the plates move. Eight questions, one a day,
  and nine facts in the notebook under Earth and space. Facts from the US
  Geological Survey's "This Dynamic Earth" ("Understanding plate
  motions") and the National Park Service's "Transform Plate Boundaries".
  Test: `tests20480/plateedges.js` (outside the repo).
* **Quicker to check where the tables stand (v1.181.1)** - `src/core/util.js`
  `GG.tableSpot`: a table whose stamp has changed asks only the table just
  before it for its place (`P.spot()`), and compares its own list of the
  earlier tables' places (`_spotOlds`, two rounded numbers a table, kept by
  `keepSpots`) with that table's list and place (`sameAfter`). Only when the
  table before it has no such list (the first tables, with their own
  finders) or no place yet does it ask every earlier table, as before, and
  compare (`sameSpots`); the long joined text key is gone. Title finds
  about 330 ms to 210 ms (test harness), all tables' places asked again
  after a change 3.2 ms to 0.3 ms. Test: `tests20490/spotchain.js` (outside
  the repo): the same places at every step for four seeds, with Play at
  once or after the title, and a table that moves still moves the ones
  after it.
* **Which kind of metamorphosis? (v1.182.0)** - `src/game/metamorph.js`
  (`GG.Metamorph`, on `GG.pickTable`, save key and card `metamorph`, ids
  `mm-`): a board of an insect growing up in the garden's 109th table
  slot. Twelve cards, six each for complete metamorphosis (butterfly,
  ladybird, honeybee, ant, house fly, a young insect resting in a case) and
  incomplete metamorphosis (grasshopper, dragonfly, cricket, praying
  mantis, earwig, a life with only three stages); each day three, never
  all one answer. Two buttons. Before answering, the game's own picture of
  the adult (`GG.BugArt`); after, its stages in a row (`stages`: `eggs`,
  `larva`, `pupa`, `nymph` drawn for each kind of young), with arrows and
  a dashed line back round to the egg. Eight questions, one a day, and
  nine facts in the notebook under Animals. Facts from the Illinois
  Natural History Survey ("Metamorphosis"), the University of Nebraska
  ("Insects with complete metamorphosis"), Ask a Biologist ("Complete
  metamorphosis", "Incomplete metamorphosis") and the Australian Museum
  ("Metamorphosis: a remarkable change"). Test: `tests20500/metamorph.js`
  (outside the repo).
* **Words that fit (v1.182.1)** - the `secret` line under each kind in
  the key panel of twelve tables (`awake`, `deserts`, `fronts`, `machines`,
  `plateedges`, `plantgroups`, `renew`, `skybodies`, `soillayers`,
  `statechange`, `storms`, and `volcano`'s parts) is drawn at 15px in 160
  pixels; thirty of them measured wider and were squeezed. Each is now
  reworded to fit (all at or under 1.06 of the space), meaning kept. The
  continents card `rivers` is named "Danube and Rhine" so it fits in
  `topCards` once ticked.
* **Solar or lunar eclipse? (v1.183.0)** - `src/game/eclipses.js`
  (`GG.Eclipses`, on `GG.pickTable`, save key and card `eclipses`, ids
  `ec-`): a model of the Sun, the Moon and Earth on wires in the garden's
  110th table slot. Twelve cards, six each for a solar eclipse (the Moon
  in the way, dark in the day, the corona, an annular ring, a crescent
  Sun, eclipse glasses) and a lunar eclipse (Earth in the way, a red Moon,
  only at full moon, seen from the night side, safe to watch, a few hours);
  each day three, never all one answer. Two buttons. After answering, the
  model shows that card's eclipse. Eight questions, one a day, and nine
  facts in the notebook under Earth and space. Facts from NASA Space Place
  ("Lunar eclipses and solar eclipses"), NASA Science ("Types of
  eclipses") and NASA's March 2025 total lunar eclipse page (its general
  parts). Test: `tests20520/eclipses.js` (outside the repo).
* **Signs you can read (v1.183.1)** - `src/render/propart.js` `P.sign`:
  the words on the garden's signs are `r * 0.5` (13px) instead of
  `r * 0.36` (9px), the board is the words' width plus `r * 0.7`, and the
  stamped picture's box is 2.6 radii each side (was 2.2) so the widest,
  "Dog's Paradise", still fits. `src/render/yardart.js` `sign`: a
  habitat's name starts at 12px and steps down to 8px only if it will not
  fit (was 9 to 7).
* **Which phase of the Moon? (v1.184.0)** - `src/game/moonphases.js`
  (`GG.MoonPhases`, on `GG.pickTable`, save key and card `moonphases`,
  ids `mp-`): a dark blue board with three Moon shapes in the garden's
  111th table slot. Twelve cards for five answers: new moon (2),
  crescent (3), quarter (3), gibbous (2) and full moon (2); each day
  three, never all one answer. Five buttons. Before answering, the sky
  for that card (`skyScene`, the Moon drawn by `phase`: how much of its
  face is lit and on which side, as seen from the Northern Hemisphere);
  after, a view from far above (`above`): sunlight from the left, Earth,
  and the Moon on its way round with its sunny half towards the Sun, the
  exact phase's name and how it looks from Earth. Eight questions, one a
  day, and nine facts in the notebook under Earth and space. Facts from
  NASA Science ("Moon Phases") and NASA Space Place ("What are the Moon's
  phases?"). Test: `tests20540/moonphases.js` (outside the repo).
* **Words that fit, part two (v1.184.1)** - a sweep (`/tmp/sweep.js`,
  outside the repo) draws every card of every table that uses
  `GG.dr.cardAt` before, half way and after its answer (1,317 pictures)
  and lists any `fillText` squeezed past 1.06 of its `maxWidth` or running
  off the canvas. Three were left: `river` `mouth` secret, now "Where it
  joins the sea"; `glaciers` card `chenega` label, now "Chenega Glacier";
  `plateedges` card about Iceland, its North American Plate label given
  166 pixels (was 150). None run off the canvas.
* **Soft, medium or hard? (v1.185.0)** - `src/game/hardness.js`
  (`GG.Hardness`, on `GG.pickTable`, save key and card `hardness`, ids
  `mh-`): a mineral scratch kit in the garden's 112th table slot. Twelve
  cards: soft, which a fingernail (about 2.5) scratches (talc,
  soapstone, gypsum); medium, which a knife blade (about 5.5) scratches
  (calcite, fluorite, apatite, a mystery piece); hard, which scratches
  glass (feldspar, quartz, topaz, ruby and sapphire, diamond). Each day
  three, never all one answer. Three buttons. Each mineral is drawn by
  shape (`piece`: lump, block, blade, rhomb, cube, prism, a pair, an
  octahedron); after answering, a fingertip or a knife scratches it, or
  it scratches a glass plate, and a marker slides along Mohs scale
  (`scale`) to its number. Eight questions, one a day, and nine facts in
  the notebook under Earth and space. Facts from the National Park
  Service ("Mohs Hardness Scale"), the US Geological Survey ("Natural
  Gemstones"), the Minerals Education Coalition ("Soft as a Baby's
  Skin") and the Open University ("Minerals and the crystalline state",
  Hardness). Test: `tests20560/hardness.js` (outside the repo).
* **The Decoration Box opens sooner (v1.185.1)** - `src/ui/shop.js`:
  each little picture comes from `picture(key, draw)`, which keeps the
  canvas in `PICS` (keyed by the decoration's id, with `|dark` for the
  shadow of a fruit not yet picked, or `bg|` and the scene's id) and
  queues its drawing in `JOBS`. `refresh` draws the first 16 at once and
  `work` the rest over the next frames, at most 12 or about 6 ms a frame.
  A purchase calls `refresh` again, which reuses every picture already
  drawn. `GG.UI.whenFreed['screen-shop']` empties both when the box
  closes, after its canvases are let go as before. Test harness: opening
  250 ms to about 22 ms, a purchase 259 ms to 12 ms, and all 134 pictures
  the same once drawn (`/tmp/shopsame.js`, outside the repo).
* **Who carries the pollen? (v1.186.0)** - `src/game/pollinate.js`
  (`GG.Pollinate`, on `GG.pickTable`, save key and card `pollinate`, ids
  `po-`): a box of flowers in the garden's 113th table slot. Twelve
  cards, three each for the wind (grass flowers, pines and firs, plain
  flowers with no petals), insects (a bee's landing platform, a
  butterfly's tube and landing pad, a moth's sweet smell at night), birds
  (a red tube with no smell, somewhere to perch, the trumpet creeper) and
  bats (the saguaro cactus, a big pale flower at night, banana
  flowers); each day three, never all one answer. Four buttons. After
  answering, a gust full of pollen blows through, or the game's own bee,
  monarch or hawk moth (`GG.BugArt`), a hummingbird (`hummer`) or a bat
  (`bat`) comes to the flower. Eight questions, one a day, and nine facts
  in the notebook under Plants and fungi. Facts from the US Forest
  Service ("Pollinator Syndromes", "Wind and Water Pollination", "Bird
  Pollination", "Bat Pollination"). Test: `tests20580/pollinate.js`
  (outside the repo).
* **The bee hotel rests in winter (v1.186.1)** - `src/game/beehotel.js`:
  `Hotel.winter()` is `GG.Snow.season()` (December to February, the
  months of the garden's snow), and `workTime()` is false then, so no
  mother arrives (`arrive`), none builds and none hatches (`hatching`
  waits for work time). The prompt, the panel's heading (`bh-kick`) and
  its line (`bh-state`) say it is resting, or that young ones wait for
  spring; used tunnels can still be swapped. Once a session, near it in
  winter, a note says why. Test: `tests20590/hotelwinter.js` (outside
  the repo): in winter nobody moves in and ready young stay inside; with
  `GG.Snow.force = false` a mother moves in and young come out, as before.
* **Spring tide or neap tide? (v1.187.0)** - `src/game/tides.js`
  (`GG.Tides`, on `GG.pickTable`, save key and card `tides`, ids `tg-`):
  a tide post in the garden's 114th table slot. Twelve cards, six each
  for spring tides (new moon, full moon, all in a line, the highest
  highs, extra rock pools, an eclipse day) and neap tides (first
  quarter, third quarter, at a right angle, the smallest difference,
  pulling against each other, a week after full moon); each day three,
  never all one answer. Two buttons. Before answering, the sky for that
  card (`skyScene`) over a shore with a striped post (`shore`); after,
  the sea rises and falls far or a little, and a view from above
  (`above`) shows the Sun, Earth with its water bulge and the Moon in a
  line or at a right angle. Eight questions, one a day, and nine facts in
  the notebook under Earth and space. Facts from NOAA ("Tides") and NOAA
  NESDIS ("What Causes Tides?"). Test: `tests20600/tides.js` (outside the
  repo).
* **The notebook opens sooner (v1.187.1)** - `src/ui/notebook.js`: each
  page's `ul.facts` is left empty and filled by `fill()` on the first
  click of its `summary` (or a `toggle` of its `details`). `open` keeps
  the list while the pages' ids (`_key`) are the same, and only shuts any
  open page (`_dets`); a new page makes it again. The scroll box is found
  inside `#screen-notebook`. Test harness: with 115 pages, the first
  opening about 50 to 27 ms and later ones about 2 ms, and with every page
  open the words are the same as 1.187.0 (`tests20610/notebookfast.js`,
  outside the repo).
* **Spiral, elliptical or irregular? (v1.188.0)** - `src/game/galaxies.js`
  (`GG.Galaxies`, on `GG.pickTable`, save key and card `galaxies`, ids
  `gx-`): a star chart in the garden's 115th table slot. Twelve cards,
  four each for spiral galaxies (the Milky Way, Andromeda, a giant
  pinwheel, stars being born in the arms), elliptical galaxies (Messier
  87, a smooth oval, old red stars, stars that go every which way) and
  irregular galaxies (the Magellanic Clouds, a blob, toothpicks and
  rings, one pulled out of shape); each day three, never all one answer.
  Three buttons. The galaxies are drawn from a fixed set of star dots
  worked out once (`spiralDots`), soft glows (`glow`) and clumps
  (`irregular`); after answering, a spiral turns, an elliptical's stars
  go round every which way, and an irregular twinkles. Eight questions,
  one a day, and nine facts in the notebook under Earth and space. Facts
  from NASA Science ("Galaxies: Types", the Universe glossary, the
  Hubble Messier catalogue's "Messier 87"), NASA Goddard's Imagine the
  Universe! ("Galaxies") and NASA Space Place ("What Is a Galaxy?").
  Test: `tests20620/galaxies.js` (outside the repo).
* **A tidier notebook, part two (v1.188.1)** - `src/ui/notebook.js`: the
  notebook's Earth and space topic (25 pages) is split into Rocks and the
  land (10), Rivers and oceans (7) and Space (7), and the sky layers table
  joins Weather and ice. `GG.Quiz.today` already takes its three questions
  from different topics where it can, so it now has more to choose from.
  Tests: `tests19221/topics.js` and each table's own test (outside the
  repo).
* **Rain, snow, freezing rain or hail? (v1.189.0)** - `src/game/precip.js`
  (`GG.Precip`, on `GG.pickTable`, save key and card `precip`, ids `pq-`):
  a weather window in the garden's 116th table slot. Twelve cards, three
  each for rain (warm all the way, melted on the way, too heavy to
  float), snow (cold all the way, beautiful shapes, frosty graupel),
  freezing rain (freezes as it lands, a thin cold layer, icy roads) and
  hail (carried upwards, big as a golf ball, layers of ice); each day
  three, never all one answer. Four buttons. Before answering, the card's
  own picture; after, it falls from the cloud (`falling`) and a strip at
  the side (`strip`, from `AIR`) shows where the air is above or below
  freezing on the way down. Eight questions, one a day, and nine facts in
  the notebook under Weather and ice. Facts from NOAA NESDIS SciJinks
  ("What Is Precipitation?", "What Makes It Rain?"), the National Weather
  Service ("Winter Precipitation Types") and NOAA NSSL ("Severe Weather
  101: Hail Basics"). Test: `tests20640/precip.js` (outside the repo).
* **A smaller game, part twenty-three (v1.189.1)** - `GG.pickTable` in
  `src/core/util.js` gives a table the usual `right` (the card's `k`),
  `choices` (its `KINDS`, two to a row from four kinds up), `rest` and
  `done` when it does not give its own, and 40 tables drop those lines.
  The What's new entries for 1.170 to 1.179 keep only their titles; what
  they said is in HISTORY.md. The one-file copy goes from 4.53 to 4.52 MB.
  Every table's answers, buttons and words compared before and after
  (`/tmp/picksame.js`, outside the repo).
* **Red, yellow or blue star? (v1.190.0)** - `src/game/starcolours.js`
  (`GG.StarColours`, on `GG.pickTable` with its usual answers and
  buttons, save key and card `starcolours`, ids `kc-`): a star lamp in the
  garden's 117th table slot. Twelve cards, four each for red stars
  (Betelgeuse, Proxima Centauri, the coolest stars, most stars of all),
  yellow stars (our Sun, in between, halfway through, a future red giant)
  and blue stars (Rigel, the hottest stars, Orion's other stars, hotter
  than the Sun); each day three, never all one answer. Three buttons.
  Stars are drawn white until she answers, then in their own colour;
  Orion is drawn as he stands, Betelgeuse at his shoulder and Rigel at
  his knee. The key is a bar from hot (blue) to cool (red). Eight
  questions, one a day, and eight facts in the notebook under Space.
  Facts from NASA Goddard's Imagine the Universe! ("Ask an
  Astrophysicist: Stars"), NASA's Astronomy Picture of the Day ("Orion's
  Star Colors") and NASA Science ("Stars: Types"). Test:
  `tests20660/starcolours.js` (outside the repo).
* **How to play, up to date (v1.190.1)** - `index.html`: How to play
  gains two rows, Find things out (the things to do near the house and
  the science notebook) and Find your way (the Garden Menu's map and its
  list of things to do today, whose Go button walks her there). Test:
  `tests20670/howto.js` (outside the repo).
* **Fold, block or volcanic mountain? (v1.191.0)** - `src/game/mountains.js`
  (`GG.Mountains`, on `GG.pickTable` with its usual answers and
  buttons, save key and card `mountains`, ids `mn-`): a mountain model in
  the garden's 118th table slot. Twelve cards, four each for fold
  mountains (the Himalayas, Mount Everest, the Alps, the Appalachians),
  block mountains (the Teton Range, big earthquakes on the Teton Fault,
  the Great Basin ranges, blocks like books on a shelf) and volcanic
  mountains (Mauna Kea, Mauna Loa, the Hawaiian Islands, a chain over a
  sinking plate); each day three, never all one answer. Three buttons.
  The land is drawn plain until she answers, then opens to show its
  inside: bent rock layers with arrows pushing in, flat layers broken
  along a dashed fault with one side lifted, or lava layers over a pipe
  of magma. Eight questions, one a day, and ten facts in the notebook
  under Rocks and the land. Facts from National Geographic Education
  ("Fold Mountain"), the USGS ("This Dynamic Earth: The Himalayas",
  "Young mountains, old rocks", "How big are Hawaiian volcanoes?"), NOAA
  ("What is the highest point on Earth?") and the National Park Service
  ("Mountain Building", "Tectonic Landforms and Mountain Building",
  "Teton Fault", Great Basin "Mountains", "Shield Volcanoes"). Test:
  `tests20680/mountains.js` (outside the repo).
* **Smoother galaxy cards (v1.191.1)** - `src/game/galaxies.js`: timing
  every table's card while it plays (`/tmp/drawtime.js`, outside the
  repo) showed the galaxy cards slowest, about 6 ms a frame in the test
  browser. The three key icons (a spiral alone is about 460 stars) and the
  starry background are now painted once for each screen sharpness and
  copied with `drawImage`; the stars set their brightness through
  `globalAlpha` and change `fillStyle` only when their colour changes.
  About 6 to 3.4 ms a frame; the test's 112 pictures match the old ones
  as closely as two runs of the old code match each other.
* **Taproot, fibrous or aerial roots? (v1.192.0)** - `src/game/roots.js`
  (`GG.Roots`, on `GG.pickTable` with its usual answers and buttons, save
  key and card `roots`, ids `ro-`): a root box in the garden's 119th
  table slot. Twelve cards, four each for taproots (a dandelion, kept for
  life, the seed's first root, two seed leaves), fibrous roots (lawn
  grass, holding the soil on a bank, one seed leaf, near the surface) and
  aerial roots (corn's prop roots, an orchid on a branch, a banyan tree, a
  screwpine on stilts); each day three, never all one answer. Three
  buttons. The plant is drawn without its roots until she answers, then
  they grow in: down into the soil, seen as if through glass, or out into
  the air. Eight questions, one a day, and nine facts in the notebook
  under Plants and fungi. Facts from OpenStax Biology ("Roots",
  "Angiosperms") and the University of Minnesota's horticulture textbook
  ("Roots"). Test: `tests20700/roots.js` (outside the repo).
* **A smaller game, part twenty-four (v1.192.1)** - `src/data/changelog.js`:
  the What's new entries for 1.180 to 1.189 keep only their titles (what
  they said is in HISTORY.md), and every title-only entry is written as
  one short string, version and title, turned back into the same
  `{ v, title, lines: [] }` objects when the script runs
  (`/tmp/mvhist4.js`, outside the repo, checks the list is identical).
  `tests/build.js` no longer writes a comment naming each script in the
  one-file pages. The one-file copy goes from 4.568 to 4.544 MB.
* **Weather or climate? (v1.193.0)** - `src/game/climate.js` (`GG.Climate`,
  on `GG.pickTable` with two half-width buttons, save key and card
  `climate`, ids `cv-`): a climate calendar in the garden's 120th table
  slot. Twelve cards, six weather (a rainstorm, two days of snow, rain
  then snow, rain a few blocks away, a record high, one hot afternoon) and
  six climate (snowy in January, humid in July, a 30-year average, desert
  or tundra, the Big Island's 10 or 11 zones, what you expect); each day
  three, never all one answer. After she answers, a time line under the
  picture shows one day of a week lit up, or thirty years filling in with
  a line for their average. Eight questions, one a day, and nine facts in
  the notebook under Weather and ice. Facts from NOAA NESDIS ("What's the
  Difference Between Weather and Climate?") and NOAA ("What's the
  difference between climate and weather?", "Understanding Climate
  Normals"). Test: `tests20720/climate.js` (outside the repo).
* **Smoother map cards (v1.193.1)** - `src/game/continents.js` and
  `src/game/oceans.js`: the sea, grid, continents and Caspian Sea are
  painted once for each screen sharpness into canvases and copied with
  `drawImage`; per frame only the lit continent (with the Caspian over
  it) or the lit ocean (between the sea and the land layers) is drawn.
  The ocean card keeps its land layer only once the globe table's land is
  there. In the test browser about 2.8 to 1.1 ms a frame for the globe
  and 2.1 to 0.7 ms for the oceans; the tests' pictures match the old
  ones to within 0.02% of their pixels.
* **Physical, chemical or biological weathering? (v1.194.0)** -
  `src/game/weathering.js` (`GG.Weathering`, on `GG.pickTable` with its
  usual answers and buttons, save key and card `weathering`, ids `wg-`):
  a weathering rock in the garden's 121st table slot. Twelve cards, four
  each for physical weathering (ice in a crack, salt crystals, Half Dome,
  hot days and cold nights), chemical weathering (limestone caves, rocks
  that rust, the Leshan Giant Buddha in acid rain, worn carved letters)
  and biological weathering (tree roots, mosses, a mole's tunnels,
  prairie dog burrows); each day three, never all one answer. The picture
  shows it happening once she answers: the crack opening, the rock
  changing colour or hollowing out, or roots, moss and tunnels growing.
  Eight questions, one a day, and nine facts in the notebook under Rocks
  and the land. Facts from National Geographic Education ("Weathering").
  Test: `tests20740/weathering.js` (outside the repo).
* **A smaller game, part twenty-five (v1.194.1)** - `src/core/util.js`:
  `GG.dr.cardDraw` draws a card (picture, happening or '?', answer bar,
  card name, today's three cards) for the 27 tables whose `draw` was the
  same twenty lines, each now one call with its own scene, effect and
  question-mark spot; `GG.tableFields`, run first in `GG.tableBase` and
  `GG.pickTable`, gives a table its starting values (`v`, `open_`,
  `_ticks`, the spot fields, `_entry` with the table's key) where it
  leaves them out, so 102 tables drop that line. The one-file copy goes
  from 4.581 to 4.555 MB.
* **Hinge, ball-and-socket or pivot joint? (v1.195.0)** -
  `src/game/joints.js` (`GG.Joints`, on `GG.pickTable` with its usual
  answers and buttons, save key and card `joints`, ids `jt-`): a posing
  figure in the garden's 122nd table slot. Twelve cards, four each for
  hinge joints (bending an elbow or a knee, straightening an arm or a
  leg), ball-and-socket joints (arm circles, reaching up high, leg
  circles, swinging a leg out) and pivot joints (shaking your head,
  looking left and right, palm up and palm down, flipping a hand over);
  each day three, never all one answer. Once she answers, a wooden
  figure makes the move with that joint lit up. Eight questions, one a
  day, and ten facts in the notebook under Animals. Facts from NIAMS
  (National Institutes of Health, "Health Lesson: Learning About
  Joints") and Lumen Learning's "Joints and Skeletal Movement" (from
  OpenStax Biology). Test: `tests20760/joints.js` (outside the repo).
* **A smaller game, part twenty-six (v1.195.1)** - `src/core/util.js`:
  `GG.dr.keyPanel` draws the key beside a card (the white panel, its
  heading, the answer's clue at the foot) for the 35 tables whose
  `effect` began and ended the same way, each passing only its heading,
  its rows and, where it differs, the panel's place; `GG.dr.keyLit` is
  the highlight behind the right answer's row (33 places). `GG.pickTable`
  writes the note under the cards from the place's name (`at`) for the 77
  tables whose note said the same thing. The one-file copy goes from
  4.573 to 4.553 MB.
* **Meteoroid, meteor or meteorite? (v1.196.0)** - `src/game/meteors.js`
  (`GG.Meteors`, on `GG.pickTable` with its usual answers and buttons,
  save key and card `meteors`, ids `me-`): a space rock dome in the
  garden's 123rd table slot. Twelve cards, four each for meteoroids (a
  rock in space, a speck of dust, a comet's trail, one heading for
  Earth), meteors (a shooting star, a fireball, a meteor shower, a
  Perseid) and meteorites (a rock that landed, a find on the ice, a piece
  of Mars, an iron space rock); each day three, never all one answer. The
  picture is a slice of space, air and ground, and once she answers the
  space rock drifts, burns or lands. Eight questions, one a day, and
  eleven facts in the notebook under Space. Facts from NASA Science
  ("Meteors and Meteorites: Facts"). Test: `tests20780/meteors.js`
  (outside the repo).
* **Questions in the game's own cards (v1.196.1)** - `index.html`
  (`screen-ask`), `src/ui/ui.js` (`GG.UI.ask`): renaming a tank
  (`src/ui/terrarium.js`), digging up a plant (`src/game/beds.js`) and
  finishing a friend's visit (`src/main.js`) used `window.prompt` and
  `window.confirm`, which a sandboxed page (such as the copy in Claude)
  may block, always answering no. Now a card of the game's own asks, with
  a title, the question, two buttons and, for a name, a text box (Enter
  saves). Test: `tests20790/askcard.js` (outside the repo).
* **Tundra, taiga or grassland? (v1.197.0)** - `src/game/biomes.js`
  (`GG.Biomes`, on `GG.pickTable` with its usual answers and buttons, save
  key and card `biomes`, ids `bi-`): a biome diorama in the garden's 124th
  table slot. Twelve cards, four each for the tundra (frozen ground, the
  Sun at midnight, caribou herds, short plants), the taiga (pines, spruces
  and firs, snow sliding off, a white ermine, the biggest biome) and
  grasslands (the prairie, pampas and steppes, grass after a fire, bison
  and antelope); each day three, never all one answer. Once she answers,
  the scene shows it: the permafrost under the tundra, snow sliding off
  the conifers, the grass growing back. Eight questions, one a day, and
  twelve facts in the notebook under Rocks and the land. Facts from KDE
  Santa Barbara (Kids Do Ecology, UC Santa Barbara: "Tundra", "Taiga",
  "Grassland") and National Geographic Education ("Biomes"). Test:
  `tests20800/biomes.js` (outside the repo).
* **A smaller game, part twenty-seven (v1.197.1)** - `tests/tidy.js`
  (`packCss`), `tests/build.js`: the one-file pages carry their style
  sheet with each run of three or more selectors that differ only in their
  id prefix (`#bn-pick .btn,#bt-pick .btn,...`) written as one code,
  `` `MASK -pick .btn` ``, where MASK is six prefixes a letter over one
  shared list of prefixes in a fixed order. A short script right after the
  `<style id="ggcss">`, before any markup, writes the lists out again. The
  build checks that this gives back exactly the same style sheet and keeps
  it as it is if not. The site's own `css/style.css` is unchanged. The
  one-file copy goes from 4.586 to 4.561 MB. Test: `tests20810/packedcss.js`
  (outside the repo).
* **P wave, S wave or surface wave? (v1.198.0)** - `src/game/quakewaves.js`
  (`GG.QuakeWaves`, on `GG.pickTable` with its usual answers and buttons,
  save key and card `quakewaves`, ids `qk-`): a seismograph in the
  garden's 125th table slot. Twelve cards, four each for P waves (first to
  arrive, push and pull, through water, sound is one), S waves (second to
  arrive, like a shaken rope, stopped by liquid, the shadow on the far
  side of the Earth) and surface waves (last to arrive, the biggest
  shaking, Rayleigh rolling, Love side to side); each day three, never all
  one answer. The pictures are a seismogram, a cut-away of the ground with
  rows of dots moved by the wave, a rope, a whole-Earth slice and a road
  seen from above; once she answers, the wave travels through. Eight
  questions, one a day, and twelve facts in the notebook under Rocks and
  the land. Facts from the USGS ("Body waves inside the earth"), the
  British Geological Survey ("How are earthquakes detected?"), IRIS
  ("Seismic Wave Motions: 4 waves animated"), Natural Resources Canada
  ("Seismic Waves") and Steven Earle's Physical Geology (CC BY 4.0). Test:
  `tests20820/quakewaves.js` (outside the repo).
* **A smaller game, part twenty-eight (v1.198.1)** - `fonts/`,
  `tests/fontsubset.py`: Fredoka and Nunito are kept to the characters
  the game writes: U+0020 to U+007E, every other character in `src/`,
  `index.html` and `css/style.css` (escapes read as characters), and a
  few common signs; 117 of 217 and 117 of 230, with outlines, widths,
  kerning, the weight axis and the name table unchanged. The full Google
  Fonts "latin" files stay in `fonts/source/`; run
  `python3 tests/fontsubset.py` (fontTools and brotli) to make the fonts
  again after adding a new character. The one-file copy goes from 4.581 to
  4.551 MB. Test: `tests20830/fonts.js` (outside the repo), which checks
  every kept glyph at five weights and sets every game string with
  HarfBuzz in both fonts.
* **Wave, tide or current? (v1.199.0)** - `src/game/seamoves.js`
  (`GG.SeaMoves`, on `GG.pickTable` with its usual answers and buttons,
  save key and card `seamoves`, ids `wv-`): a wave tank in the garden's
  126th table slot. Twelve cards, four each for waves (made by the wind, a
  bobbing toy duck, surf on the beach, a tsunami), tides (twice a day,
  pulled by the Moon, the tidal range, always on time) and currents (the
  Gulf Stream, a rip current, thousands of miles, cold, salty and slow);
  each day three, never all one answer. The pictures are side views of
  the sea and beach with a tide post, a tide chart, and views from above
  of the Atlantic, a rip current and an ocean loop; once she answers, the
  water moves. Eight questions, one a day, and twelve facts in the
  notebook under Rivers and oceans. Facts from NOAA (National Ocean
  Service: "Why does the ocean have waves?", "What's the difference
  between a tide and a current?", "What is a current?", "How many high
  tides are there per day?", Tides and Water Levels; JetStream: "Waves",
  "Rip Currents"). Test: `tests20840/seamoves.js` (outside the repo).
* **Quicker to start (v1.199.1)** - `src/core/util.js` (`GG.closers`):
  `GG.tableBase`'s `bind` and 43 other scripts found a screen's close
  buttons with `document.querySelectorAll('[data-close="screen-..."]')`,
  about 150 searches of the whole page at start-up (680 ms of the
  harness's 1.2 s start). Every close button sits inside its own screen,
  so `GG.closers(screen)` searches only there (the whole page if the
  screen is missing); the same buttons, in the same order. Test:
  `tests20850/closers.js` (outside the repo).
* **Head, thorax or abdomen? (v1.200.0)** - `src/game/bugparts.js`
  (`GG.BugParts`, on `GG.pickTable` with its usual answers and buttons,
  save key and card `bugparts`, ids `bp-`): an insect model in the
  garden's 127th table slot. Twelve cards, four each for the head (big
  compound eyes, little simple eyes, the antennae, the brain), the thorax
  (all six legs, the wings, three segments, a box of muscles) and the
  abdomen (a bee's sting, the egg-laying tube, an earwig's pincers, a
  caterpillar's prolegs); each day three, never all one answer. The
  picture is a big side-on insect (or a caterpillar) with a ring round the
  card's part; once she answers, the right part lights up and the three
  parts are named. Eight questions, one a day, and eleven facts in the
  notebook under Animals. Facts from NC State University's General
  Entomology "Bug Bytes" pages (head, thorax, abdomen). Test:
  `tests20860/bugparts.js` (outside the repo).
* **A smaller game, part twenty-nine (v1.200.1)** - `src/core/util.js`:
  functions that 52 scripts wrote out word for word, or with only their
  numbers different, now come from one maker each: `GG.collectFn(mx, top,
  bot)` (19 tables' `collect`), `GG.entryFn(hw, top, w, h, gx, gy)` (17
  `drawEntry`), `GG.loopFn(mode)` (12 `loop`; 0 draws, 1 ticks and draws,
  2 only ticks), `GG.answerFn(list)` (6 `answer`), `GG.placeName` (Today,
  notebook and quiz), and in `GG.dr`: `pillFn(bg)` (10 card name pills),
  `olabelFn(wide)` (5 outlined names), `arrow` and `arrowW` (7), `qbox` (7
  rounded boxes of curves) and `keyRows` (9 key panels). The tables keep
  their own names for them (`var label = GG.dr.pillFn(...)` at the top of
  the script). The one-file copy goes from 4.584 to 4.562 MB, and every
  card picture is drawn the same as before.
* **First, second or third class lever? (v1.201.0)** -
  `src/game/leverclass.js` (`GG.LeverClass`, on `GG.pickTable` with its
  usual answers and buttons, save key and card `leverclass`, ids `fc-`):
  lever models (a toy wheelbarrow on a stand) in the garden's 128th table
  slot. Twelve cards, four of each class: first (a seesaw, scissors, a
  claw hammer pulling a nail, lifting your head), second (a wheelbarrow,
  a bottle opener, standing on tiptoe, pushing off for a jump) and third
  (tweezers, a broom, a fishing rod, bending your arm); each day three,
  never all one answer. Each picture moves once she answers, with the
  fulcrum (a triangle), the load (a square) and the effort (an arrow)
  marked, and a little diagram lights up the middle one. Eight questions,
  one a day, and eleven facts in the notebook under Forces and magnets.
  Facts from LEGO Education ("Lever"), Alloprof ("The Lever"), EBSCO
  Research Starters ("Simple Machines: Lever"), the Science Learning Hub
  ("What levers does your body use?"), Oak National Academy ("Lever
  classification", "Levers in sporting actions"), Science North
  ("Levers"), Energy Education ("Lever"), Body Physics ("Body Levers")
  and the University of Illinois Physics Van ("Levers"). Test:
  `tests20880/leverclass.js` (outside the repo).
* **A smaller game, part thirty (v1.201.1)** - `src/core/util.js`:
  `GG.dr.keyRows` takes an optional last argument (first row's middle,
  row step, lit height, letter size, which name, name offset), so the
  storm, wetland, reef, glacier, desert and front key panels share it;
  `GG.collectFn` takes a fourth argument, true for the older places that
  use `where()` (seed tower, winter plans, trail camera). What's new keeps
  only the names of versions 1.190 to 1.194; their words are in
  `HISTORY.md`.
* **Cerebrum, cerebellum or brain stem? (v1.202.0)** -
  `src/game/brainparts.js` (`GG.BrainParts`, on `GG.pickTable` with its
  usual answers and buttons, save key and card `brainparts`, ids `bs-`):
  a brain model in the garden's 129th table slot. Twelve cards, four for
  each part: the cerebrum (reading, seeing a picture, hearing a song,
  knowing a friend's face), the cerebellum (balancing on a beam, playing
  the piano, hitting a tennis ball, catching a ball) and the brain stem
  (breathing in your sleep, the heartbeat, blinking, messages down the
  spinal cord); each day three, never all one answer. The picture shows
  the card's thing moving beside a side view of the brain; once she
  answers, the part lights up (and, for the cerebrum, the lobe that does
  it), with sparks running between them. Eight questions, one a day, and
  twelve facts in the notebook under Animals. Facts from the National
  Institute of Neurological Disorders and Stroke ("Brain Basics: Know
  Your Brain") and Nemours KidsHealth ("Your Brain & Nervous System").
  `tests19870/tidy.js`'s budget for the single-file page is now 4.7 MB.
  Test: `tests20900/brainparts.js` (outside the repo).
* **A tidier notebook, part three (v1.202.1)** - `src/ui/notebook.js`:
  the Animals topic had 24 pages, so Skeleton, HeartRate, Inherit,
  BloodTrip, Muscles, Organs, Joints and BrainParts are a new topic, Your
  body, after Animals (which keeps 16). The older table tests for those
  eight accept either topic name.
* **Core, photosphere or corona? (v1.203.0)** -
  `src/game/sunlayers.js` (`GG.SunLayers`, on `GG.pickTable` with its
  usual answers and buttons, save key and card `sunlayers`, ids `su-`):
  a model of the Sun in the garden's 130th table slot, a quarter cut away
  to show the core, the radiative and convection zones, the photosphere,
  the chromosphere and the corona. Twelve cards, four for each layer: the
  core (hydrogen into helium, the hottest part, the very middle, energy's
  170,000-year trip out), the photosphere (the surface we see, sunspots,
  light escaping to space, 400 km thick at 5,500 C) and the corona (a
  total eclipse, hotter than the layers below, the solar wind, very thin
  gas); each day three, never all one answer. The picture shows the
  card's thing beside the model; once she answers, the layer glows, with
  sparks running between them. Eight questions, one a day, and thirteen
  facts in the notebook under Space. Facts from NASA Science ("Sun:
  Facts" and "Layers of the Sun") and NASA Space Place ("What Is the
  Sun's Corona?").
  Test: `tests20920/sunlayers.js` (outside the repo).
* **Less memory, part six (v1.203.1)** - `src/core/util.js`:
  `GG.cardStore(id)` gives a card a store for pictures it paints once;
  the first call after `GG.UI` exists hooks `GG.UI.whenFreed[id]`, so
  when the card's drawing is freed the store's canvases shrink to 1 x 1
  and are dropped. The globe (`continents.js`), oceans, galaxies,
  mountains (the inside picture, which was kept on the view) and Sun
  model keep theirs there, about 16 MB at twice the screen sharpness
  once all five had been opened. Test: `tests20940/cardstore.js`
  (outside the repo).
* **Camouflage, warning colours or mimicry? (v1.204.0)** -
  `src/game/animalcolours.js` (`GG.AnimalColours`, on `GG.pickTable` with
  its usual answers and buttons, save key and card `animalcolours`, ids
  `ac-`): an animal colours board in the garden's 131st table slot.
  Twelve animals, four for each use of colour: camouflage (flounder,
  octopus, leaf insect, a countershaded shark), warning colours (poison
  dart frog, striped skunk, seven-spot ladybird, coral snake) and mimicry
  (hornet mimic hoverfly, wasp beetle, elephant hawk-moth caterpillar,
  scarlet king snake); each day three, never all one answer. Once she
  answers, a hidden animal is ringed, a warning one sends out rings and a
  warning sign, and a copycat moves aside as its dangerous twin (a
  hornet, a common wasp, a snake, a coral snake) appears in a frame
  beside it. Eight questions, one a day, and thirteen facts in the
  notebook under Animals. Facts from National Geographic Education
  ("Camouflage"), the American Museum of Natural History ("Warning:
  Aposematism Explained"), the Smithsonian's National Zoo ("Poison
  frogs"), the National Park Service ("Species Spotlight: Striped
  Skunk"), the University of Colorado Boulder (seven-spotted ladybirds),
  the Wildlife Trusts (hornet mimic hoverfly, wasp beetle, common wasp)
  and the Woodland Trust ("Elephant hawk-moths").
  Test: `tests20960/animalcolours.js` (outside the repo).
* **Smoother animal colours cards (v1.204.1)** -
  `src/game/animalcolours.js`: the background behind each animal (sand of
  260 grains, leaves, a reef) is painted once into the card's
  `GG.cardStore` and copied each frame; only the one in use is kept, and
  it is let go when the card closes. About 6.2 to 1.6 ms a frame while a
  card plays in the test browser, all 36 card pictures the same.
  `tests19710/gardenwarm.js` now compares the far tables' looks per table
  (101 such tables now, 39 in its old version), not summed.
* **Series or parallel circuit? (v1.205.0)** -
  `src/game/seriesparallel.js` (`GG.SeriesParallel`, on `GG.pickTable`
  with its usual answers and buttons, save key and card
  `seriesparallel`, ids `sp-`): a wiring board in the garden's 132nd
  table slot. Twelve cards, six for each kind: series (a train on a
  single loop, a row of bulbs all gone out, two dim bulbs, party lights,
  the same current all round, more and more bulbs) and parallel (a
  junction, bulbs still shining when one breaks, the lights at home, plug
  sockets, a switch for each lamp, a power strip); each day three, never
  all one answer. The card's picture is on the left; once she answers,
  the board on the right draws the circuit, with the current as moving
  dots, a broken bulb, open switches or meters where the card needs them.
  Eight questions, one a day, and eleven facts in the notebook under
  Electricity. Facts from Oak National Academy ("Comparing series and
  parallel circuits"), UK Power Networks ("Types of circuit") and Ausgrid
  ("Series and parallel circuits").
  Test: `tests20980/seriesparallel.js` (outside the repo).
* **A smaller game, part thirty-one (v1.205.1)** - What's new keeps only
  the names of versions 1.195 to 1.199; their words are in `HISTORY.md`
  (about 5 KB). Checked on the way: every card already lets go of its
  pictures when it closes (0.4 MB of drawn canvases left hidden after
  visiting every table, the ice art moulds by design), and the garden's
  own picture caches each keep to their limits (`SPR_PX`,
  `STAMP_PX_MAX`, `CROP_PX_MAX`).
* **Red cell, white cell or platelet? (v1.206.0)** -
  `src/game/bloodcells.js` (`GG.BloodCells`, on `GG.pickTable` with its
  usual answers and buttons, save key and card `bloodcells`, ids `bc-`):
  a blood cell model in the garden's 133rd table slot. Twelve cards, four
  for each kind: red cells (carrying oxygen, making blood red, a dented
  disc, carbon dioxide back to the lungs), white cells (fighting germs,
  making antibodies, more when ill, through the vessel walls) and
  platelets (a plug at a cut, bits of cells, the smallest, about nine
  days); each day three, never all one answer. The card's picture is on
  the left; on the right a round magnified view of a blood vessel (its
  still parts painted once into `GG.cardStore('screen-bloodcells')`)
  has cells flowing along it, and once she answers that kind lights up:
  bubbles of oxygen or carbon dioxide on the red cells, a germ fading
  beside a white cell, or platelets clumping in a gap in the wall. Eight
  questions, one a day, and twelve facts in the notebook under Your body.
  Facts from Nemours KidsHealth ("Blood"), the MSD Manual ("Components
  of Blood"), Johns Hopkins Medicine ("Facts About Blood"), the American
  Society of Hematology ("Blood Basics") and the American Red Cross
  ("Blood Components").
  Test: `tests21000/bloodcells.js` (outside the repo).
* **Words that fit, part three (v1.206.1)** - a sweep of all 2,109 card
  pictures (every card of every table, before, half way and at the end)
  for text squeezed by its `maxWidth`: the only one was the animal colours
  key panel's title, squeezed 7%; it is now "Why these colours?". Random
  taps on every table card (seed 83) and every menu (seed 71): no errors.
* **Simple, compound or needles? (v1.207.0)** -
  `src/game/leaftypes.js` (`GG.LeafTypes`, on `GG.pickTable` with its
  usual answers and buttons, save key and card `leaftypes`, ids `lk-`): a
  leaf sorting board in the garden's 134th table slot. Twelve trees, four
  for each kind: simple (oak, sycamore, holly, beech), compound (ash,
  rowan, horse chestnut, elder) and needles (Scots pine, Norway spruce,
  larch, juniper); each day three, never all one answer. The tree's leaf
  lies on paper on the left; the board on the right holds the three
  kinds, and once she answers the right one grows and lights up (the bud
  at the base of the whole leaf ringed, the leaflets counted). Eight
  questions, one a day, and eleven facts in the notebook under Plants and
  fungi. Facts from the Woodland Trust ("Basic tree identification tips"
  and its A-Z of British trees), the University of Wisconsin-Green Bay
  Herbarium ("Simple and compound leaves") and Cornell Small Farms
  ("Features of Trees Useful for Identification").
  Test: `tests21020/leaftypes.js` (outside the repo).
* **A smaller game, part thirty-two (v1.207.1)** - `src/core/util.js`:
  `GG.dr.frame(c, ground, panel, clip)` fills a table card's dark ground
  and pale picture panel and, with `clip`, saves, clips to the picture's
  own space (10, 40, 400 by 296) and centres words; 16 tables use it with
  the clip and 23 without, in place of the same lines each wrote out
  (about 3 KB). All 1,410 card pictures of the 39 tables drawn on both
  versions: the same pixel for pixel.
* **Crater, mare or highland? (v1.208.0)** -
  `src/game/moonfeatures.js` (`GG.MoonFeatures`, on `GG.pickTable` with
  its usual answers and buttons, save key and card `moonfeatures`, ids
  `mf-`): a moon map in the garden's 135th table slot. Twelve cards, four
  for each kind: craters (Tycho, Copernicus, Tycho's central peak, a rock
  from space), maria (the Sea of Tranquillity, the Ocean of Storms, the
  Sea of Crises, dark lava rock) and highlands (the pale parts, the first
  crust, crowded with craters, anorthosite); each day three, never all one
  answer. A close-up of the place is on the left and the near side of the
  Moon on the right (space, the window frame and the Moon painted once,
  kept in `GG.cardStore('screen-moonfeatures')`); once she answers, the
  place gets a glowing ring with lines to the close-up. Eight questions,
  one a day, and twelve facts in the notebook under Space. Facts from
  OpenStax Astronomy ("9.2 The Lunar Surface" and "9.3 Impact Craters"),
  NASA ("Tycho crater's central peak", "Apollo 11 Landing Site 2"), the
  Open University ("The Moon") and BBC Sky at Night Magazine ("Lunar maria
  guide"). Each new table adds about 17 KB, so `tests19870/tidy.js` and
  `tests20470/joined.js` now allow the single-file page 4.8 MB.
  Test: `tests21040/moonfeatures.js` (outside the repo).
* **How to say mare (v1.208.1)** - `src/game/moonfeatures.js`: the
  first card's opening line and the first notebook fact now say a mare is
  said MAH-ray (OpenStax: "mah ray"), so it is not read as the horse.
  `src/data/changelog.js` keeps only the version and title of 1.200 to
  1.204; their words moved to the top of `HISTORY.md` (about 5 KB).
* **Epidermis, dermis or fat layer? (v1.209.0)** -
  `src/game/skinlayers.js` (`GG.SkinLayers`, on `GG.pickTable` with its
  usual answers and buttons, save key and card `skinlayers`, ids `sd-`): a
  skin model in the garden's 136th table slot. Twelve cards, four for
  each layer: the epidermis (the top layer, skin colour, new skin, keeping
  germs out), the dermis (sweat, hair roots, feeling touch, stretchy skin)
  and the fat layer, the hypodermis (keeping warm, a soft cushion, holding
  on to the muscles, the bottom layer); each day three, never all one
  answer. A cut-away block of skin, with a hair, a sweat gland, a nerve,
  blood vessels, fat cells and the muscle below, is painted once and kept
  in `GG.cardStore('screen-skinlayers')`; a bubble at the top left shows
  what the card is about, and once she answers the other layers dim, the
  right one is outlined and the card's job plays (new cells rising, sweat
  climbing to a pore, a spark up the nerve, a ball pressing on the fat).
  Eight questions, one a day, and twelve facts in the notebook under Your
  body. Facts from Nemours KidsHealth ("Your Skin") and the Cleveland
  Clinic ("Skin: Layers, Structure and Function" and "Epidermis").
  Test: `tests21060/skinlayers.js` (outside the repo).
* **Every word checked (v1.209.1)** - a sweep of every string reachable
  from `GG` and the page's own text (about 14,000) for American spellings
  found only "hemoglobin" (`src/data/dipping.js`, now "haemoglobin"); a
  sweep of all 2,217 table card pictures for text drawn under 14.5 px
  found only the toy car magnet's N in `src/game/pushpull.js` (12 px, now
  15 px on a wider magnet).
* **Reflect, refract or absorb? (v1.210.0)** -
  `src/game/lightpaths.js` (`GG.LightPaths`, on `GG.pickTable` with its
  usual answers and buttons, save key and card `lightpaths`, ids `lp-`): a
  light bench in the garden's 137th table slot. Twelve cards, four for
  each kind: reflect (a still lake, a sheet of paper, sea ice, a white
  shirt), refract (a straw in water, a magnifying glass, eyeglasses, your
  own eye) and absorb (a dark shirt, something black, dark ocean water,
  dark rocks); each day three, never all one answer. The card's picture
  is on the left; the bench on the right has a torch shining on a mirror,
  a glass block and a black block, and once she answers the right row
  lights up and a spot of light runs along its path (the black block
  glows warm). Eight questions, one a day, and twelve facts in the
  notebook under Light and sound. Facts from the Science Learning Hub
  ("Reflection of light", "Refraction of light", "Colours of light"), the
  American Museum of Natural History (OLogy, "Refraction") and the UCAR
  Center for Science Education ("How Sunshine Warms the Earth").
  Test: `tests21080/lightpaths.js` (outside the repo).
* **No question asked twice (v1.210.1)** - a check of every table's `QS`
  (956 questions) found four asked at more than one table; the later
  copies now ask something else from that table's own facts, keeping
  their ids (so saved answers still match): `puppet.js` (why the puppet
  leaves a dark shape), `lightsrc.js` (which way light goes out from a
  source), `seedtravel.js` (how a coconut travels), `sunlayers.js` (what
  never to do without protecting your eyes) and `joints.js` (the saddle
  joint at the base of the thumb).
* **Annual, biennial or perennial? (v1.211.0)** -
  `src/game/plantlives.js` (`GG.PlantLives`, on `GG.pickTable` with its
  usual answers and buttons, save key and card `plantlives`, ids `py-`): a
  plant calendar in the garden's 138th table slot. Twelve cards, four for
  each kind: annuals (sweet pea, marigold, zinnia, seed to seed in a
  year), biennials (foxglove, evening primrose, sweet William, flowers in
  year two) and perennials (peony, daylily, spruce, back every spring);
  each day three, never all one answer. The plant is on the left; the
  calendar on the right has a row of three pots (years one to three) for
  each kind, and once she answers the right row lights up and grows year
  by year. Eight questions, one a day, and eleven facts in the notebook
  under Plants and fungi. Facts from Oregon State University Extension
  ("Know the life cycles of plants"), Nakano's "Plant Identification"
  (Kwantlen Polytechnic University, BCcampus) and Penn State Extension
  ("Plant Life Cycles").
  Test: `tests21100/plantlives.js` (outside the repo).
* **A smaller game, part thirty-three (v1.211.1)** - `src/core/util.js`:
  `GG.dr.stillImg(id, slot, key, d, w, h, paint, keep)` gives a picture
  painted once at screen sharpness `d` and kept in the card's store
  (`GG.cardStore(id)`) under `slot`, painted again only when `key` or `d`
  changes (the old one let go); `GG.dr.still(c, id, slot, key, d, x, y, w,
  h, paint)` draws one at x, y. The nine cards that each did this their
  own way (animal colours, blood cells, globe, galaxies' sky and key
  icons, moon map, mountain inside, ocean layers, skin model, Sun model)
  now use it. The card-memory check gives the same pictures, hash for
  hash, on both versions. `src/data/changelog.js` keeps only the version
  and title of 1.205 to 1.209; their words moved to the top of
  `HISTORY.md`. About 6 KB smaller in all. The key titles on the moon
  map and light bench were drawn about 6 to 10% narrow to fit; now "Which
  part?" and "What does light do?".
* **Plant cell, animal cell or both? (v1.212.0)** -
  `src/game/cellkinds.js` (`GG.CellKinds`, on `GG.pickTable` with its
  usual answers and buttons, save key and card `cellkinds`, ids `ck-`): a
  cell model in the garden's 139th table slot. Twelve cards, four for
  each kind: plant cells only (a cell wall, chloroplasts, a big vacuole, a
  root cell with no chloroplasts), animal cells only (a centrosome,
  lysosomes, no cell wall, a cell from her own body) and both kinds (a
  nucleus, a cell membrane, mitochondria, cytoplasm); each day three,
  never all one answer. A close-up in a bubble at the top; below it a
  plant cell and an animal cell, painted once with `GG.dr.still` (the
  plant cell without chloroplasts for the root card). Once she answers,
  dashed lines run from the close-up to the part in each cell that has it
  and it glows, and a cell without it fades back. Eight questions, one a
  day, and thirteen facts in the notebook under Animals. Facts from
  OpenStax Biology 2e (4.1 "Studying Cells", 4.3 "Eukaryotic Cells") and
  Oak National Academy (KS3 "Plant cell structures and their
  functions"). Test: `tests21120/cellkinds.js` (outside the repo).
* **Hints only for new things (v1.212.1)** - the first-visit hints of
  `src/game/dipping.js`, `evergreens.js`, `nests.js` and `sledge.js` wait
  while another note shows, so one could come after she had already used
  the place (in late December the Christmas Bird Count note was often
  first). Each now also stays quiet once its own save shows use: a dip
  (`dips`), a tree named (`found`), a nest worked out (`seen`) or a run
  down the slope (`runs`), as the tables on `GG.tableBase` already did
  with `days`. Test: `tests21130/hintsused.js` (outside the repo): a new
  save still gets each hint, a used one gets none (1.212.0 gives all four).
* **Element, compound or mixture? (v1.213.0)** - `src/game/matter.js`
  (`GG.Matter`, on `GG.pickTable` with its usual answers and buttons,
  save key and card `matter`, ids `xm-`): a particle viewer in the
  garden's 140th table slot. Twelve cards, four for each kind: elements
  (pure gold, pure copper, pure iron, oxygen gas), compounds (water,
  carbon dioxide, rust, salt) and mixtures (air, sea water, granite, salt
  stirred into water); each day three, never all one answer. The thing
  itself is on the left; the viewer's round window on the right is misty
  until she answers, then its particles fade in and move: a packed
  lattice of one atom, joined groups (water, carbon dioxide), alternating
  atoms (salt, rust), drifting gas pairs (oxygen, air), water with
  sodium and chlorine among it, or three kinds of crystal side by side
  (granite). Eight questions, one a day, and eleven facts in the notebook
  under Materials. Facts from OpenStax Chemistry 2e (1.2), Oak National
  Academy (KS3 "Compounds and their formation", KS3 "Gases in the
  atmosphere", KS2 "Rusting: an irreversible change"), Chemguide
  ("Rusting"), UCAR ("Carbon Dioxide") and the British Geological Survey
  ("Rocks and minerals"). Test: `tests21140/matter.js` (outside the repo).
* **A smaller game, part thirty-four (v1.213.1)** - `src/core/util.js`:
  `GG.dr.backdrop(c, top, bottom)` fills the picture area (10, 40, 400
  by 296) with a pale top-to-bottom gradient, as 11 tables wrote it, and
  `GG.dr.lateLabel(c, lab, t, words, x, y, w)` draws a table's own label
  faded in from 1.4 s into the run, as 20 tables wrote it inside
  `if (play)`. `src/data/changelog.js` keeps only the version and title
  of 1.210 to 1.212; their words moved to the top of `HISTORY.md`.
* **Kinetic, gravitational or elastic? (v1.214.0)** -
  `src/game/energystores.js` (`GG.EnergyStores`, key `energystores`,
  prefix `es`), the garden's 141st table slot. Twelve cards, four for
  each store: kinetic (a rolling skateboard, a speeding train, a zooming
  toy car, a sliding ice puck), gravitational (a book on a high shelf,
  water behind a dam, a basketball stuck on top of the hoop, a sledge at
  the top of a snowy hill) and elastic (a stretched rubber band, a
  squashed spring, a trampoline bed at the bottom of a bounce, a ruler
  bent over a table's edge); each day three, never all one answer. The
  thing is on the left; on the right three glass tanks, one per store,
  and once she answers the right tank fills with bubbles rising. Eight
  questions, one a day, and eleven facts in the notebook under Forces
  and magnets. Facts from Oak National Academy (KS3 "Energy"; KS4 "The
  energy of objects in a gravitational field", "Calculating the energy
  of moving objects", "Calculating the energy of springs") and Energy
  Education ("Gravitational potential energy"). Test:
  `tests21160/energystores.js` (outside the repo).
* **A smaller game, part thirty-five (v1.214.1)** - `src/core/util.js`:
  `GG.tableBase` takes `label` (the button's two words), `prompt` (its
  words before and after today's turn) and `spot` (the arguments for
  `GG.tableSpot` after the table itself) and makes `labelOf`,
  `promptOf` and `spot` from them when the table has none of its own;
  `GG.pickTable` takes `intro` and `q` and makes `ask(n, card)` from
  them ("Card n of 3: " and the card's ask). 124 table files now give
  just those values (63 of them `intro` and `q` too), found and
  rewritten by a script that kept only the exact same shapes. A dump of
  every table's label, both prompts, its spot and every card's ask for
  n = 1 to 3 is the same, line for line, on 1.214.0 and 1.214.1. About
  15 KB smaller.
* **Long, short, flat or irregular? (v1.215.0)** -
  `src/game/boneshapes.js` (`GG.BoneShapes`, key `boneshapes`, prefix
  `bo`), the garden's 142nd table slot. Twelve cards: long bones (the
  femur, humerus, tibia and finger phalanges), short bones (the carpals
  and tarsals, the only short bones), flat bones (the skull, a shoulder
  blade, the sternum, the ribs) and irregular bones (a vertebra, the
  face bones with sinuses); each day three, never all one answer, with
  the four kinds as half-width buttons. A close-up of the bone's shape
  on the left and a small skeleton on the right, where the bone glows
  once she answers. Eight questions, one a day, and ten facts in the
  notebook under Your body. Facts from OpenStax Anatomy and Physiology
  2e (6.2 "Bone Classification"). It is the first table written with
  1.214.1's `label`, `prompt`, `spot`, `intro` and `q`. The skeleton is
  painted once with `GG.dr.still` (about 3.7 to 1.2 ms a frame) and only
  the glowing part is drawn again over it. Test:
  `tests21180/boneshapes.js` (outside the repo).
* **A smaller game, part thirty-six (v1.215.1)** - `GG.pickTable`'s
  made-up `ask` also takes `word` (what a card is called, default Card),
  `of` (the count, default 3) and `field` (the card's field it reads,
  default `ask`), and `q` may be empty; 41 more table files give those
  instead of writing `ask` out (found by `/tmp/xf2151.js`, which keeps
  only the exact same results for n = 1 to 4). `src/data/changelog.js`
  keeps only the version and title of 1.213 and 1.214; their words moved
  to the top of `HISTORY.md`. The same dump of every table's label,
  prompts, spot and card asks is unchanged.
* **Through a solid, a liquid or a gas? (v1.216.0)** -
  `src/game/soundmedia.js` (`GG.SoundMedia`, key `soundmedia`, prefix
  `md`), the garden's 143rd table slot. Twelve cards, four for each
  medium: solids (a string telephone, an ear on a table, an ear on a
  wall, a spoon hung on string), liquids (a whale's song, dolphin clicks,
  stones tapped in a pool, a busy coral reef) and gases (a friend
  calling, a singing bird, thunder, a bell); each day three, never all
  one answer. The scene is on the left with sound arcs spreading from it;
  on the right three lanes of particles (packed, close and jumbled,
  spread out), and once she answers the right lane lights and a pulse
  pushes its particles along. Eight questions, one a day, and ten facts
  in the notebook under Light and sound. Facts from Oak National Academy
  (KS2 "Vibrations and solid materials", KS3 "Speed of sound"), the
  Smithsonian National Air and Space Museum ("How does sound travel in
  space?"), NOAA Ocean Service and Woods Hole Oceanographic Institution.
  With it the single-file page is just over 4.8 MB, so
  `tests19870/tidy.js` and `tests20470/joined.js` now allow 4.9 MB, as at
  1.208.0. Test: `tests21200/soundmedia.js` (outside the repo).
* **A smaller game, part thirty-seven (v1.216.1)** - `GG.tableBase`
  also takes `sprite` (what `GG.dr.sprite` takes after the table: its
  painted height numbers and the painting) and `draw` (what
  `GG.dr.cardDraw` takes after the table) and makes `sprite()` and
  `draw()` from them when the table has none of its own. 125 table files
  give `sprite` and 49 give `draw` (rewritten by `/tmp/xf2161.js`, which
  takes only methods that do nothing but that one call). Every table's
  garden picture is the same, pixel for pixel, on 1.216.0 and 1.216.1,
  and so is every card picture of the 49. About 6 KB smaller.
* **Cornea, iris, lens or retina? (v1.217.0)** -
  `src/game/eyeparts.js` (`GG.EyeParts`, key `eyeparts`, prefix `ey`),
  the garden's 144th table slot. Twelve cards, three for each part: the
  cornea (the clear dome at the front, light's first stop, bending
  light), the iris (the coloured part, how much light gets in, making the
  pupil bigger or smaller), the lens (behind the iris, far and near,
  working with the cornea) and the retina (lining the back, light into
  signals, signals to the brain); each day three, never all one answer.
  On the left the eye from the front, on the right a cut-away from the
  side (painted once with `GG.dr.still`); once she answers the right part
  glows and dots of light run through to the retina. Eight questions,
  one a day, and ten facts in the notebook under Your body. Facts from
  the National Eye Institute ("How the Eyes Work" and NEI for Kids
  "Parts of the Eye"). Test: `tests21220/eyeparts.js` (outside the repo).
* **A smaller game, part thirty-eight (v1.217.1)** - `GG.dr.keyFx(title,
  KINDS, icon, a)` makes a card's `effect` (the key panel with its
  heading, `keyRows` and the card's kind's clue) from its heading, kinds
  and icon, and `a`, the `keyRows` numbers after `icon` where not the
  usual 428, 160, 452, 528, 110. 31 table files use it in place of their
  one-line `effect` (rewritten by `/tmp/xf2171.py`); the storms key, with
  a panel of its own, keeps its own. `src/data/changelog.js` keeps only
  the version and title of 1.215 and 1.216; their words moved to the top
  of `HISTORY.md`.
* **Outer, middle or inner ear? (v1.218.0)** -
  `src/game/earparts.js` (`GG.EarParts`, key `earparts`, prefix `ea`),
  the garden's 145th table slot. Twelve cards, four for each part: the
  outer ear (the flap you see, catching sounds, the ear canal, earwax),
  the middle ear (three tiny bones, making the vibrations bigger, the
  stapes, the malleus) and the inner ear (the snail-shaped cochlea, hair
  cells, the balance tubes, sloshing fluid); each day three, never all
  one answer. An ear cut open from the side (painted once with
  `GG.dr.still`); once she answers that part glows, the card's own part
  most, while dots run in along the canal, over the bones, round the
  cochlea and along the nerve (round the balance tubes for those two
  cards). The eardrum is drawn but never lit, as the two sources place it
  between the outer and middle ear. Eight questions, one a day, and ten
  facts in the notebook under Your body. Facts from the National
  Institute on Deafness and Other Communication Disorders ("How Do We
  Hear?") and Nemours KidsHealth ("Your Ears"). Test:
  `tests21240/earparts.js` (outside the repo).
* **A smaller game, part thirty-nine (v1.218.1)** - `GG.dr.kit(key,
  CARDS, KINDS, QS, RUN, HOLD, per)` makes a table's object (its cards,
  kinds, questions, timings and `order`, the day's cards picked by kind
  `k` with `GG.dr.dayPick`) with `cardOf` and `kindOf` finders on it. 45
  table files that wrote all of these out word for word now call it
  (rewritten by `/tmp/xf2181.py`; four with other things on the object or
  an object made earlier keep their own). Every table's cards for days 1
  to 90, its garden picture, label, prompts, place and card questions
  are the same on 1.218.0 and 1.218.1. About 5 KB smaller.
* **Shield, composite or cinder cone? (v1.219.0)** -
  `src/game/volcanotypes.js` (`GG.VolcanoTypes`, key `volcanotypes`,
  prefix `vt`), the garden's 146th table slot. Twelve cards, four for
  each kind: shield volcanoes (shaped like a shield, very runny lava,
  lava tubes, the biggest of all), composite volcanoes (Mount Fuji, many
  eruptions, gentle or violent, lava, ash and rock) and cinder cones (the
  simplest kind, Paricutin born on a farm, just one eruption, a bowl on
  top); each day three, never all one answer. Three volcanoes stand side
  by side (painted once with `GG.dr.still`); once she answers the right
  one glows and erupts its own way: lava running far down the shield,
  an ash cloud over the composite volcano, cinders falling round the
  cone. Eight questions, one a day, and ten facts in the notebook under
  Rocks and the land. Facts from the US Geological Survey ("Principal
  Types of Volcanoes") and the US National Park Service ("Cinder Cones",
  "Composite Volcanoes", "Shield Volcanoes"). Every spot out to 4400 px
  already had a table, so `GG.tableSpot` has a sixth pass (`all` 6): the
  same kinds of ground as pass 5, on `GG.rimRing()` (4400 to 5400 px,
  which only the far west of the world reaches); its answers are kept as
  `farW6` and worked out ahead by `GG.warmSpots` like the other rings.
  The tables before it pass 5 and stand just where they did. Test:
  `tests21260/volcanotypes.js` (outside the repo).
* **More places for new tables (v1.219.1)** - only four free spots were
  left for new tables (passes 1 to 6 of `GG.tableSpot`; fake tables
  added one by one, `/tmp/capacity3.js`, fell back at the 152nd). Pass
  7 (`all` 7) looks again on the six rings from 1100 px out
  (`GG.outerRing()` to `GG.rimRing()`, lists `farW7a` to `farW7f`),
  nearest first, with `TB_OKB7`: the kinds of ground of pass 5 plus the
  rainforest. The hills, snowy pine woods, badlands, desert, savanna,
  tundra and mountains from 1100 to 1900 px and the rainforest anywhere
  were never allowed there before; with them 16 more tables find a spot
  (a hill, then pine woods north of the house, then the rainforest to
  the east). A
  spot a nearer pass answered for the same ring has the same answer
  (`sameAs7`, as `sameAs4`), so only spots on newly allowed ground are
  worked out, and `GG.warmSpots` works those out ahead once a table asks
  for pass 7 (`GG.spotAll`, the largest `all` given to `GG.tableBase`):
  each look then takes 1 to 5 ms. The places are the same with and
  without the answers worked out ahead and with a first try that worked
  every one out itself. No table uses pass 7 yet, so every table stands
  where it did.
* **Arch, loop or whorl? (v1.220.0)** - `src/game/fingerprints.js`
  (`GG.Fingerprints`, key `fingerprints`, prefix `fz`), the garden's
  147th table slot (pass 6 of `GG.tableSpot`, like the volcano board).
  Twelve cards, four for each pattern, each with its own print: arches
  (plain, tented, waving, the fewest), loops (in and back out, the most
  common, a delta to one side, leaning) and whorls (circles, a spiral,
  two deltas, a double loop); each day three, never all one answer. The
  print's ridges are worked out once (`makePrint`: flowing ridges across
  the fingertip, with the loop's hairpins or the whorl's rings in the
  middle) and painted once per card with `GG.dr.still`; once she answers
  a glowing pen follows one ridge from end to end, and the core and the
  deltas are marked. Eight questions, one a day, and ten facts in the
  notebook under Your body. Facts from MedlinePlus Genetics (US National
  Library of Medicine), NIST's "Fundamentals of AFIS Searching: Pattern
  Classification" and the FBI's "The Science of Fingerprints:
  Classification and Uses". Test: `tests21280/fingerprints.js` (outside
  the repo).
* **Bigger words, part eight (v1.220.1)** - canvas words that carry
  information and were drawn at 9 to 14 px are now 15 px (13 px for the
  two-letter finds in the gall circles): the shadow stick's tape, angle,
  stick and notebook (`shadowstick.js`), the bean jar's ruler
  (`bean.js`), the footprint ruler and its word inches, now with a dark
  edge (`tracks.js`), the ice pond's temperatures (`icepond.js`), the
  owl pellet, lichen and gall close-ups (numbers, name pills grown to 22
  px, circles grown to fit), the tree ring numbers (circles 10 px,
  rows 14 px apart) and labels (`treerings.js`), the needles' roll
  result and made big (`evergreens.js`), the seed tower's tape, flags
  (rows 22 px apart), clock and height (`seedtower.js`), the Moon
  diary's title and dates (`moondiary.js`), the winter plans' tags
  (`winterplans.js`) and the trail camera's stamp (`trailcam.js`).
  Before and after pictures from the old picture checks (tests132,
  tests142, tests153 to tests166, tests174) compared by eye. Labels
  printed on things in the pictures, like the salt pot and the
  markers, are left as they are.
* **Flat, concave or convex mirror? (v1.221.0)** -
  `src/game/mirrorkinds.js` (`GG.MirrorKinds`, key `mirrorkinds`, prefix
  `mz`), the garden's 148th table slot (pass 6 of `GG.tableSpot`). Twelve
  cards, four of each: flat (the bathroom mirror, as far behind, a
  wardrobe door, facing mirrors), concave (a make-up mirror,
  behind a headlight, inside a spoon, in a telescope) and convex (a shop's corner mirror, a car
  side mirror, the back of a spoon, a wider view); each day three, never
  all one answer. On the left the card's thing (`THINGS`, painted once
  with `GG.dr.still`); on the right a light box where three rays shine at
  a mirror hidden behind a card; once she answers the mirror shows and
  the rays bounce off it (`rayPath`): straight back, through the focus, or
  spread from a point behind the mirror. Eight questions, one a day, and
  ten facts in the notebook under Light and sound (one of them about
  mirrors that gather sunlight). Facts from OpenStax
  College Physics for AP Courses 25.7, Physics 16.1 and University
  Physics Volume 3 2.1 to 2.2, and 49 CFR 571.111 (via Cornell's Legal
  Information Institute). Test: `tests21300/mirrorkinds.js` (outside the
  repo).
* **Clear ground at the edge of the world (v1.221.1)** - the wide 2
  bins of `GG.houseBins` (the props a table's spot is checked against in
  passes 4 to 7 of `GG.tableSpot`) held only props within 4500 px of the
  house, but `GG.rimRing()` (pass 6) reaches 5400 px, so the volcano
  board's spot at -4480,-320 (world x 240) passed with a soil crust and
  a bunchgrass clump just past the line (`tests19132/widebins.js`, in
  the full checks on 1.220.0). They now reach 5500 px, the whole world.
  A spot nearer in still sees just what it saw before: every older
  tables keep their places (`/tmp/spotdump2.js`); the volcano board
  moves to -4300,1400 (savanna), the fingerprint board to -4380,-1140
  and the mirror board to -4360,-1380 (both badlands).
* **Light, gravity or touch? (v1.222.0)** - `src/game/tropisms.js`
  (`GG.Tropisms`, key `tropisms`, prefix `ty`), the garden's 149th table
  slot (pass 6 of `GG.tableSpot`). Twelve cards, four of each: light
  (seedlings by a window, a seedling through a dark box to a hole,
  Darwin's grass, a covered tip), gravity (roots going down, a pot on its
  side, shoots growing up, sinking starch grains) and touch (a tendril, a
  pea on a trellis, morning glory round a stake, a root that meets a
  stone); each day three, never all one answer. On the left the card's
  picture (`THINGS`, painted once with `GG.dr.still`); on the right a
  dark growing box with a seedling in a pot (`grow`): once she answers
  it bends to a lamp, its pot tips onto its side and the shoot turns back
  up beside a falling arrow, or a tendril reaches a stick and coils round
  it (`stalk`, `coil`). Eight questions, one a day, and eleven facts in
  the notebook under Plants and fungi. Facts from OpenStax Biology 2e
  30.6, Ha, Morrow and Algiers' Botany 4.2.1 (LibreTexts) and the
  Sainsbury Laboratory's (University of Cambridge) "Plant maze". Test:
  `tests21320/tropisms.js` (outside the repo).
* **A smaller game, part forty (v1.222.1)** - `GG.ringSpot(n, wait, m,
  six, w, t, fa, ft, fb, tall, r, dx, dy, tower)` in `src/core/util.js`
  makes the `spot` method that fourteen of the first tables (`beaks`,
  `socks`, `wind`, `moss`, `bean`, `bottle`, `prism`, `compass`, `band`,
  `choice`, `spores`, `soil`, `melt`, `blubber`) each wrote out in the
  same forty lines, only their numbers differing (the ring round the
  house, keeping clear of the `n` tables before them, of the yard and of
  props, with `TB_SPOTP`, `TB_UNDER`, `TB_LOWOK` and `TB_TALL`). Their
  own copies of the prop and ground sets went with it. The bark, stash,
  ice, cloud and gall tables find their spots their own ways and keep
  them. Every table's place, whether it fell back, and the flowers and
  tufts it hides are the same on 1.222.0 and 1.222.1 in the game's world
  and in three worlds with a fifth of the props taken away and 400 more
  put in at random (`/tmp/sz/spotall.js`). What's new keeps only the
  names of 1.217 and 1.218. About 27 KB smaller.
* **Equilateral, isosceles or scalene? (v1.223.0)** -
  `src/game/triangles.js` (`GG.Triangles`, key `triangles`, prefix
  `tt`), the garden's 150th table slot and the first to find its spot in
  pass 7 of `GG.tableSpot` (so `GG.spotAll` becomes 7 and the title works
  out the rings of pass 7 ahead). Twelve cards, four of each: equilateral
  (three 4 cm sides, three 60 degree angles, a US yield sign, three equal
  straws), isosceles (sides 5, 5 and 6 cm, angles 70, 70 and 40, a 45
  degree set square, a pointed roof) and scalene (sides 3, 4 and 5 cm, a
  30 degree set square, a sail, angles 40, 60 and 80); each day three,
  never all one answer. Each card's triangle is its three sides `s`
  (`tri` makes its corners, `fit` sizes them); on the left it is drawn
  on squared paper with its sides or angles measured, or as the thing
  (`THINGS`), painted once with `GG.dr.still`; on the right a dark board
  (its dots painted once too) draws it big, and once she answers marks each side and the angle
  opposite it with a colour and a number of ticks or arcs shared by
  equal ones (`groups`), and each angle's size. Eight questions, one a
  day, and ten facts in the notebook under Forces and magnets (beside
  the bridges; every page must be in a topic of three or more). Facts
  from OpenStax Contemporary Mathematics 10.3, CK-12 Geometry 4.4
  (LibreTexts K12) and the US Manual on Uniform Traffic Control Devices
  section 2B.08. Test: `tests21340/triangles.js` (outside the repo).
* **Bigger words, part nine (v1.223.1)** - more canvas words that were
  drawn at 9 to 14 px in close-up pictures are bigger: the bee hotel
  peek's back and door labels (13 px in a picture drawn 300 wide and
  shown 360, `beehotel.js`), the rock scratch test's results (15 px,
  `rocks.js`), the rug picker's bare floor swatch (15 px, `homeart.js`)
  and the Tree Book's western hemlock and subalpine fir notes (14 px
  before the seed picture's own scale, with the fir's two notes moved
  apart, `leafart.js`).
* **Bilateral, radial or asymmetrical? (v1.224.0)** -
  `src/game/symmetry.js` (`GG.Symmetry`, key `symmetry`, prefix `ym`),
  table slot 151 (pass 7). Twelve cards, four of each: bilateral (a
  butterfly, a ladybird, a frog, your own body), radial (a jellyfish, a
  sea anemone, a sea star, a sand dollar) and asymmetrical (tube, finger,
  encrusting and bath sponges); each day three, never all one answer.
  Each animal is drawn round 0, 0 by its own painter in `ART` (the
  bilateral ones draw their left side and flip it with `both`, the radial
  ones turn one part round with `turn`); on the left it stands where it
  lives, on the right on a dark board, both painted once with
  `GG.dr.still`. Once she answers the board draws one dashed line down
  the middle with a fold arrow and both halves tinted alike, every line
  of symmetry of the radial animal one by one (`LINES`), or a line that
  turns half a turn and a cross. Eight questions, one a day, and twelve
  facts in the notebook under Animals. Facts from OpenStax Biology 2e
  27.2, 28.1, 28.2 and 28.7, NOAA Ocean Service "What is a sponge?" and
  the US EPA ReefLink page on tube, barrel and finger sponges. Test:
  `tests21360/symmetry.js` (outside the repo).
* **A smaller game, part forty-one (v1.224.1)** - eleven little helpers
  that 83 scripts each wrote out the same are now kept once on `GG.dr`
  and named where they were used (`var add = GG.dr.btn;` and so on):
  `btn` (a button added to a row, 18 copies), `day` (the garden's day, 35),
  `hz` (a hash of two numbers, 14), `ellA` (an ellipse whatever the sign
  of its radii, 17), `rng` (5), `keyNum` (5), `clamp01` (8), `cap` (7),
  `lc` (6) and `today` (5); and eight `ell` copies that never turned
  their ellipse now use `GG.dr.ell0`. The names stand at the top of the
  function each copy was in, so they are there before anything runs. The
  What's new card keeps only the names of 1.219 and 1.220, and their
  words, with those of 1.217 and 1.218, are now in `HISTORY.md`. About
  9 KB smaller.
* **Perching, swimming or walking feet? (v1.225.0)** -
  `src/game/birdfeet.js` (`GG.BirdFeet`, key `birdfeet`, prefix `bf`),
  table slot 152 (pass 7). Twelve cards, four of each: perching (a robin,
  a songbird landing, a sparrow on a wire, a chickadee), swimming (a
  duck, a loon, a gull, a grebe with lobed toes) and walking on soft
  ground (a jacana on lily pads, a heron in mud, a plover on sand, a
  grouse with its winter fringe in snow); each day three, never all one
  answer. On the left `bird` draws the bird from its colours and shape
  (`BIRDS`) where it lives (`SCENE`), painted once with `GG.dr.still`; on
  the right `foot` draws its foot from above (`FOOT`: perch, web, lobe,
  long, semi or fringe). Once she answers, a twig slides under a perching
  foot and its toes close, a swimming foot paddles (a grebe's lobes fold
  on the way forward), or a walking foot presses into the ground with its
  print and arrows spreading out. Eight questions, one a day, and twelve
  facts in the notebook under Animals. Facts from Ehrlich, Dobkin and
  Wheye's "Feet" (The Birder's Handbook, kept by Stanford), "Bird Feet" in
  Northern Woodlands' The Outside Story and the LibreTexts page "Bird
  Dactyly". Test: `tests21380/birdfeet.js` (outside the repo).
* **A smaller game, part forty-two (v1.225.1)** - seven methods that the
  older tables wrote out the same are now kept once on `GG.dr` and named
  where they were (`near: GG.dr.near` and so on): `near` (within 50 of the
  table, 18 tables, whose own `REACH` went with it), `front` (19),
  `act` (25), `init` (44), `closeCard` (12), `doneTries` (9) and `got`
  (12, only where `day` is already `GG.dr.day`). The What's new card keeps
  only the names of 1.221 and 1.222, and their words are now in
  `HISTORY.md`. About 9 KB smaller.
* **Monotreme, marsupial or placental? (v1.226)** - a mammal board
  (`src/game/mammalbabies.js`, `GG.MammalBabies`, slot 153): twelve
  mammals, three a day, and she says how each one's babies start. Then
  the board shows it: an egg rocks, cracks and opens on a tiny hatchling,
  a jellybean-sized newborn climbs through the fur into the pouch and a
  joey looks out, or a baby grows inside its mother while gold dots run
  down the cord from the placenta. From OpenStax Biology 2e (29.6), the
  Australian Museum, CSIRO, the Smithsonian's National Zoo, the US
  National Park Service, NOAA Fisheries and the US National Institute of
  Child Health and Human Development. Its facts are in the notebook
  under Animals.
* **Bigger words, part ten (v1.226.1)** - the last 9 px words that carry
  information: the bottles at the Cabbage Colour Test (`cabbage.js`, the
  bottles now stand 12 px higher so their two-line tags clear the tick or
  cross over each glass) and the Density Tower (`layers.js`: Honey,
  Washing-up, Water, Oil) get 15 px name tags under them, and the bicarb
  pot at Can It Change Back? (`changes.js`) gets a label like the vinegar
  beside it. The life cycle strip at a garden bed (`lifecycle.js`) writes
  its four names at 12 px instead of 11 (the strip is drawn at half size
  and shown about 1.2 times bigger). Words printed on things, like SALT on
  the salt shaker or PERMANENT on the marker, stay as they were: the
  words under each picture already say what they are. And a start-up fix:
  the four tables that look in pass 7 (`GG.tableSpot`, `all` 7, from the
  triangle board on) made the title warm all six of that pass's rings
  (`GG.warmSpots`, over 200,000 spots, about 57 moments of the title), and
  in the garden every table from the soak test on waited for that. They
  all stand in the nearest ring or the next, so now only `farW7a` is
  warmed; their own looks answer the rest in about a millisecond, with the
  very same answers. The title is done about 50 frames sooner, and
  `tests19730/earlyready`, `tests19780/edgefast` and
  `tests19840/readyfaster`, which had failed since 1.223.0, pass again.
* **Acute, right or obtuse? (v1.227)** - an angle board
  (`src/game/angles.js`, `GG.Angles`, slot 154): twelve angles, three a
  day, each with its size (`a`, in degrees), and she says what kind it
  is. Then a see-through protractor fades in over the two lines, an arc in
  the kind's colour sweeps round from the first line to the second, a
  dashed line marks 90° to measure against, and the size shows (with
  a little square for a right angle). From OpenStax Contemporary
  Mathematics (10.1, 10.2 and 10.4), with the clock's 30° steps and
  the hexagon's 120° worked out from them. Its facts are in the
  notebook under Forces and magnets, beside the triangle board.
* **A smaller game, part forty-three (v1.227.1)** - three more methods
  kept once on `GG.dr`: `noteTries` (the note of days of tries, best and
  questions answered, in GG.pickTable's options for nine of the first
  tables, reading `this.qs`), `closeCard` again (ten more copies of
  `close`) and `notRun` (five copies of `still`). The What's new card
  keeps only the names of 1.223 and 1.224, and their words are now in
  `HISTORY.md`. About 3 KB smaller.
* **Sphere, cylinder or cone? (v1.228)** - a shapes board
  (`src/game/solids.js`, `GG.Solids`, slot 155): twelve everyday things,
  three a day, and she says which solid shape each is. Then the shape
  grows on the board and slowly tips (`solid`, drawn round its middle
  with its far edges dashed), with its flat circles lit gold and their
  names (base, vertex) beside them. From OpenStax Prealgebra 9.6. Its
  facts are in the notebook under Forces and magnets, beside the angle
  board.
* **Smoother picture cards (v1.228.1)** - timing each card of every table
  on its own (`/tmp/sh/cardtime.js`, outside the repo: it sets the card
  through `GG.dr.cardAt` and times `draw` before and at set moments of the
  run) found three slow places. The root box's lawn cards (`roots.js`, about
  6 ms a frame in the test browser): `fibrous` now gathers a tuft's roots
  and draws their edges and middles in one path each (`rootLines`), the sky
  and soil are a still picture, and once the roots have grown (`grown`) the
  grass and roots join that picture, with `R0` moved on the same 90 draws
  so the rain falls where it did; under 1 ms once grown, and the roots are
  a little paler where they cross. The galaxy stars (`galaxies.js`) go into
  eleven steps of brightness (`bucket`, `flush`) and the Milky Way band is
  a still picture (`paintBand`): about 3.5 to 2.2 ms. Five plant group
  cards (`plantgroups.js`: oak, pine, larch, fiddle, dry) paint what never
  moves into the one `layer`: about half the time.
* **Parallel, perpendicular or slanting? (v1.229)** - a lines board
  (`src/game/linepairs.js`, `GG.LinePairs`, slot 156): twelve everyday
  pairs of lines, three a day, and she says how each pair goes together.
  Then the board draws the two lines (`board`): parallel ones with a gold
  gap sliding along them, perpendicular ones with the little square and
  90 degrees, slanting ones with their two angle sizes, the opposite
  angles in the same colour (each card's angle is its `a`). From OpenStax
  Contemporary Mathematics 10.1 and 10.2. Its facts are in the notebook
  under Forces and magnets, beside the shapes board.
* **A tidier notebook, part four (v1.229.1)** - `src/ui/notebook.js`: the
  triangle, angle, shapes and lines boards (`Triangles`, `Angles`,
  `Solids`, `LinePairs`) move out of Forces and magnets into a new topic,
  Shapes and numbers, after it. `src/data/changelog.js` keeps only the names
  of 1.225 and 1.226; their words are in `HISTORY.md`.
* **Half, third or quarter? (v1.230)** - a fractions board
  (`src/game/fractions.js`, `GG.Fractions`, slot 157): twelve everyday
  things cut into equal parts with one part lit, three a day, and she says
  which fraction the lit part is. Then the board cuts a circle into that
  many slices (`pie`), lifts the lit one out and writes the fraction with
  its top and bottom numbers named. From OpenStax Prealgebra 2e 4.1. Its
  facts are in the notebook under Shapes and numbers.
* **A smaller game, part forty-four (v1.230.1)** - `tests/build.js`:
  `plainU` writes each `\uXXXX` code in a quoted string as the letter
  itself in the one-file pages (from U+00A0 up, leaving codes that do not
  show, joiners, direction marks, line separators, variation selectors and
  surrogate halves as they are; templates and regular expressions are not
  touched). About 1,700 codes, 8,600 characters. The trees match
  (tests20470/joined.js); test: `tests21490/plainu.js` (outside the repo).
* **Length, mass or volume? (v1.231)** - a measuring board
  (`src/game/measures.js`, `GG.Measures`, slot 158): twelve measuring
  jobs, three a day, and she says what is being measured. Then the board
  draws the tool for it (`board`: a ruler with a gold bar growing along
  it, scales whose needle turns, or a jug filling up) and names the unit
  (each card's `u`). From NIST's SI units pages for length, mass and
  volume. Its facts are in the notebook under Shapes and numbers. It is
  the first table to stand in the third ring of pass 7 (`farW7c`), so
  `GG.warmLate` (util.js) works out that ring and the second (`LATE7`) a
  few ms at a time after each quick look of the tables before it
  (`findThenLate`, main.js); its own look would otherwise answer about
  ten thousand spots at once (about 17 ms). Every place is the same.
* **Postcards for your wall (v1.327.1)** - a new thing for her cottage
  wall in `GG.HOME_DECOR.item`: `postcards`, Landmark postcards, 20
  sparkles (wall, fw 46, ht 34). `ITEM.postcards` paints four little
  postcards two by two, each a little tilted and pinned with a red pin,
  one from each place on the landmarks board (`A.POSTCARDS`: the Grand
  Canyon's banded walls and river, Uluru on its red plain, Ha Long Bay's
  stone pillars in the sea and Mount Fuji's snowy cone). Before it, timed
  the tables' work in the garden once all 255 stand (their updates,
  places and the stamp of which are ready: about half a millisecond a
  moment in all), and nothing there was worth speeding up. What's new
  keeps only the names of 1.325.0 and 1.325.1 (their lines are in
  `HISTORY.md`). Test: `tests24640/postcards.js` (outside the repo).
* **A snow globe for your home (v1.328.1)** - a new thing for her
  cottage in `GG.HOME_DECOR.item`: `snowglobe`, Snow globe, 25 sparkles,
  standing on the floor (fw 24, fd 12, ht 34). `ITEM.snowglobe` paints
  the wooden base, the glass ball and the little polar bear on its ice
  inside once; `GG.HomeArt.snowGlobeLive` draws the snow over them,
  `A.GLOBE_FLAKES` (12) flakes drifting down inside the glass, round and
  round, kept inside it, and a glint on the glass (called from
  `A.drawItem` and the room's `drawEntry`, like the telegraph key). Before
  it, profiled where the tables' looks spend their time as she comes into
  the garden (about 0.6 s over the first 364 moments, the slowest single
  look about 16 ms) and found nothing worth changing. What's new keeps
  only the names of 1.326.0 and 1.326.1 (their lines are in
  `HISTORY.md`). Test: `tests24680/snowglobe.js` (outside the repo).
* **Your days, written the old ways (v1.329.1)** - in her notebook,
  Your garden in numbers (`GG.Notebook.fillNumbers`) now ends with her
  days in the garden written the old ways (`GG.Notebook.fillWays`, from
  1 to 3,999): a line giving it in Roman numerals (`GG.Numerals.roman`),
  and a canvas, `#nb-ways`, where `GG.Numerals.paintWays` draws it three
  ways side by side, as on the numerals board: Egyptian (lotuses, ropes,
  hobbles and strokes, a row for each, `GG.Numerals.egyptCount`),
  Babylonian (its places in sixties, tens and units in wedges) and Maya
  (its places in twenties, stacked, a shell for an empty place;
  `GG.Numerals.places`). What's new keeps only the names of 1.327.0 and
  1.327.1 (their lines are in `HISTORY.md`). Test:
  `tests24720/oldways.js` (outside the repo).
* **Your walks, counted in paces (v1.335.1)** - after the body measures
  board, the garden counts her footsteps: each step sound in
  `GG.Player.update` adds one to `Save.data.steps` (new in `GG.Save`'s
  fresh save, 0 for an older save), but not while a friend carries her
  (`GG.Friends.riding`). Your garden in numbers, in her notebook
  (`GG.Notebook.numbers`), gains a line for her paces walked, two steps to
  a pace, and once she has walked a thousand paces, a line saying how many
  Roman miles they make, at a thousand paces to the mile. A guest's steps
  stay in the guest's own save. What's new keeps only the names of 1.333.0
  and 1.333.1 (their lines are in `HISTORY.md`). Test:
  `tests24960/paces.js` (outside the repo).
* **Cubit, hand, foot or pace? (v1.335)** - a body measures board,
  `src/game/bodymeasures.js` (`GG.BodyMeasures`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen `bodymeasures`,
  ids `qv-`), at the 262nd table slot, on the rules of all 14, north of the house at 520,-2160 on the tundra,
  about 2,220 px away.
  Three cards for each: the cubit (the arm from the elbow to the tip of the
  middle finger; Egypt's royal cubit, the pharaoh's arm; master cubits of
  granite marked into smaller lengths), the hand (a Shire horse 19 hands to
  its withers; 4 inches, about a fist wide; a miniature horse as small as 5
  hands), the foot (exactly 0.3048 m since 1959; the US survey foot,
  retired on 1 January 2023; three to a yard) and the pace (a left step and
  a right; mille passus, a thousand paces, and the word mile; walkers
  counting paces of two steps). The board is four windows, one for each,
  and the card's one lights up in gold. Eight questions, one a day, and
  thirteen facts in the notebook under Shapes and measures. Facts from
  NIST (the metre's history, Handbook 44 and the survey foot's
  retirement), the American Museum of Natural History and the Ordnance
  Survey. Test: `tests24940/bodymeasures.js` (outside the repo).
* **A good night's sleep and a clearer map (v1.336.1)** - after the glands board (the body
  clock), her bed in the cottage no longer jumps straight to the morning.
  `sleep()` in `src/main.js` starts a 2.6 second nap: the room dims to
  dark and back (`drawNap`), a few soft z's rise above her pillow (still
  ones for less motion), she lies in the bed with her eyes shut, in her
  own skin and hair colours (`drawSleeper`), and she cannot walk off until
  she wakes. The clock moves on to seven in the morning while it is dark
  (`wakeUp`), and the toast comes as she wakes: after an evening (from
  seven at night to five in the morning) it is a night's sleep, with the
  hours she slept; in the day it is still a lovely nap. A nap after
  midnight now wakes her at seven the same day; it used to skip a whole
  day, as the clock had already turned the day over at midnight. What's
  new keeps only the names of 1.334.0 and 1.334.1 (their lines are in
  `HISTORY.md`). Test: `tests25000/goodnight.js` (outside the repo).
  The map's names Taiga and Tundra had come to sit under teal dots, as the
  newest tables filled the top of the map; `GG.mapLabelLayout` now lets
  the names of those two long bands go further along them, up to 100 px
  left or right, when no place nearer is clear (`mapWide`), so they can be
  read again. `tests20310/mapgroups.js` counts six names touching a dot,
  as before the newest tables.
* **Pituitary, thyroid, adrenal or pineal? (v1.336)** - a glands board,
  `src/game/glands.js` (`GG.Glands`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `glands`, ids `xv-`), at
  the 263rd table slot, on the rules of all 14, north-east of the house at
  880,-2040 on the tundra, about 2,220 px away.
  Three cards for each: the pituitary (about the size of a pea, under the
  brain; the master gland, in charge of many others; in the bony hollow
  called the Turkish saddle), the thyroid (butterfly-shaped, at the front
  of the neck; two lobes either side of the windpipe; its hormones control
  how quickly the body uses energy), the adrenal glands (one on top of each
  kidney; adrenaline, for fight or flight; an outer cortex and an inner
  medulla) and the pineal gland (deep in the middle of the brain; more
  melatonin when it is dark; the body's daily clock). The board is four
  windows, one for each, and the card's one lights up in gold. Eight
  questions, one a day, and fourteen facts in the notebook under Your body.
  Facts from the Society for Endocrinology's You and Your Hormones, with
  nothing about illness. Test: `tests24980/glands.js` (outside the repo).
* **A seal at sea (v1.337.1)** - after the seals board, by day in
  spring, summer and autumn (the winter sea is the grey whales'), where she can see the open sea (`GG.FX.seaSpot`, which now
  looks all year round, by day; the grey whale still comes only in
  winter), a harbour seal now and then pokes its head up out of the water,
  looks one way and the other, blinks, and slips under again
  (`GG.FX.sealUpdate`, `GG.FX.drawSeal`): the first after 8 seconds of
  looking at the sea, then one every 45 seconds, each up for 7 seconds.
  The first time, a note says it is a
  harbour seal, and that true seals have holes for ears, but no ear flaps
  (`Save.data.seenSeal`). What's new keeps only the names of 1.335.0 and
  1.335.1 (their lines are in `HISTORY.md`). Test: `tests25040/seal.js`
  (outside the repo).
* **True seal, sea lion, fur seal or walrus? (v1.337)** - a seals board,
  `src/game/pinnipeds.js` (`GG.Pinnipeds`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `pinnipeds`, ids
  `kq-`), at the 264th table slot, on the rules of all 14, west of the house
  at -2200,360 in the mountains, about 2,230 px away.
  Three cards for each: the true seal (holes for ears and no flaps; a
  caterpillar-like wriggle on its belly; grey seal pups that sound like a
  crying baby), the sea lion (a loud bark; the California males' blonde
  crest; paddling with its front flippers and steering with its back ones),
  the fur seal (about 46,500 hairs in each square centimetre; the longest
  flippers in its family; more than 300 days a year at sea) and the walrus
  (tusks on males and females; tusks to pull itself onto the ice; males up
  to 12 feet and 2 tons). The board is four windows, one for each, and the
  card's one lights up in gold. Eight questions, one a day, and fourteen
  facts in the notebook under Kinds of animal. Facts from NOAA Fisheries
  and the Alaska Department of Fish and Game, with nothing about what any
  of them catch. Test: `tests25020/pinnipeds.js` (outside the repo).
* **A settling jar for your home (v1.359.1)** - after the river loads
  board, a settling jar in Decorate my home, under Things (`settlejar`, 25
  sparkles): a glass jar of river water with sand, silt and clay in it, on
  a little wooden stand. Every 40 seconds it turns itself over, end over
  end, and the water goes muddy; then the sand settles first (in about 2
  seconds), the silt next (12) and the clay last (30), each in its own
  layer, and the muddy water clears from the top, as in the jar test the
  Clemson Home & Garden Information Center describes (sand within a
  minute, silt in about 2 hours, clay in about 48). Only its shadow and
  stand are painted once (`ITEM.settlejar`); the jar is drawn live
  (`GG.HomeArt.settleJarLive`, from `settleJarAt(t)`). What's new keeps
  only the names of 1.357.0 and 1.357.1 (their lines are in
  `HISTORY.md`). Test: `tests25920/settlejar.js` (outside the repo).
* **A model spine for your home (v1.360.1)** - after the spine board, a
  model spine on a stand in Decorate my home, under Things (`spinemodel`,
  25 sparkles), seen from the front, its parts in four colours as on the
  board: the seven neck bones blue, the twelve of the middle back green,
  the five of the lower back orange and the sacrum red, with the tailbone
  under it and the hip bones either side. It bends gently from side to
  side once every 6 seconds, each bone leaning a little more than the one
  below it, the sacrum held still. Its shadow, stand, hips and sacrum are
  painted once (`ITEM.spinemodel`); the bones above are drawn live
  (`GG.HomeArt.spineModelLive`, from `spineModelAt(t)`). What's new keeps
  only the names of 1.358.0 and 1.358.1 (their lines are in
  `HISTORY.md`). Test: `tests25960/spinemodel.js` (outside the repo).
* **A rainbow crystal for your home (v1.456.1)** - a new thing in Things,
  `rainbowcrystal` (Rainbow crystal, 25 sparkles): three clear quartz
  crystals growing together on a little wooden stand (painted once,
  `ITEM.rainbowcrystal`). On a sunny day, which is daytime with no rain or
  snow (`rainbowSunny`), five little rainbows lie on the floor around it,
  each a soft patch running from red to violet, never stripes, and one
  that goes round behind the stand is hidden by it; when she walks up
  close (`GG.HomeArt.RAINBOWCRYSTAL.reach`), they slowly drift round it
  and a glint brightens on the crystal (`rainbowCrystalAt(u)`, drawn live
  by `rainbowCrystalLive`, each crystal keeping its own clock in
  `rainbowCrystalState`, and `house.js` starting it when she comes
  close). At night, or while it rains or snows, there are none; for less
  motion they stay where they are. Pure quartz, traditionally called rock
  crystal or clear quartz, is colourless and transparent (Wikipedia,
  Quartz). What's new now keeps only the names of 1.454.0 and 1.454.1.
  Test: `tests29820/rainbowcrystal.js` (outside the repo).

* **Amethyst, citrine, rose quartz or smoky quartz? (v1.456)** - a quartz
  board, `src/game/quartzkinds.js` (`GG.QuartzKinds`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen `quartzkinds`,
  ids `yl-`, the 383rd spot, west of the house, up on Cloudtop Ridge). The
  rocks list has clear and milky quartz, agate and jasper, and an amethyst
  geode stands in the cottage, but no board had the coloured kinds; this one
  says nothing about geodes, hardness or quartz watches. Three cards for
  each: amethyst (violet from natural radiation and a little iron;
  yellow-orange or brown when heated, like citrine, and fading in strong
  light; February's birthstone, as hard as any quartz), citrine (rare in
  nature, most of it made by heating amethyst or smoky quartz; see-through
  and yellow, the cause of its colour not agreed; a newer choice for
  November's birthstone, in place of yellow topaz, and found in Bolivia
  among other places), rose quartz (light pink, never well-shaped crystals,
  only lumps; its colour from tiny fibres of a mineral related to
  dumortierite; unlike crystals of pink quartz, it does not fade in
  sunlight) and smoky quartz (brown to black, its colour from natural rays
  given off by the rock around it; Cairngorm quartz from the Cairngorm
  Mountains of Scotland, used in Scottish jewellery; morion, so dark that no
  light passes, and fading if heated a lot). The pictures use a calm room
  (`room`), a six-sided crystal with a pointed top (`crystal`), crystals
  standing along a rock that lean only a little, never fanning out from one
  point (`cluster` and `rockBed`), an uneven lump of stone, never round
  (`lump`), a ring with a stone set in it (`ring`) and a colour mixer
  (`mix`). The board is four little windows, and the card's one lights up in
  gold and comes to life (`growing`, `warming`, `sweeping` and `darkening`).
  A question a day about quartz, and twelve facts in the notebook, under
  Rocks and the Earth. From Wikipedia on amethyst, citrine, rose quartz and
  smoky quartz. Test: `tests29800/quartzkinds.js` (outside the repo).

* **A marbling tray for your home (v1.455.1)** - a new thing in Things,
  `marblingtray` (Marbling tray, 25 sparkles): a wooden tray of water on
  a little bench, with a sheet of paper beside it (painted once,
  `ITEM.marblingtray`). When she walks up close
  (`GG.HomeArt.MARBLINGTRAY.reach`), the water is clear again, then drops
  of blue, gold, green and purple fall on it, one colour after another,
  and spread out, a stick swirls them, and a sheet of paper is laid on the
  water and lifted off with the pattern, which then lies beside the tray
  (`marblingTrayAt(u)`, drawn live by `marblingTrayLive`, each tray
  keeping its own clock in `marblingTrayState`, and `house.js` starting it
  when she comes close). The pattern's colours and waves come from the
  garden day (`marblingSeed`), so it is new each day; for less motion it
  stays as it is. Colours are dropped on one after another, and each
  marbled print is a unique monotype (Wikipedia, Paper marbling). What's
  new now keeps only the names of 1.453.0 and 1.453.1. Test:
  `tests29780/marblingtray.js` (outside the repo).

* **Origami, kirigami, quilling or marbling? (v1.455)** - a paper crafts
  board, `src/game/papercraft.js` (`GG.PaperCraft`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen `papercraft`, ids
  `yk-`, the 382nd spot, north of the house, in the Tundra). No board had
  any of the four crafts. Three cards for each: origami (ori, to fold, and
  kami, paper, a flat square folded into a finished shape, folders today
  mostly not cutting, gluing or marking it; the Japanese paper crane, the
  best-known model; the Miura fold, used to open out big solar panels on
  satellites), kirigami (kiri, cut, and kami, paper, folded and cut too;
  designs that stand up away from the page, and Nahoko Kojima's paper
  sculptures; Florence Temko's book of 1962), quilling (strips of paper
  rolled, shaped and glued, for greeting cards and wedding invitations;
  named after birds' feather quills, a slotted tool now quicker; a hobby for
  young ladies in England, written of in a magazine of 1786, and now in art
  galleries) and marbling (patterns like smooth marble, from colours
  floating on water taken up by paper or cloth; suminagashi, floating ink,
  from the 12th century; marbled book covers and end-papers in Europe, and
  ebru in Turkey). The pictures use a calm room (`room`), a paper crane
  (`crane`) and the steps of folding one (`folding`), a pop-up card whose
  house and tree stand up only once it is open past its fold (`popup`),
  coils of rolled strip with their spirals drawn in, the strip still to roll
  lying flat, never hanging like a stick (`coil` and `flower`), wavy marbled
  bands that never lie straight (`marbled`) and flat, uneven blots of
  colour, never round balls (`blots`). The board is four little windows, and
  the card's one lights up in gold and comes to life (`folds`, `popping`,
  `coiling`, and `dropping`, `swirling` and `laying`). A question a day
  about paper crafts, and twelve facts in the notebook, under Materials.
  From Wikipedia on origami, kirigami, quilling and paper marbling. Test:
  `tests29760/papercraft.js` (outside the repo).

* **A little letterpress for your home (v1.454.1)** - a new thing in
  Things, `letterpress` (Little letterpress, 25 sparkles): a small black
  iron printing press with a round ink plate on top, a lever at its side and a
  tray in front (painted once, `ITEM.letterpress`). When she walks up close
  (`GG.HomeArt.LETTERPRESS.reach`), its tray is empty again, and then it
  prints three cards, one by one: its lever comes down, the press closes
  on a card, and the card slides out onto the tray with a star printed on
  it, green, then blue, then purple (`letterpressAt(u)`, drawn live by
  `letterpressLive`, each press keeping its own clock in
  `letterpressState`, and `house.js` starting it when she comes close); the
  cards stay when she walks away, and for less motion it stays as it is.
  Letterpress printing presses an inked, raised surface against sheets of
  paper, and is thought of as a craft, done by hand (Wikipedia, Letterpress
  printing). What's new now keeps only the names of 1.452.0 and 1.452.1.
  Test: `tests29740/letterpress.js` (outside the repo).
* **Woodblock, clay type, press or lithography? (v1.454)** - a printing
  board, `src/game/printing.js` (`GG.Printing`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `printing`, ids
  `yj-`, the 381st spot, north-west of the house, in the Spruce Taiga). No
  board had printing itself; the landmarks board's Hokusai prints are
  woodblock prints, and this board says nothing about them. Three cards for
  each way: the woodblock (begun in China long ago to print on cloth, the
  oldest pieces from before 220 AD; the Diamond Sutra of 11 May 868, the
  oldest printed scroll with a sure date; only the picture's lines left
  standing to take the ink), clay type (Bi Sheng's tiles in the 1040s, one
  for each character, set in an iron frame on an iron plate; sticky clay cut
  as thin as the edge of a coin and heated hard, wood tried and given up for
  its grain; known only from Shen Kuo's Dream Pool Essays), the printing
  press (Johannes Gutenberg, a goldsmith, around 1440, his shop in Mainz at
  first the only one in Europe; the first letters cast from lead, tin and
  antimony; a case of about 290 letter boxes, and an ink with oil in it) and
  lithography (Alois Senefelder, a German author and actor, in 1796, drawing
  on smooth limestone; oil and water pushing each other away, the drawing
  made with something greasy such as a wax crayon; at first mostly music and
  maps, and most books now printed by offset lithography). The pictures use
  a warm room (`room`), a leaf that every print shows (`leaf`), lines of
  writing drawn as uneven dashes, never even stripes (`writing`), clay tiles
  with made-up strokes, not real characters (`tile`), a wooden press with
  solid sides (`press`), a flat stone lying down (`stone`), a greasy drawing
  of a house and a flower (`drawing`) and an ink roller (`roller`). The
  board is four little windows, and the card's one lights up in gold and
  comes to life (`inking` and `lifting`, `setting`, `pressed` and `plate`,
  and `rolling`). A question a day about printing, and twelve facts in the
  notebook, under Materials. From Wikipedia on woodblock printing, Bi Sheng,
  the printing press and lithography. Test: `tests29720/printing.js`
  (outside the repo).

* **A Saturn lamp for your home (v1.453.1)** - a new thing in Things,
  `saturnlamp` (Saturn lamp, 25 sparkles): a glowing ball, banded like
  Saturn, on a little wooden stand, with a clear ring round it (the stand
  painted once, `ITEM.saturnlamp`; the ball and its ring drawn live by
  `saturnLampLive`). When she walks up close
  (`GG.HomeArt.SATURNLAMP.reach`), it glows brighter, and its ring slowly
  tilts shut until it is seen edge on and almost vanishes, then tilts open
  again (`saturnLampAt(u)`, each lamp keeping its own clock in
  `saturnLampState`, and `house.js` starting it when she comes close); for
  less motion its ring stays open. As Saturn's rings seem to from the
  Earth, which passes through their plane every 13 to 15 years: in 1612
  they vanished from Galileo's view, and came back in 1613 (Wikipedia,
  Rings of Saturn). What's new now keeps only the names of 1.451.0 and
  1.451.1. Test: `tests29700/saturnlamp.js` (outside the repo).
* **Rings of Saturn, Jupiter, Uranus or Neptune? (v1.453)** - a rings board,
  `src/game/planetrings.js` (`GG.PlanetRings`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `planetrings`, ids
  `yi-`, the 380th spot, north of the house, in the tundra). The planets
  board already says that all four giant planets have rings; this board
  tells each one's story. Three cards for each: Saturn's (the biggest and
  most complicated rings of any planet, reaching 80,000 km out; 99.9 per
  cent water ice, the main rings mostly only about 10 m thick; Galileo's
  ears in 1610, Huygens's disc in 1655), Jupiter's (first seen by Voyager 1
  on 4 March 1979, the third set found; faint, and mostly dust knocked off
  small moons such as Metis and Adrastea; a thick inner halo ring and a
  bright, very thin main ring), Uranus's (found in 1977 by James Elliot,
  Edward Dunham and Jessica Mink when a star blinked out five times before
  passing behind the planet and five times after; 13 very dark rings, the
  epsilon ring the brightest; the second set found, first pictured by
  Voyager 2 in 1986) and Neptune's (five main rings named after astronomers
  such as Galle, Lassell and Adams; five bright arcs in the Adams ring; a
  ring first spotted in 1968, and made sure of by Voyager 2 in 1989). The
  pictures use dark space with a few stars (`space`), planets lit from one
  side (`planet`), rings drawn in two halves, the far half behind the planet
  and the near half in front (`ring`, `ringed`), a probe (`probe`), lumps of
  ring ice (`chunk`) and a twinkling star (`twinkle`). The board is four
  little windows, and the card's one lights up in gold and comes to life
  (`tilting`, `dusting`, `passing`, with `starHidden` telling when the star
  is behind a ring or the planet, and `arcing`). A question a day about the
  planets' rings, and twelve facts in the notebook, under Space. From
  Wikipedia on the rings of Saturn, Jupiter, Uranus and Neptune. Test:
  `tests29680/planetrings.js` (outside the repo).

* **A delta tray for your home (v1.452.1)** - a new thing in Things,
  `deltatray` (Delta tray, 25 sparkles): a long wooden tray of sand that
  slopes down to a little pool at its far end, with a small metal tank of
  water at its top end (painted once, `ITEM.deltatray`). When she walks up
  close (`GG.HomeArt.DELTATRAY.reach`), the sand is smoothed, then a
  stream runs down from the tank, and where it reaches the still pool a
  fan of new sand, a little delta, grows out into it, splitting into one,
  two, three and then four channels (`deltaTrayAt(u)`, drawn live by
  `deltaTrayLive`, each tray keeping its own clock in `deltaTrayState`, and
  `house.js` starting it when she comes close); the delta stays when she
  walks away, and for less motion it stays as it is. Like a real delta,
  made where a river meets slow or still water and drops what it carries
  (Wikipedia, River delta). What's new now keeps only the names of 1.450.0
  and 1.450.1. Test: `tests29660/deltatray.js` (outside the repo).

* **Ganges, Nile, Mississippi or Okavango? (v1.452)** - a deltas board,
  `src/game/deltas.js` (`GG.Deltas`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `deltas`, ids `yh-`, the
  379th spot, north of the house, in the tundra). Three cards for each of
  four great river deltas: the Ganges Delta (the largest river delta in the
  world, more than 105,000 square kilometres, in Bangladesh and India; the
  Sundarbans, the largest mangrove forests; nicknamed the Green Delta), the
  Nile Delta (like a triangle or a flower from above, along 240 km of the
  Mediterranean coast; the Rosetta Stone found there in 1799; two main
  branches, Damietta and Rosetta), the Mississippi Delta (the
  seventh-largest, in Louisiana; New Orleans, the birthplace of jazz; a
  stopping place for birds on their long flights) and the Okavango Delta (in
  Botswana, never reaching the sea, its water going up into the air in the
  Kalahari; the 1000th place on the World Heritage List, in 2014; its flood
  in the dry winter, June to August). The coast waters board already says
  that a delta is named after a Greek letter, forms where a river slows, and
  that the Mississippi's is shaped like a bird's foot, so this board leaves
  those out. The pictures use river channels seen from above (`channels`),
  mangrove trees (`mangrove`), and white birds flying (`bird`) and standing
  (`wader`). The board is four little windows, and the card's one lights up
  in gold and comes to life (`growing`, `spreading`, `landing`, `flooding`).
  A question a day about deltas, and twelve facts in the notebook, under
  Rivers and oceans. From Wikipedia on the river delta, the Ganges Delta,
  the Nile Delta, the Mississippi River Delta and the Okavango Delta. Test:
  `tests29640/deltas.js` (outside the repo).

* **A flower crown to wear (v1.451.1)** - a new accessory, `flowercrown`
  (Flower crown, in `GG.LOOKS.ACCS` right after the flower clip): a ring
  of green leaves over the head, the same line as the headband's, with
  five little flowers in the accessory's colour round it (four from the
  side) and a pair of leaves between each two, drawn in `drawAcc` in
  `src/render/playerart.js`; like the midsommarkrans, a wreath of flowers
  and leaves worn at Midsummer in Sweden (Wikipedia, Midsommarkrans). It
  comes off for the riding helmet, as the cap, the sun hat and the Black
  Forest hat do, and its tile in My character shows a little more above
  the head. What's new now keeps only the names of 1.449.0 and 1.449.1.
  Test: `tests29620/flowercrown.js` (outside the repo).

* **Equals, plus, times or division sign? (v1.451)** - a signs board,
  `src/game/mathsigns.js` (`GG.MathSigns`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `mathsigns`, ids `yg-`, the
  378th spot, north of the house, in the tundra). Three cards for each of
  four signs used in sums: the equals sign (invented in 1557 by Robert
  Recorde, a mathematician from Wales, in The Whetstone of Witte; two lines
  side by side because no two things can be more equal; much wider at
  first), the plus sign (a quick way to write et, the Latin for and; perhaps
  first in Nicole Oresme's notes of the 1300s; used by Johannes Widmann in
  1489 for a surplus, not yet for adding), the times sign (first known in
  1618, in extra pages at the back of a book by John Napier; used by William
  Oughtred in 1631; read as by between two lengths) and the division sign
  (first used by Johann Rahn in 1659; also called the obelus, from a Greek
  word for a sharpened stick or a pointed pillar; used to mean take away in
  Norway). The signs are always drawn as shapes (`equalsSign`, `plusSign`,
  `timesSign`, `divisionSign`, `minusSign`), never as letters, as the game's
  fonts may not have a division sign; the pictures also use old books
  (`openBook`, `closedBook`, `scribble`), pebbles (`pebble`), a pointed
  stone pillar (`pillar`), floor tiles (`tile`) and a floor with a rug. The
  board is four little windows, and the card's one lights up in gold and
  comes to life (`narrowing`, `joining`, `tiling`, `sharing`). A question a
  day about the signs in sums, and twelve facts in the notebook, under
  Numbers and data. From Wikipedia on the equals sign, the plus and minus
  signs, the multiplication sign and the obelus. Test:
  `tests29600/mathsigns.js` (outside the repo).

* **A smaller one-file garden (v1.450.1)** - the one-file page,
  `dist/index.html`, now goes out packed, as the copy in Claude is:
  `tests/pack.js` is a module now (`packPage(page)`, which gives the packed
  page, or null if it cannot find the page's script), and `tests/build.js`
  packs the standalone page with it before writing it, so its one big script
  goes in deflated and written in base64, in a script the browser does not
  run, followed by the little script that unpacks it and runs it in its
  place before the page goes on. About 8.6 MB to about 3.7 MB, well inside
  the 9 MB budget its two size checks keep, with room for many more tables;
  `dist/artifact.html` and the site itself are not changed, and run on its
  own `tests/pack.js` packs a page exactly as before. If the page cannot be
  packed, it goes out as it is. What's new now keeps only the names of
  1.448.0 and 1.448.1 (their words are in `HISTORY.md`). Test:
  `tests29580/packindex.js` (outside the repo), which unpacks it with zlib
  and boots it.

* **Uyuni, Bonneville, Etosha or Lake Eyre? (v1.450)** - a salt flats board,
  `src/game/saltflats.js` (`GG.SaltFlats`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `saltflats`, ids `yf-`, the
  377th spot, north of the house, in the Spruce Taiga). Three cards for each
  of four salt flats: Salar de Uyuni (in Bolivia, the biggest salt flat in
  the world, about 10,582 square kilometres and 3,656 m up; still water
  turns it into the biggest mirror in the world; hotels near it built of its
  salt), the Bonneville Salt Flats (in Utah, what is left of the ice-age
  Lake Bonneville; cars have raced on its Speedway since 1914; freezing and
  thawing leave six-sided shapes in its crust), Etosha Pan (in Namibia, 120
  km long, wholly inside a national park; its name means Great White Place;
  in a very good rainy season a lake about 10 cm deep, and flamingos and
  pelicans come) and Lake Eyre (also called Kati Thanda, with the lowest
  natural point in Australia, about 15 m below sea level; full only three
  times between 1860 and 2025; about 200,000 pelicans came in 1989 and
  1990). The pictures use a salt flat under a blue sky (`flat`), clouds
  (`cloud`), a racing car (`car`), flamingos (`flamingo`), pelicans
  (`pelican`), thorn trees (`acacia`) and six-sided ridges of salt
  (`hexRidge`). The board is four little windows, and the card's one lights
  up in gold and comes to life (`mirroring`, `racing`, `filling`, `flying`).
  A question a day about salt flats, and twelve facts in the notebook, under
  Landscapes. From Wikipedia on the salt flat, Salar de Uyuni, the
  Bonneville Salt Flats, Etosha Pan and Kati Thanda-Lake Eyre. Test:
  `tests29560/saltflats.js` (outside the repo).

* **A paint box for your home (v1.449.1)** - after the paints board, a paint
  box for her cottage, for 25 sparkles in Things (`paintbox` in
  `src/data/homedecor.js`): a little tin of watercolours, six pans of colour
  in a row, with a brush and a sheet of white paper held in its open lid
  (the tin, its pans, its lid and the paper painted once, `ITEM.paintbox`).
  When she walks up close (`GG.HomeArt.paintBoxState`, the time she came
  close), the paper is fresh again, and then the brush paints three washes
  onto it, one by one, yellow, then blue, then red, each laid on see-through
  (drawn with the canvas's multiply), so that where two cross they make
  green, orange and purple (`GG.HomeArt.paintBoxAt`, drawn live by
  `GG.HomeArt.paintBoxLive`); when she walks away the three washes stay, and
  for less motion it stays as it is. From Wikipedia on watercolour painting
  (transparency is the main characteristic of watercolours). What's new now
  keeps only the names of 1.447.0 and 1.447.1 (their words are in
  `HISTORY.md`). Test: `tests29540/paintbox.js` (outside the repo).

* **Fresco, oil, watercolour or acrylic? (v1.449)** - a paints board,
  `src/game/paintkinds.js` (`GG.PaintKinds`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `paintkinds`, ids
  `ye-`, the 376th spot, north-east of the house, in the Spruce Taiga).
  Three cards for each of four ways of painting: fresco (painted onto
  freshly laid, wet lime plaster, which sets with the painting in it; from
  the Italian for fresh; Michelangelo's Sistine Chapel ceiling, 1508 to
  1512), oil paint (colours mixed with a drying oil such as linseed oil; it
  dries by taking in oxygen, and is usually dry to the touch within two
  weeks; the oldest known oil paintings were made in Afghanistan in the 600s
  AD, and painters such as Jan van Eyck made it the usual paint in the Low
  Countries in the 1400s), watercolour (colours held in water, see-through,
  usually on special paper; J. M. W. Turner's most important new steps were
  in it) and acrylic (fast-drying, its colours in a mix made by people;
  mixed with water, but water-resistant once dry; first used in the 1940s).
  The pictures use a plaster wall (`wall`) with a little picture painted
  into it (`frescoPic`), a paintbrush (`brush`), an easel and canvas
  (`easel`), thick strokes of oil paint (`strokes`), washes of watercolour
  (`wash`, `blob`), tubes of paint (`tube`), raindrops (`drop`) and flax
  flowers (`flax`). The board is four little windows, and the card's one
  lights up in gold and comes to life (`brushing`, `dabbing`, `spreading`,
  `shedding`). A question a day about paints, and twelve facts in the
  notebook, under Materials. From Wikipedia on fresco, the Sistine Chapel
  ceiling, oil painting, watercolour painting, J. M. W. Turner and acrylic
  paint (the painters board has four painters and the colour mixing board
  mixes paints, so this board keeps to the paints themselves). Test:
  `tests29520/paintkinds.js` (outside the repo).

* **A crater tray for your home (v1.448.1)** - after the craters board, a
  crater tray for her cottage, for 25 sparkles in Things (`cratertray` in
  `src/data/homedecor.js`): a low wooden tray of fine grey sand, like the dust
  on the Moon, with three glass marbles (the tray and smooth sand painted
  once, `ITEM.cratertray`). When she walks up close
  (`GG.HomeArt.craterTrayState`, the time she came close), the sand is
  smoothed flat, and then the marbles drop into it one by one, each leaving a
  round crater with a raised rim and rays of sand thrown out all round it, and
  resting at the back of it (`GG.HomeArt.craterTrayAt`, drawn live by
  `GG.HomeArt.craterTrayLive`); when she walks away the three craters stay,
  and for less motion it stays as it is. From Wikipedia on the impact crater
  (impact craters typically have raised rims and floors lower than the land
  around them; most of the material thrown out lands within a few crater
  radii, and its radial streaks are called a ray system). What's new now keeps
  only the names of 1.446.0 and 1.446.1 (their words are in `HISTORY.md`).
  Test: `tests29500/cratertray.js` (outside the repo).
* **Meteor Crater, Vredefort, Lonar or Ries? (v1.448)** - a craters board,
  `src/game/craters.js` (`GG.Craters`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `craters`, ids `yd-`, the
  375th spot, north-east of the house, in the Spruce Taiga). Three cards for
  each of four craters made when a rock from space struck the Earth: Meteor
  Crater (also called Barringer Crater, still owned by the Barringer family;
  NASA astronauts trained in it for the Apollo trips to the Moon; made about
  50,000 years ago in the desert of northern Arizona), Vredefort (in South
  Africa, made about 2 billion years ago by a space rock about 20 to 25 km
  wide; worn away to part of a ring of hills 70 km across; its middle, the
  Vredefort Dome, a UNESCO World Heritage Site from 2005), Lonar Lake (in
  India, the only impact crater on Earth made entirely in basalt; its salty,
  very alkaline lake turned from green to pink in June 2020) and the Ries
  crater (in Germany, 24 km across and about 14.8 million years old; a town
  stands inside it, whose stone buildings hold millions of tiny diamonds;
  the green glass moldavite is believed to come from it). The pictures use a
  desert under a blue sky (`desert`), a crater's rim and bowl (`crater`), a
  little astronaut (`astronaut`), round green hills set round a part-ring
  (`hill`, `ringSpot`), a lake in a basalt crater (`lake`, `lakeCol`), stone
  houses and a church (`house`, `church`), twinkles (`twinkle`) and a lump
  of moldavite (`glassLump`). The board is four little windows, and the
  card's one lights up in gold and comes to life (`walking`, `growing`,
  `pinking`, `twinkling`). A question a day about craters, and twelve facts
  in the notebook, under Landscapes. From Wikipedia on Meteor Crater, the
  Vredefort impact structure, Lonar Lake and the Ries crater (the meteors
  board has Meteor Crater's size and the rock that made it, so this board
  keeps to other things about it). Test: `tests29480/craters.js` (outside
  the repo).

* **A haiku scroll for your home (v1.447.1)** - after the poems board, a haiku
  scroll for her cottage wall, for 25 sparkles in Things (`haikuscroll` in
  `src/data/homedecor.js`): a hanging scroll on a nail, its paper mounted on
  blue-green cloth between a slim rod at the top and a round one at the
  bottom, with three lines of poem brushed in ink (painted once,
  `ITEM.haikuscroll`) and a little painting of the season it is now at the top
  of the paper, as the four seasons picture has the seasons: blossom in
  spring, a dragonfly over the reeds in summer, coloured leaves in autumn and
  snow on a bare twig in winter (drawn live, `GG.HomeArt.haikuScrollLive`,
  still for less motion). Each garden day, the first time she walks up to it,
  a note shows the day's haiku (`GG.House.haikuUpdate`, saved as `haikuDay`),
  one of four for each season (`GG.HomeArt.HAIKU`, `GG.HomeArt.haikuFor`),
  written new for her garden, each of 5, 7 and 5 sounds. From Wikipedia on
  haiga (a haiku with a little painting, often painted by the poet with the
  same brush and ink) and on the kakemono (a Japanese hanging scroll, rolled
  up for keeping round the rod at its bottom). What's new now keeps only the
  names of 1.445.0 and 1.445.1 (their words are in `HISTORY.md`). Test:
  `tests29460/haikuscroll.js` (outside the repo).
* **Haiku, limerick, sonnet or acrostic? (v1.447)** - a poems board,
  `src/game/poems.js` (`GG.Poems`, on `GG.pickTable` with its usual answers
  and buttons, save key, card and screen `poems`, ids `yc-`, the 374th spot,
  east of the house, in the Cherry Grove). Three cards for each of four
  kinds of poem: the haiku (a short poem from Japan in three parts of 5, 7
  and 5 sounds, in English often three lines of 5, 7 and 5 syllables; it
  traditionally has a kigo, a word for the season, and often a kireji, a
  cutting word; it began as the opening part of a renga, and Masaoka Shiki
  gave it its name at the end of the 19th century; one of the best known is
  the old pond, with a frog leaping in), the limerick (five lines, the
  first, second and fifth rhyming and the shorter third and fourth sharing
  another rhyme, AABBA; Edward Lear made it popular in A Book of Nonsense,
  1846, and wrote 212; its name is generally taken from the city and county
  of Limerick in Ireland, and may come from a party game that asked Will you
  come up to Limerick?), the sonnet (traditionally fourteen lines, the ninth
  often bringing a turn, the volta; from the Italian sonetto, little song;
  it began in Sicily in the 13th century and Giacomo da Lentini is said to
  have invented it; Shakespeare's 154 were first printed together in 1609,
  almost all ending with a rhyming couplet) and the acrostic (the first
  letters of the lines spell a word, a name or a phrase; from Greek words
  for top and verse; in a double one the last letters spell one too, a
  telestich; the closing poem of Through the Looking-Glass, 1871, spells
  Alice Pleasance Liddell, after whom the book's Alice was named). The
  pictures use a page of writing with its words drawn as little blocks
  (`page`, `blocks`), a sprig of blossom (`blossom`), a leaping frog and a
  splash (`frog`, `splash`), music notes (`note`), a book (`book`), a rowing
  boat (`boat`), the sun (`sun`) and little houses (`house`). The board is
  four little windows, and the card's one lights up in gold and is written
  out line by line (`counting`, `rhyming`, `filling`, `spelling`). A
  question a day about poems, and twelve facts in the notebook, under Light
  and sound. From Wikipedia on the haiku, the limerick, the sonnet,
  Shakespeare's sonnets, the acrostic, Through the Looking-Glass and the
  glossary of poetry terms. Test: `tests29440/poems.js` (outside the repo).

* **A solar lamp by the gate (v1.446.1)** - after the batteries board, a
  solar lamp on a little stake outside the fence, to the right of the gate,
  past the wind turbine (`World.solarlamp`, a solid prop drawn by
  `GG.Props.solarlamp` in `src/render/propart.js`: a thin dark stake, a
  little frosted glass and a cap with a dark blue solar panel on top). When
  it is dark (`GG.SolarLamp.on`) its glass is lit, and `GG.FX.drawLights`
  adds a warm glow round it and a pool of light on the grass. The first time
  she comes up to it, a note says how it works, by day or by night
  (`GG.FX.slUpdate`, saved as `seenSolarLamp`). From Wikipedia on the solar
  lamp: a lighting system made of an LED lamp, solar panels, a battery and a
  charge controller, whose battery, charged by the solar panel, saves up
  energy and gives power at night, and which turns itself on at dark. What's
  new now keeps only the names of 1.444.0 and 1.444.1 (their words are in
  `HISTORY.md`). Test: `tests29420/solarlamp.js` (outside the repo).

* **Alkaline, button cell, lithium-ion or lead-acid? (v1.446)** - a
  batteries board, `src/game/batteries.js` (`GG.Batteries`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `batteries`, ids `yb-`, the 373rd spot, south-west of the house, in
  the swamp). Three cards for each of four kinds of battery: the alkaline
  battery (named for the alkali inside it, usually potassium hydroxide; its
  negative side is zinc and its positive side manganese dioxide; the
  Canadian engineer Lewis Urry invented the modern kind in the 1950s; made
  to be used up, though some can be recharged a few times; it lasts longer
  on the shelf than a zinc-carbon battery; sizes such as AAA, AA, C and D),
  the button cell (also called a watch battery or a coin battery; a squat
  cylinder, usually 5 to 25 mm across and 1 to 6 mm high; in wristwatches
  and pocket calculators, and tiny zinc-air ones in hearing aids; on a
  CR2032 the C means lithium, the R round, and it is 20 mm across and 3.2 mm
  high), the lithium-ion battery (rechargeable, it made phones, laptops and
  electric cars possible; lithium ions move from the negative to the
  positive side as it is used and back as it charges; usually 3.6 or 3.7
  volts; Goodenough, Whittingham and Yoshino won the 2019 Nobel Prize in
  Chemistry for it, and Sony began selling the first in 1991, to Yoshino's
  design) and the lead-acid battery (invented in 1859 by a French physicist,
  the first kind of rechargeable battery; it keeps its energy between lead
  and lead dioxide; it gives the big burst of current a car's starter motor
  needs, and keeps emergency lights on in a power cut; about 2.1 volts a
  cell; in the United States 99% of battery lead was recycled between 2017
  and 2021, up from 76% in 1970). The pictures use a wall and a table
  (`room`), a road (`road`), an AA-style battery (`aa`), a button cell
  (`coin`), a flat phone battery (`pack`), a car battery (`carbat`), a torch
  (`torch`), a wristwatch (`watch`), a pocket calculator (`calc`), a phone
  (`phone`), a little car with its battery under the bonnet (`car`), a medal
  (`medal`) and lithium ions (`ion`). The board is four little windows, and
  the card's one lights up in gold and happens (`lighting`, `ticking`,
  `charging`, `starting`). A question a day about batteries, and twelve
  facts in the notebook, under Electricity. From Wikipedia on the alkaline
  battery, the button cell, the lithium-ion battery and the lead-acid
  battery. Test: `tests29400/batteries.js` (outside the repo).

* **An albatross at sea (v1.445.1)** - after the seabirds board, by day an
  albatross now and then glides over the sea in view (`GG.FX.albUpdate`,
  `src/render/fx.js`), further out than the seals, weaving from side to
  side on its long, stiff wings without ever flapping them (`ALB_WEAVE`,
  `GG.FX.albHeading`), with its shadow on the water below. It comes at any
  time of year, and waits for a moment when no whale, seal, ship or
  leatherback is in sight, but they do not wait for it, as it is up in the
  air: the first after `ALB_FIRST` seconds of looking at the sea, then one
  every `ALB_EVERY` seconds, each in sight for `ALB_LIFE` seconds. The
  first time, a note says what it is (kept as `seenAlbatross` in the
  save). It is drawn from above (`GG.FX.albShape`, `GG.FX.drawAlbatross`).
  From Wikipedia on the albatross: it can cover almost 1,000 km a day
  without flapping its wings, and the great albatrosses have the widest
  wings of any bird, more than 3.4 metres. What's new now keeps only the
  names of 1.443.0 and 1.443.1 (their words are in `HISTORY.md`). Test:
  `tests29380/albatross.js` (outside the repo).

* **Albatross, frigatebird, gannet or shearwater? (v1.445)** - a seabirds
  board, `src/game/seabirds.js` (`GG.Seabirds`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `seabirds`, ids
  `ya-`, the 372nd spot, west of the house, in the savanna). Three cards for
  each of four seabirds: the albatross (the great albatrosses have the
  widest wings of any bird, more than 3.4 metres; a sheet of tendon at the
  shoulder locks the wing out straight, and it can travel almost 1,000 km a
  day without flapping; Wisdom, a Laysan albatross ringed on Midway Island
  in 1956, hatched another chick in 2021 at at least 70, the oldest known
  wild bird; pairs form over several years with ritual dances and last for
  life), the frigatebird (the male puffs up a big red throat pouch in the
  breeding season to attract a mate; one, tracked by satellite over the
  Indian Ocean, stayed in the air for two months, and they sleep on the
  wing, usually with one half of the brain at a time; it never settles on
  the sea, as its feathers would soak through, and for its weight it has
  more wing than any other bird; five kinds, over tropical oceans), the
  gannet (the northern gannet is the largest seabird of the northern
  Atlantic, mainly white with dark wingtips and a yellowish head; it dives
  from as high as 70 metres and can hit the water at up to 100 km an hour;
  its nostrils are inside its bill and can be closed; over 150,000 nest on
  the Bass Rock in Scotland, the biggest colony in the world, and from the
  shore much of the rock looks white) and the shearwater (the Manx
  shearwater flies low, tipping from side to side on stiff wings with its
  wingtips almost touching the water, flashing black then white; it nests in
  burrows on small islands, visited only at night, and winters off Brazil
  and Argentina; one ringed on Bardsey Island in 1957 was reckoned to have
  flown over 8 million km in its 50-year life; it has a tube nose, like an
  albatross). The pictures use the sky, the sea and its little waves (`sea`,
  `swell`), seabirds in flight, seen from the front with their heads turned
  (`flyer`), and standing or perched (`percher`), a fluffy chick (`chick`),
  a splash (`splash`) and far-off birds (`farbird`). The board is four
  little windows, and the card's one lights up in gold and happens
  (`gliding`, `puffing`, `diving`, `skimming`). A question a day about
  seabirds, and twelve facts in the notebook, under Kinds of animal. From
  Wikipedia on the albatross, the frigatebird, the northern gannet, the Bass
  Rock and the Manx shearwater. Test: `tests29360/seabirds.js` (outside the
  repo).

* **A rainstick for your home (v1.444.1)** - after the weather wonders
  board, a rainstick for her cottage, in Things for 25 sparkles
  (`rainstick` in `src/data/homedecor.js`): a long tube of dried cactus,
  painted with four bands of colour and capped at both ends, standing
  upright on a little wooden post. When she comes close
  (`GG.HomeArt.RAINSTICK.reach`) it turns over every few seconds
  (`GG.HomeArt.rainstickTurns`), and as the pebbles inside fall to its
  other end a few little drops of rain drift down beside it for its sound
  of rain (`GG.HomeArt.rainstickDrops`); still for less motion. The post
  is painted once (`ITEM.rainstick`) and the stick and drops drawn live
  (`GG.HomeArt.rainstickLive`, `src/render/homeart.js`), in her cottage
  (`src/game/house.js`) and in Things. From Wikipedia on the rainstick: a
  long, hollow tube of bamboo or dried cactus with small pins or thorns
  arranged inside; when it is turned, the pebbles fall to the other end,
  bouncing off them to make a sound like falling rain; in South America,
  rainsticks are believed to have been invented by the Mapuche. What's new
  now keeps only the names of 1.442.0 and 1.442.1 (their words are in
  `HISTORY.md`). Test: `tests29340/rainstick.js` (outside the repo).

* **Petrichor, virga, sunshower or diamond dust? (v1.444)** - a weather
  wonders board, `src/game/weatherwonders.js` (`GG.WeatherWonders`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `weatherwonders`, ids `xz-`, the 371st spot, west of the house, in
  the savanna). Three cards for each of four small wonders of the weather:
  petrichor (the earthy smell often noticed when rain falls on dry soil or
  rock; named in 1964 by the Australian scientists Isabel Joy Bear and
  Richard Thomas, partly from the Greek for stone; raindrops hitting the
  ground trap tiny bubbles of air, which rise and burst and carry it into
  the air, and our noses can pick up even a tiny trace of geosmin, one of
  its smells), virga (rain or snow that dries up into the air before it
  reaches the ground, seen as streaks below a cloud; a Latin word for a rod,
  branch or twig; very common in deserts; in 2008 NASA's Phoenix lander saw
  snow virga falling from clouds on Mars, and on Venus rain dries up before
  it reaches the hot ground), sunshowers (rain falling while the sun shines,
  as the wind blows raindrops from a faraway cloud or the sun shines in
  under a passing shower's cloud; with the sun low enough they often bring a
  rainbow; the fox's wedding in Japan and a monkey's wedding in South
  Africa) and diamond dust (a cloud of tiny ice crystals right down at the
  ground, forming under a clear sky below freezing and glittering like tiny
  diamonds; seen most often in Antarctica and the Arctic, often with haloes
  and sun dogs; over 70 per cent of what fell at Plateau Station,
  Antarctica, in 1967). The pictures use clouds (`cloud`), raindrops and
  rain (`drop`, `rain`), dry cracked ground (`dryGround`), rising bubbles
  and a faint curl of smell (`smell`), fading streaks of virga (`streaks`),
  the sun (`sun`), a rainbow (`rainbow`) and glints of ice (`glint`). The
  board is four little windows, and the card's one lights up in gold and
  happens (`wafting`, `drying`, `shining`, `glittering`). A question a day
  about weather wonders, and twelve facts in the notebook, under Weather and
  ice. From Wikipedia on petrichor, virga, the sunshower and diamond dust.
  Test: `tests29320/weatherwonders.js` (outside the repo).

* **A counting rods tray for your home (v1.443.1)** - after the keeping
  count board, a counting rods tray for her cottage, in Things for 25
  sparkles (`countrods` in `src/data/homedecor.js`): a little wooden frame
  on two feet, its face a green cloth, on which small bamboo rods lie as rod
  numerals showing how many bugs she has caught
  (`GG.HomeArt.countRodsNumber`, up to 99,999). The ones digit has its rods
  standing up, the tens lying across, the hundreds standing up again and so
  on; a digit from 6 to 9 has one rod across the others for five, and a zero
  digit is a space (`GG.HomeArt.countRodsLayout`). When she comes close
  (`GG.HomeArt.COUNTRODS.reach`) the rods are laid down one by one from the
  left, then rest (`GG.HomeArt.countRodsShown`); still for less motion. The
  frame and cloth are painted once (`ITEM.countrods`) and the rods drawn
  live (`GG.HomeArt.countRodsLive`, `src/render/homeart.js`), in her cottage
  (`src/game/house.js`) and in Things. From Wikipedia on counting rods:
  vertical rod numbers are used for the units, hundreds and ten thousands,
  the perpendicular rod represents five, and a space was used for no units.
  What's new now keeps only the names of 1.441.0 and 1.441.1 (their words
  are in `HISTORY.md`). Test: `tests29300/countrods.js` (outside the repo).

* **Tally, quipu, counting rods or clay tokens? (v1.443)** - a keeping count
  board, `src/game/keepcount.js` (`GG.KeepCount`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `keepcount`, ids
  `xy-`, the 370th spot, north-west of the house, in the tundra). Three
  cards for each of four old ways people kept count: tally sticks (a long
  piece of wood or stone with notches cut into it, to help someone remember
  a number; one could be split in two, so that two people each kept a half
  with the same notches, and only the two real halves fitted together; in
  England, usually of hazelwood, they kept records of money from about 1100
  until 1826), quipus (knotted cords, the name from the word for knot in
  Quechua; groups of knots stand for digits in a base ten system, a
  figure-eight knot for 1 in the ones place, and a space with no knot for
  zero; some have thousands of cords), counting rods (small bars, usually 3
  to 14 centimetres long, used in China for over two thousand years to work
  out sums; red for positive numbers and black for negative, one laid
  crosswise for five; the Book of Han says they were of bamboo, kept in a
  six-sided bundle of 271) and clay tokens (small clay shapes of different
  sizes, sealed inside hollow clay balls called bullae, with marks pressed
  on the outside; the earliest known writing, for keeping records, grew out
  of them; some of the oldest were found in Syria and Iran). The pictures
  use notched sticks that split in two (`stick`), knots and cords (`knot`,
  `cord`, `topCord`), counting rods in bamboo, red or black (`rod`, laid out
  as 27 by `rods27`), clay tokens (`token`), a hollow clay ball (`bulla`)
  and a clay tablet (`tablet`). The board is four little windows, and the
  card's one lights up in gold and keeps its count (`notching`, `knotting`,
  `laying`, `sealing`). A question a day about keeping count, and twelve
  facts in the notebook, under Numbers and data. From Wikipedia on the tally
  stick, the quipu, counting rods and the history of ancient numeral
  systems. Test: `tests29280/keepcount.js` (outside the repo).

* **A crystal jar for your home (v1.442.1)** - after the surprising rocks
  board, a crystal jar for her cottage, in Things for 25 sparkles
  (`crystaljar` in `src/data/homedecor.js`, which grows, so the day she gets
  it is kept in `home.since`): a glass jar of water with a pencil laid
  across its top and a thread hanging from it into the water, with a little
  seed crystal on its end. The crystal, a cluster of pale blue
  diamond-shaped faces, grows a little bigger each day for seven days from
  the day she gets it (`GG.HomeArt.crystalJarDays`,
  `GG.HomeArt.crystalJarSize`), and when she comes close
  (`GG.HomeArt.CRYSTALJAR.reach`) its faces catch the light one after
  another (`GG.HomeArt.crystalJarGlint`); still for less motion. The jar,
  water, pencil and thread are painted once (`ITEM.crystaljar`) and the
  crystal drawn live (`GG.HomeArt.crystalJarLive`, `src/render/homeart.js`),
  in her cottage (`src/game/house.js`) and in Things, where it shows fully
  grown. From Wikipedia on the seed crystal: a small piece of crystal, from
  which a large crystal is grown by dipping it into a supersaturated
  solution. What's new now keeps only the names of 1.440.0 and 1.440.1
  (their words are in `HISTORY.md`). Test: `tests29260/crystaljar.js`
  (outside the repo).

* **Geode, concretion, fulgurite or desert rose? (v1.442)** - a surprising
  rocks board, `src/game/oddrocks.js` (`GG.OddRocks`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen `oddrocks`, ids
  `xx-`, the 369th spot, west of the house, in the taiga). Three cards for
  each of four rocks that form in surprising ways: geodes (hollow, roundish
  rocks lined with crystals, from the Ancient Greek for earth-like; they can
  form in gas bubbles in lava, with quartz, amethyst or calcite inside; one
  found in Spain, 8 metres long, was once the largest crystal cave known),
  concretions (hard lumps formed as mineral cement binds grains of mud or
  sand, from the Latin for to grow together; often round or egg-shaped and
  taken for dinosaur eggs; the Moeraki Boulders in New Zealand are up to 3
  metres across, with cracks filled with calcite), fulgurites (formed when
  lightning strikes the ground and melts sand into glass, from the Latin
  fulgur, lightning; often called fossilised lightning, with glassy tubes
  that branch like roots, mostly between white and black; one of the
  longest, in northern Florida, a little over 4.9 metres) and desert roses
  (clusters of flat gypsum or baryte crystals fanning open like petals, with
  sand grains inside; they form in dry, sandy places, such as a shallow
  salty basin drying up; also called sand roses, and chosen as Oklahoma's
  rock in 1968). The pictures use plain round rocks and geodes cut open
  (`plainRock`, `geodeFace`), layers of mud (`layers`), shaded concretions
  with calcite cracks (`ball`), lightning (`bolt`), branching glass tubes
  (`tube`) and crystal rosettes (`rose`). The board is four little windows,
  and the card's one lights up in gold and its rock forms (`opening`,
  `growing`, `striking`, `blooming`). A question a day about surprising
  rocks, and twelve facts in the notebook, under Rocks and the Earth. From
  Wikipedia on the geode, the concretion, the fulgurite and the desert rose.
  Test: `tests29240/oddrocks.js` (outside the repo).

* **A two-switch lamp for your home (v1.441.1)** - after the logic gates
  board, a two-switch lamp for her cottage, in Things for 25 sparkles
  (`twolamp` in `src/data/homedecor.js`): a little wooden board standing on
  its edge, with two slide switches side by side on its face and a round
  bulb in a socket on top, wired in a row like an AND gate. When she comes
  close (`GG.HomeArt.TWOLAMP.reach`) the switches flick on and off in turn,
  a second each, through each way they can be set
  (`GG.HomeArt.twoSwitchesAt`), and the bulb lights, with a soft glow, only
  when both are on (`GG.HomeArt.twoLampLit`); otherwise, and for less
  motion, both switches rest on and the bulb stays lit. The board, wires,
  switches and lit bulb are painted once (`ITEM.twolamp`) and the switches
  and bulb as they flick drawn live (`GG.HomeArt.twoLampLive`,
  `src/render/homeart.js`), in her cottage (`src/game/house.js`) and in
  Things. From Wikipedia on the AND gate: a high output, 1, results only if
  all the inputs to the AND gate are high. What's new now keeps only the
  names of 1.439.0 and 1.439.1 (their words are in `HISTORY.md`). Test:
  `tests29220/twolamp.js` (outside the repo).

* **AND, OR, NOT or XOR? (v1.441)** - a logic gates board,
  `src/game/logicgates.js` (`GG.LogicGates`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `logicgates`, ids
  `xw-`, the 368th spot, west of the house, in the badlands). Three cards
  for each of four kinds of logic gate, which take inputs that are on or
  off, 1 or 0, and give one output: the AND gate (on only when all its
  inputs are on; the first modern electronic one made by Walther Bothe in
  1924, who shared the 1954 Nobel Prize in physics; it works out the carry
  in a half adder), the OR gate (on if any input is on; sometimes called the
  inclusive OR gate, to tell it apart from XOR; the 4071 chip holds four of
  them, each with two inputs), the NOT gate (one input, and its output the
  opposite; more often called an inverter in electronics; the little circle
  on its symbol is a bubble) and the XOR gate (on only when its two inputs
  differ; short for exclusive or, one or the other but not both; it works
  out the sum digit in a half adder). The pictures use little slide switches
  (`toggle`), lamps that glow when on (`lamp`), whole circuits with gold
  live wires (`circuit`), a NOT gate's own symbol (`notSymbol`) and 1 + 1 =
  10 set out in columns (`binarySum`). The board is four little windows, and
  the card's one lights up in gold and its switches flick through each way
  they can be set while its lamp shows the gate's answer (`inputsAt`,
  `gateOut`). A question a day about logic gates, and twelve facts in the
  notebook, under Electricity. From Wikipedia on the logic gate, the AND, OR
  and XOR gates and the adder. Test: `tests29200/logicgates.js` (outside the
  repo).

* **A rain cloud planter for your home (v1.440.1)** - after the unusual
  clouds board, a rain cloud planter for her cottage, in Things for 25
  sparkles (`raincloud` in `src/data/homedecor.js`): a little clay pot with
  a leafy plant in it and, held above it on a thin curved stand, a small
  white cloud. When she comes close (`GG.HomeArt.RAINCLOUD.reach`) the cloud
  gives the plant a short shower of rain every few seconds, greying a little
  while it rains (`GG.HomeArt.showerAt`), and the drops sparkle on the
  leaves for a moment after (`GG.HomeArt.leafSparkle`); otherwise, and for
  less motion, it keeps its rain. The pot, plant, stand and cloud are
  painted once (`ITEM.raincloud`) and the rain and sparkle drawn live
  (`GG.HomeArt.rainCloudLive`, `src/render/homeart.js`), in her cottage
  (`src/game/house.js`) and in Things. From Wikipedia on rain: drops of
  water that have condensed from water vapour in the air and fall by
  gravity, cloud drops joining into bigger ones until they are heavy enough
  to fall. What's new now keeps only the names of 1.438.0 and 1.438.1 (their
  words are in `HISTORY.md`). Test: `tests29180/raincloud.js` (outside the
  repo).

* **Lenticular, cap cloud, hole punch or asperitas? (v1.440)** - an unusual
  clouds board, `src/game/oddclouds.js` (`GG.OddClouds`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen `oddclouds`,
  ids `xu-`, the 367th spot, west of the house, in the savanna). Three cards
  for each of four unusual kinds of cloud: lenticular clouds (the Latin for
  lentil-shaped, often like a lens or a saucer, and taken for flying
  saucers; made where moist air flowing over mountains makes waves in the
  air; they stay in one place, and glider pilots seek them out), cap clouds
  (pileus, the Latin for cap, also called a scarf cloud: a small, flat cloud
  on top of a growing cloud, lasting only a few minutes before the cloud
  below rises into it, and sometimes shining with rainbow colours from tiny
  drops), hole punch clouds (fallstreak holes: a big round or oval gap in a
  thin layer of cloud, where drops colder than freezing suddenly freeze or
  vanish, often started by a passing plane, with wispy streaks of ice below)
  and asperitas (like a rough sea seen from below, its name meaning
  roughness; put forward in 2009 by Gavin Pretor-Pinney of the Cloud
  Appreciation Society and added to the International Cloud Atlas in 2017,
  the first since 1951). The pictures use stacked lenses of cloud (`lens`),
  mountains with the air flowing over them (`mountain`, `windLine`), heaped
  clouds with caps (`cumulus`, `capCloud`), a thin dappled sheet with its
  hole (`sheet`), a little plane (`plane`) and a rough underside
  (`roughBase`). The board is four little windows, and the card's one lights
  up in gold and its cloud forms (`lensing`, `capping`, `punching`,
  `rolling`). A question a day about unusual clouds, and twelve facts in the
  notebook, under Weather and ice. From Wikipedia on the lenticular cloud,
  the pileus, the fallstreak hole and asperitas. Test:
  `tests29160/oddclouds.js` (outside the repo).

* **A northern lights lamp for your home (v1.439.1)** - after the frozen
  ground board, a northern lights lamp for her cottage, in Things for 25
  sparkles (`northlamp` in `src/data/homedecor.js`): a frosted dome with a
  few faint stars on a little dark base, and above it three soft curtains of
  light, two green and one purple, each brightest along its rippling lower
  edge and fading upwards, rippling slowly (`GG.HomeArt.auroraWave`). They
  glow brighter at night (`GG.Time.isDark`) and brighter still when she
  comes close (`GG.HomeArt.NORTHLAMP.reach`), and the dome glows softly from
  inside; for less motion they keep still. The dome and base are painted
  once (`ITEM.northlamp`) and the curtains of light drawn live
  (`GG.HomeArt.northLampLive`, `src/render/homeart.js`), in her cottage
  (`src/game/house.js`) and in Things. From Wikipedia on the aurora: called
  the northern lights in the Arctic, caused by charged particles from the
  Sun colliding with atoms in the air, green its most common colour, and
  nitrogen able to make blue or purple. What's new now keeps only the names
  of 1.437.0 and 1.437.1 (their words are in `HISTORY.md`). Test:
  `tests29140/northlamp.js` (outside the repo).

* **Pingo, palsa, ice wedge or stone circle? (v1.439)** - a frozen ground
  board, `src/game/frozenland.js` (`GG.FrozenLand`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen `frozenland`, ids
  `xc-`, the 366th spot, west of the house, in the badlands). Three cards
  for each of four shapes that frost makes where the ground stays frozen:
  pingos (hills of earth with a core of ice, 3 to 70 metres high; the word
  is Inuvialuktun for a cone-shaped hill, first borrowed in 1938; Ibyuk, the
  tallest in Canada, at least 1,000 years old and still growing about 2 cm a
  year; 1,350 in the Tuktoyaktuk area), palsas (mounds of peat in a bog with
  a core that stays frozen, up to 12 metres high; a Finnish word, from
  Northern Sami; they start where thin snow lets the frost go deeper, and an
  ice lens grows inside), ice wedges (cracks in the coldest weather, a few
  centimetres wide, filled each spring by meltwater that freezes; some grow
  as big as a swimming pool; together they make polygons) and stone circles
  (fine soil in the middle and a ring of bigger stones round it, pushed up
  and sorted by freezing and thawing, from a few centimetres to several
  metres across; patterned ground is found in the Arctic and Antarctica and
  seen on Mars). The pictures use pingos whole and cut in half (`pingo`,
  `pingoCut`), mounds of peat in a bog (`palsa`, `bog`), wedges and cracks
  in frozen ground (`wedge`, `crack`, `frozenGround`), ground split into
  polygons (`polyNet`) and stone circles from above (`stoneNet`). The board
  is four little windows, and the card's one lights up in gold and its shape
  forms (`rising`, `mounding`, `cracking`, `sorting`). A question a day
  about frozen ground, and twelve facts in the notebook, under Landscapes.
  From Wikipedia on the pingo, the Pingo Canadian Landmark, the palsa, the
  ice wedge and patterned ground. Test: `tests29120/frozenland.js` (outside
  the repo).

* **A little rock garden for your home (v1.438.1)** - after the rock marks
  board, a little rock garden for her cottage, in Things for 25 sparkles
  (`rockgarden` in `src/data/homedecor.js`): a low wooden tray of pale sand
  with three rocks, a tuft of moss and a tiny rake, the sand raked into
  ripples that run across the tray and bend round each rock, with rings
  round the rocks. When she comes close (`GG.HomeArt.ROCKGARDEN.reach`) the
  rake glides across the sand, smoothing it ahead and leaving the ripples
  fresh behind it, rests, then starts again (`GG.HomeArt.rakeAt`);
  otherwise, and for less motion, it rests along the edge. The tray, sand,
  ripples and rocks are painted once (`ITEM.rockgarden`) and the rake, with
  the smooth sand ahead of it, drawn live (`GG.HomeArt.rockGardenLive`,
  `src/render/homeart.js`), in her cottage (`src/game/house.js`) and in
  Things. From Wikipedia on the Japanese dry garden: rocks, moss and gravel
  or sand raked to look like ripples in water, the rocks standing for
  mountains or islands. What's new now keeps only the names of 1.436.0 and
  1.436.1 (their words are in `HISTORY.md`). Test:
  `tests29100/rockgarden.js` (outside the repo).

* **Ripples, mud cracks, cross-bedding or raindrops? (v1.438)** - a rock
  marks board, `src/game/sedmarks.js` (`GG.SedMarks`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen `sedmarks`, ids
  `xt-`, the 365th spot, west of the house, in the savanna). Three cards for
  each of four shapes that can be left in rock as mud and sand are laid
  down: ripple marks (usually made by flowing water, and by the wind in
  deserts; even ones with pointed tops made by waves going back and forth on
  a beach; leaning ones made by a river, which show which way it flowed),
  mud cracks (wet mud drying out, shrinking and splitting; they show the mud
  was soaked, then open to the air; their edges curl upwards, so they show
  which way up the rock was), cross-bedding (layers laid at a slant, up to
  35 degrees from flat; made on the steep side of sand dunes; tangled where
  the wind kept changing) and raindrop prints (dents made by rain on soft,
  bare mud or sand; kept well in fresh volcanic ash; ones 2,700 million
  years old, from South Africa, used in 2012 to work out how dense the air
  was then). The pictures use ripples from above and from the side
  (`rippleField`, `rippleSide`), plates of cracked mud (`crackField`), slabs
  of sandstone with slanting layers (`crossBeds`) and little dents (`dent`).
  The board is four little windows, and the card's one lights up in gold and
  its shape forms (`flowing`, `drying`, `sliding`, `raining`). A question a
  day about marks in rock, and twelve facts in the notebook, under Rocks and
  the Earth. From Wikipedia on sedimentary structures, the paleoatmosphere
  and rain. Test: `tests29080/sedmarks.js` (outside the repo).

* **A fibre optic lamp for your home (v1.437.1)** - after the nerve cells
  board, a fibre optic lamp for her cottage, in Things for 20 sparkles
  (`fibrelamp` in `src/data/homedecor.js`): a fan of 15 thin strands rising
  from a little dark base, branching out a bit like a nerve cell's dendrites
  (`GG.HomeArt.fibreTip`), with a dot of coloured light at each tip. The
  colours drift slowly round the rainbow (`GG.HomeArt.fibreHue`), and shine
  brighter when she comes close (`GG.HomeArt.FIBRELAMP.reach`); it glows at
  night, and for less motion its colours keep still. The base and strands
  are painted once (`ITEM.fibrelamp`) and the lights drawn live
  (`GG.HomeArt.fibreLampLive`, `src/render/homeart.js`), in her cottage
  (`src/game/house.js`) and in Things. From Wikipedia on the optical fibre:
  a flexible glass or plastic fibre that carries light from one end to the
  other, kept inside it by total internal reflection, used for decoration in
  signs, art and toys, its strands about the size of a human hair. What's
  new now keeps only the names of 1.435.0 and 1.435.1 (their words are in
  `HISTORY.md`). Test: `tests29060/fibrelamp.js` (outside the repo).

* **Dendrite, axon, myelin or synapse? (v1.437)** - a nerve cells board,
  `src/game/neurons.js` (`GG.Neurons`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `neurons`, ids `xs-`, the
  364th spot, north-west of the house, in the taiga). Three cards for each
  of four parts of a nerve cell: the dendrites (named from the Greek for a
  tree; on one big brain cell they take in signals from about 30,000 others;
  first named by Wilhelm His in 1889), the axon (named from the Greek for an
  axis, usually one to a cell; the longest over a metre long, from the
  bottom of the spine to the toes; the squid's giant axon, up to 1 mm
  across, used by Hodgkin and Huxley in 1939), myelin (it looks white, and
  gives white matter its name; signals jump from gap to gap along it, the
  fastest at about 120 m a second; Schwann cells wrap it round an axon in
  many layers) and the synapse (a gap only about 20 nm wide, first seen with
  electron microscopes in the 1950s; chemical messengers, neurotransmitters,
  cross it; named from a Greek word meaning to fasten together, first used
  in 1897). The reflexes board has sensory and motor nerve cells and the
  brain parts board has the grey matter, so those are left out. The cells
  are drawn with branching dendrites (`dendrites`, along which signals come
  in: `alongDend`), a cell body (`soma`), an axon with its wrapping (`axon`,
  `myelin`) and its knobbed end (`terminal`), and the two sides of a synapse
  (`knob`, `receiver`). The board is four little windows, and the card's one
  lights up in gold and its part does something (`incoming`, `travelling`,
  `jumping`, `crossing`). A question a day about nerve cells, and twelve
  facts in the notebook, under Your body. From Wikipedia on the neuron, the
  dendrite, the axon, myelin and the synapse. Test: `tests29040/neurons.js`
  (outside the repo).

* **A budgerigar for your home (v1.436.1)** - after the parrots board, a
  budgie play stand for her cottage, in Things for 25 sparkles
  (`budgiestand` in `src/data/homedecor.js`): a wooden stand with a perch
  across the top, a little ladder and a brass bell, and a tame green
  budgerigar that lives on it, drawn with the garden's own parrot drawing
  (`GG.AnimalArt`, in the budgie's colours). Every few seconds it hops along
  its perch, and now and then it hops to the end and rings its bell
  (`GG.HomeArt.budgieAt`); when she comes close
  (`GG.HomeArt.BUDGIESTAND.reach`) it turns to look at her, and at night,
  and for less motion, it sits still in the middle. The stand is painted
  once (`ITEM.budgiestand`) and the budgerigar and bell drawn live
  (`GG.HomeArt.budgieStandLive`, `src/render/homeart.js`), in her cottage
  (`src/game/house.js`) and, sitting still, in Things. From Wikipedia on the
  budgerigar: tame ones can learn to speak and whistle, and like toys to
  play with. What's new now keeps only the names of 1.434.0 and 1.434.1
  (their words are in `HISTORY.md`). Test: `tests29020/budgiestand.js`
  (outside the repo).

* **Macaw, cockatoo, kea or budgerigar? (v1.436)** - a parrots board,
  `src/game/parrots.js` (`GG.Parrots`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `parrots`, ids `xq-`, the
  363rd spot, west of the house, in the badlands). Three cards for each of
  four kinds of parrot: the macaw (a face pattern as unique as a
  fingerprint; 19 kinds, the hyacinth, great green and green-winged the
  biggest; a big beak and a long tail), the cockatoo (a crest raised when it
  lands or is excited; Snowball, who moved in time to music in 2008; the
  palm cockatoo, which drums on a branch with a stick), the kea (the clown
  of the mountains, a group of which is a circus; it solves puzzles and uses
  tools; Bird of the Year in 2017) and the budgerigar (a blue cere on males
  and brown on females; Puck, who knew 1,728 words; green and yellow in the
  wild, many colours as pets). The bird feet board has the parrot's toes,
  and the garden's own budgie, cockatiel, macaw and grey parrot have facts
  of their own, so those are left out. The parrots are drawn with the
  garden's own parrot drawing (`GG.AnimalArt`, in each one's colours in
  `ART`), with a cockatoo's crest that rises (`crest`) and a wing that lifts
  (`wing`). The board is four little windows, and the card's one lights up
  in gold and its parrot does something (`flying`, `cresting`, `hopping`,
  `ringing`). A question a day about parrots, and twelve facts in the
  notebook, under Kinds of animal. From Wikipedia on the macaw, the
  cockatoo, the kea and the budgerigar. Test: `tests29000/parrots.js`
  (outside the repo).

* **A plasma ball for your home (v1.435.1)** - after the static machines
  board, a plasma ball for her cottage, in Things for 20 sparkles
  (`plasmaball` in `src/data/homedecor.js`, with `glow`, so it glows at
  night): a dark glass ball on a black stand, with a little ball in its
  middle and seven tendrils of coloured light that wander slowly about
  inside it (`GG.HomeArt.plasmaAngles`). When she comes close
  (`GG.HomeArt.PLASMABALL.reach`), the tendril nearest her side reaches out
  towards her, brighter and thinner, as one does to a fingertip on the
  glass; still for less motion. The stand and the dark glass are painted
  once (`ITEM.plasmaball`) and the light drawn live
  (`GG.HomeArt.plasmaBallLive`, `src/render/homeart.js`), in her cottage
  (`src/game/house.js`) and in Things. From Wikipedia on the plasma globe:
  invented by Nikola Tesla, filled with noble gases such as neon round a
  high-voltage electrode, and a fingertip on the glass makes one filament
  brighter and thinner. What's new now keeps only the names of 1.433.0 and
  1.433.1 (their words are in `HISTORY.md`). Test:
  `tests28980/plasmaball.js` (outside the repo).

* **Which static electricity machine? (v1.435)** - a static machines board,
  `src/game/staticmach.js` (`GG.StaticMach`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `staticmach`, ids
  `xp-`, the 362nd spot, north-west of the house, in the taiga). Three cards
  for each of four machines that make static electricity: the Van de Graaff
  generator (invented in 1929 to power particle accelerators; museums use
  small ones to make hair stand up; a moving belt carries charge up to a
  hollow metal ball), the Wimshurst machine (two discs that turn opposite
  ways; James Wimshurst, 1880 to 1883; sparks between two metal balls, up to
  a third of a disc's width), the electrophorus (its Greek name means
  electricity bearer; a resin plate rubbed with fur, a metal plate put on,
  touched and lifted; charged again and again with no more rubbing) and the
  Kelvin water dropper (Lord Kelvin, 1867, his water-dropping condenser;
  each ring joined to the other side's can; simple enough for students to
  build). The balloon board has static from rubbing and the parts of a
  circuit board the Leyden jar, so those are left out. Each machine is drawn
  by its own helper (`vdg`, `wimshurst`, `resinPlate`, `metalPlate`, `fur`,
  `dropper`), with a pale zigzag `spark` that is never orange. The board is
  four little windows, and the card's one lights up in gold and does its
  work (`belting`, `charging`, `spinning`, `lifting`, `dripping`), with its
  spark at the end of the go (`sparking`). A question a day about the
  machines, and twelve facts in the notebook, under Electricity. From
  Wikipedia on the Van de Graaff generator, the Wimshurst machine, the
  electrophorus and the Kelvin water dropper. Test:
  `tests28960/staticmach.js` (outside the repo).

* **Five Platonic solids for your home (v1.434.1)** - after the Platonic
  solids board, a little wooden shelf for her wall, in Things for 25
  sparkles (`solidshelf` in `src/data/homedecor.js`), with all five Platonic
  solids on it: the tetrahedron, the cube, the octahedron, the dodecahedron
  and the icosahedron (`GG.HomeArt.SOLIDSHELF.S`, each worked out corner by
  corner, the tetrahedron stood on a face). Each turns slowly round its
  upright in the light, at its own pace (`GG.HomeArt.solidShelfAngles`),
  with the faces turned away hidden and the others shaded
  (`GG.HomeArt.solidShelfDraw`); still for less motion. The shelf is painted
  once (`ITEM.solidshelf`) and the solids drawn live
  (`GG.HomeArt.solidShelfLive`, `src/render/homeart.js`), in her cottage
  (`src/game/house.js`) and, still, in Things. From Wikipedia on the
  Platonic solids: there are only five, with 4, 6, 8, 12 and 20 faces.
  What's new now keeps only the names of 1.432.0 and 1.432.1 (their words
  are in `HISTORY.md`). Test: `tests28940/solidshelf.js` (outside the repo).

* **Which Platonic solid? (v1.434)** - a Platonic solids board,
  `src/game/platonic.js` (`GG.Platonic`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `platonic`, ids `xo-`, the
  361st spot, north-west of the house, in the tundra). Three cards for each
  of four of the five Platonic solids: the tetrahedron (four triangles, the
  fewest faces; its own partner; a pyramid on a triangle), the octahedron
  (eight triangles, four at each corner; Plato's air; the cube's partner),
  the dodecahedron (twelve pentagons; 20 corners, the most; Plato's shape
  for arranging the constellations) and the icosahedron (twenty triangles,
  the most faces; Plato's water; the grid some computer models of the air
  put round the Earth). The cube is on the solid shapes board, faces, edges
  and corners on the parts of a shape board and tilings on the moving shapes
  board, so those are left out. The solids are worked out once, corner by
  corner (`SOLID`: the tetrahedron, octahedron and icosahedron from their
  corners, the dodecahedron as the icosahedron's partner), and drawn turned
  and tipped in the light, with the faces turned away hidden (`solid`,
  `wire`, `cubeWire`, `globe`). The board is four little windows, and the
  card's one lights up in gold and its solid turns half a turn round
  (`turning`, `tipping`). A question a day about the Platonic solids, and
  twelve facts in the notebook, under Shapes and measures. From Wikipedia on
  the Platonic solids. Test: `tests28920/platonic.js` (outside the repo).

* **A sticky note board for your home (v1.433.1)** - after the invented
  materials board, a little cork board for her wall, in Things for 20
  sparkles (`noteboard` in `src/data/homedecor.js`). For each thing to do in
  the garden that she has finished that day, as Things to do today records
  it (`Save.data.todo.done`, counted by `GG.HomeArt.noteBoardDone`), a
  yellow sticky note slides down and sticks on, one at a time, up to twelve
  (`GG.HomeArt.noteBoardStep`); each morning the board is clear again. For
  less motion the notes appear at once. The board is painted once
  (`ITEM.noteboard`) and the notes drawn live (`GG.HomeArt.noteBoardLive`,
  `src/render/homeart.js`), in her cottage (`src/game/house.js`) and, with a
  few notes, in Things. From Wikipedia on the Post-it note: a glue that
  sticks only lightly and can be used again, from 1968, and its yellow
  chosen by chance, from the scrap paper in the lab next door. What's new
  now keeps only the names of 1.431.0 and 1.431.1 (their words are in
  `HISTORY.md`). Test: `tests28900/noteboard.js` (outside the repo).

* **Bubble wrap, Post-it, Bakelite or Silly Putty? (v1.433)** - an invented
  materials board, `src/game/invented.js` (`GG.Invented`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen `invented`,
  ids `xn-`, the 360th spot, west of the house, in the savanna). Three cards
  for each of four: bubble wrap (first meant as a three-dimensional plastic
  wallpaper by Alfred Fielding and Marc Chavannes; IBM's 1401 computers
  wrapped in it in 1960; its own day, the last Monday of January), the
  Post-it note (Spencer Silver's light, reusable glue of 1968; Art Fry's
  hymn book bookmark; yellow by chance, from the scrap paper next door),
  Bakelite (Leo Baekeland's, of 1907, named after himself; the first plastic
  made from synthetic materials; the material of a thousand uses) and Silly
  Putty (it bounces, but breaks when hit or pulled sharply; it slowly
  spreads into a puddle; round the Moon with Apollo 8 in 1968). The fibres
  board has nylon and three boards name Velcro, so those are left out. The
  pictures share the four (`wrapSheet`, `bubble`, `note`, `radio`, `putty`)
  with a page, a hymn book, a telephone, a bangle, a flask, an early
  computer, a mould, the Moon and a little command module. The board is four
  little windows, and the card's one lights up in gold and comes to life: a
  fingertip pops a row of bubble wrap (`popping`), a yellow note comes down
  and sticks, peels off and sticks again lower down (`sticking`), a mould
  shuts and opens and a Bakelite radio case rises out with a gleam
  (`moulding`), and a ball of Silly Putty bounces, then slowly spreads out
  flat (`bouncing`). A question a day about invented materials, and twelve
  facts in the notebook, under Materials. From Wikipedia on bubble wrap, the
  Post-it note, Bakelite and Silly Putty. Test: `tests28880/invented.js`
  (outside the repo).

* **A Mimosa for your home (v1.432.1)** - after the plants that move board,
  a potted Mimosa, the sensitive plant, in Things for 20 sparkles
  (`mimosapot` in `src/data/homedecor.js`): a clay pot with feathery leaves
  on thin stems and two pale pink pompom flowers. When she walks up close
  (within `GG.HomeArt.MIMOSAPOT.reach`), its leaves fold shut and droop, and
  a few seconds after she moves away they slowly open again; in the dark
  they stay folded (`GG.HomeArt.mimosaStep`, its state kept for each place
  in the room by `GG.HomeArt.mimosaState`). For less motion the leaves
  change at once. The pot is painted once (`ITEM.mimosapot`) and the plant
  drawn live (`GG.HomeArt.mimosaPotLive`, `src/render/homeart.js`), in her
  cottage (`src/game/house.js`) and, open, in Things. From Wikipedia on
  Mimosa pudica: its leaves fold inward and droop when touched or shaken and
  open again a few minutes later, and close in the dark. What's new now
  keeps only the names of 1.430.0 and 1.430.1 (their words are in
  `HISTORY.md`). Test: `tests28860/mimosapot.js` (outside the repo).

* **Mimosa, prayer, telegraph or resurrection plant? (v1.432)** - a plants
  that move board, `src/game/plantmoves.js` (`GG.PlantMoves`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `plantmoves`, ids `xl-`, the 359th spot, west of the house, in the
  badlands). Three cards for each of four: Mimosa, the sensitive plant (its
  leaves fold and droop when touched, and open again a few minutes later;
  pudica, meaning bashful or shrinking, and the shy plant; round pale pink
  or purple flower heads), the prayer plant (its leaves stand upright at
  night, as if in prayer; leuconeura, meaning white-veined; it carpets the
  forest floor in Brazil), the telegraph plant (side leaflets that move fast
  enough to see; round in about three to five minutes; in Darwin's 1880 The
  Power of Movement in Plants) and the resurrection plant (a tight ball when
  dry, opening when wet; several years without water, losing up to 95% of
  it; spores, not seeds). Young sunflowers following the sun are already in
  the meadow's notes, and Darwin's book about roots is on the bean board, so
  those are left out. The pictures share the four plants (`mimosaLeaf`,
  `prayerLeaf`, `telegraphLeaf`, `resurrection`), a pot, a pink pompom and a
  fingertip. The board is four little windows, and the card's one lights up
  in gold and comes to life: a fingertip touches a Mimosa leaf and it folds,
  then slowly opens (`folding`), night falls and the prayer plant's leaves
  rise (`rising`), the telegraph plant's side leaflets go round (`dancing`),
  and rain falls on a dry resurrection plant until it opens out green
  (`opening`). A question a day about plants that move, and twelve facts in
  the notebook, under Plants and fungi. From Wikipedia on Mimosa pudica,
  Maranta leuconeura, Codariocalyx motorius and Selaginella lepidophylla.
  Test: `tests28840/plantmoves.js` (outside the repo).

* **A model Moon landing for your home (v1.431.1)** - after the famous
  astronauts board, a model of the Moon landing on a little wooden plinth,
  in Things for 25 sparkles (`moonlander` in `src/data/homedecor.js`): a
  patch of grey Moon ground, the lunar module Eagle on its four legs with a
  ladder down its front leg, and a tiny astronaut. Every 24 seconds
  (`GG.HomeArt.moonLanderAt(t)`) the astronaut climbs down the ladder, walks
  out across the dust leaving three footprints, stands a while, walks back
  and climbs up inside again, and the footprints fade; still for less
  motion, standing out on the Moon. The plinth, the ground and the Eagle are
  painted once (`ITEM.moonlander`) and the astronaut and footprints drawn
  live (`GG.HomeArt.moonLanderLive`, `src/render/homeart.js`), in her
  cottage (`src/game/house.js`) and in Things. From Wikipedia on Neil
  Armstrong: the first person to walk on the Moon, on 20 July 1969, with
  Buzz Aldrin, two and a half hours outside the Lunar Module Eagle. What's
  new now keeps only the names of 1.429.0 and 1.429.1 (their words are in
  `HISTORY.md`). Test: `tests28820/moonlander.js` (outside the repo).

* **Gagarin, Tereshkova, Armstrong or Ride? (v1.431)** - a famous astronauts
  board, four people who flew into space, `src/game/astronauts.js`
  (`GG.Astronauts`, on `GG.pickTable` with its usual answers and buttons,
  save key, card and screen `astronauts`, ids `xi-`, the 358th spot, west of
  the house, in the badlands). Three cards for each of four: Yuri Gagarin
  (in 1961 the first person in space, once round the Earth; "Poyekhali!",
  Let's go!; down by parachute, apart from his capsule), Valentina
  Tereshkova (48 times round the Earth in June 1963; still the only woman to
  fly into space solo; a textile factory worker and a skydiver first), Neil
  Armstrong (one small step onto the Moon in 1969; two and a half hours
  outside the Eagle with Buzz Aldrin; a World Scout Badge to the Moon and
  back) and Sally Ride (in 1983 the youngest American astronaut to fly in
  space, at 32; the shuttle's robot arm moved into a 7, as on the mission's
  badge; six books on space for children). The famous spacecraft board has
  Sputnik, Voyager, Hubble and the Space Station, and the Moon board names
  Apollo 11's landing place, so those are left out. There are no rockets
  with flames in the pictures. The pictures share the Earth, Vostok, the
  astronaut, the parachute, the lunar module, the shuttle and its robot arm
  (`earth`, `vostok`, `astronaut`, `parachute`, `lander`, `shuttle`,
  `robotArm`). The board is four little windows, and the card's one lights
  up in gold and comes to life: Vostok 1 goes once round the Earth
  (`orbiting`), a skydiver drops from a little plane and floats down under
  her parachute (`floating`), an astronaut climbs down the Eagle's ladder
  and steps out onto the Moon (`stepping`), and the robot arm lifts a
  satellite out of the shuttle's bay and lets it go (`reaching`). A question
  a day about famous astronauts, and twelve facts in the notebook, under
  Space. From Wikipedia on Yuri Gagarin and Vostok 1, Valentina Tereshkova,
  Neil Armstrong and Sally Ride. Test: `tests28800/astronauts.js` (outside
  the repo).

* **A ship's bell for your home (v1.430.1)** - after the famous ships board,
  a brass ship's bell for her wall, in Things for 25 sparkles (`shipbell` in
  `src/data/homedecor.js`), hung on a little wooden board, with a short bell
  rope. It keeps ship's time by the garden clock
  (`GG.HomeArt.shipBellAt(minutes)`): at every half hour it swings and
  strikes a stroke for each half hour of the four-hour watch, from one bell
  up to eight bells and round again, in pairs, with a little ring in the air
  at each stroke; still for less motion. The board is painted once
  (`ITEM.shipbell`) and the bell drawn live (`GG.HomeArt.shipBellLive`,
  `src/render/homeart.js`), on her cottage wall (`src/game/house.js`) and in
  Things. From Wikipedia on watchkeeping: bells were struck every half hour,
  in a pattern of pairs for easier counting, with any odd bell at the end,
  and a four-hour watch has eight bells, one for each half hour. What's new
  now keeps only the names of 1.428.0 and 1.428.1 (their words are in
  `HISTORY.md`). Test: `tests28780/shipbell.js` (outside the repo).

* **Cutty Sark, Fram, Kon-Tiki or SS Great Britain? (v1.430)** - a famous
  ships board, four famous ships, `src/game/famships.js` (`GG.FamShips`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `famships`, ids `xh-`), at the 357th table slot, on the rules of
  all 14, west of the house at -4200,-440 in the badlands, about 4,220 px
  away. Three cards for each of four: the Cutty Sark (back to Britain from
  Australia in 73 days; in a dry dock at Greenwich, raised so visitors walk
  under its hull; its name, from a poem by Robert Burns, a shirt far too
  short), Fram (its name, meaning Forward; built wide and shallow so the ice
  would push it up; Amundsen's expedition of 1910 to 1912, the first to
  reach the South Pole), the Kon-Tiki (nine balsa logs tied with hemp; about
  6,980 km across the Pacific from Peru in 101 days, in 1947; the film that
  won an Academy Award in 1951) and the SS Great Britain (the first ship
  with both an iron hull and a screw propeller; a steamship with six masts
  too; the first iron steamship across the Atlantic, in 14 days in 1845).
  The boats board already has the dhow, the junk, the outrigger and the
  coracle, and the naturalists board names the Beagle, so those are left
  out. The pictures share the four ships (`clipper`, `fram`, `raft`,
  `greatBritain`), square sails, ice floes, a screw propeller and little
  people (`squareSail`, `floe`, `propeller`, `person`). The board is four
  little windows, and the card's one lights up in gold and comes to life:
  the Cutty Sark sails across as its sails fill (`sailing`), the ice closes
  in round Fram and lifts it (`lifting`), the Kon-Tiki drifts across
  (`drifting`), and the SS Great Britain's screw propeller turns under the
  water, with bubbles (`turning`). A question a day about famous ships, and
  twelve facts in the notebook, under Rivers and oceans. From Wikipedia on
  the Cutty Sark, Fram, the Kon-Tiki expedition and the SS Great Britain.
  Test: `tests28760/famships.js` (outside the repo).

* **A model Wright Flyer for your home (v1.429.1)** - after the famous
  aircraft board, a model of the Wright Flyer on a little wooden stand, in
  Things for 25 sparkles (`modelflyer` in `src/data/homedecor.js`): its two
  cotton wings on a wooden frame, the pilot lying on the lower wing beside
  the engine and the elevator out in front. Every 16 seconds its two
  propellers spin up for a few seconds and slow down again, the left one one
  way and the right one the other way (`GG.HomeArt.modelFlyerSpin`), still
  for less motion; the stand is painted once (`ITEM.modelflyer`) and the
  model drawn live (`GG.HomeArt.modelFlyerLive`, `src/render/homeart.js`),
  in her cottage (`src/game/house.js`) and in Things. From Wikipedia on the
  Wright Flyer: a sprocket chain drive, borrowing from bicycle technology,
  powered the twin propellers, and one chain was crossed over so that they
  turned in opposite directions. What's new now keeps only the names of
  1.427.0 and 1.427.1 (their words are in `HISTORY.md`). Test:
  `tests28740/modelflyer.js` (outside the repo).

* **Wright Flyer, Concorde, A380 or Solar Impulse? (v1.429)** - a famous
  aircraft board, four famous aeroplanes, `src/game/aircraft.js`
  (`GG.Aircraft`, on `GG.pickTable` with its usual answers and buttons, save
  key, card and screen `aircraft`, ids `xg-`), at the 356th table slot, on
  the rules of all 14, west of the house at -4120,-840 in the badlands,
  about 4,200 px away. Three cards for each of four: the Wright Flyer (its
  first flight, 12 seconds and 37 metres on 17 December 1903; its pilot
  lying on the lower wing, steering with a hip cradle; bits of it taken to
  the Moon on Apollo 11, and a scrap of its wing to Mars on Ingenuity),
  Concorde (across the Atlantic in just under three and a half hours; its
  nose lowered for take-off and landing; the whole plane growing up to 30 cm
  longer as its skin warmed in fast flight), the Airbus A380 (the biggest
  passenger airliner, allowed up to 853 people; parts flown to the factory
  in the Beluga cargo plane; showers on board) and Solar Impulse 2 (right
  round the world on the Sun's power alone; one seat, its two pilots taking
  turns; almost five days and nights from Japan to Hawaii). The units of
  speed board already says what supersonic means, so that is left out. The
  pictures share the four aircraft (`flyer`, `concordeSide`, `concordeTop`,
  `a380`, `solar`), the Beluga and the Ingenuity helicopter (`beluga`,
  `ingenuity`), sand, sea, a runway and a night sky. The board is four
  little windows, and the card's one lights up in gold and comes to life:
  the Wright Flyer runs along its track and lifts up off the sand
  (`liftoff`), Concorde lowers its nose to land and lifts it again
  (`drooping`), the A380's windows light up, the lower deck first
  (`filling`), and Solar Impulse flies on as the day turns to night and its
  wingtip lights shine (`nightfall`). A question a day about famous
  aircraft, and twelve facts in the notebook, under Forces and magnets. From
  Wikipedia on the Wright Flyer, Concorde, the Airbus A380 and Solar
  Impulse. Test: `tests28720/aircraft.js` (outside the repo).

* **Geese over the garden (v1.428.1)** - after the water birds board, a V of
  seven Canada geese flying over the garden twice a day, by day and in dry
  weather (`GG.SkyGeese.at()`: from eight in the morning and from one in the
  afternoon, for half an hour of the garden's clock, about 15 seconds), one
  way in the morning and back the other way after noon
  (`GG.SkyGeese.dir()`), the first at the point of the V and the rest behind
  it in two lines (`GG.SkyGeese.spot(p, vw, vh, i, dir)`), their wings
  beating, still for less motion. They are drawn over everything after the
  balloon, before the light of the hour (`GG.FX.drawSkyGeese`,
  `src/render/fx.js`), at times of day that keep clear of the balloon's. The
  first time she watches them go over, a note says why they fly that way
  (`seenSkyGeese` in the save). From Wikipedia on the V formation (thought
  by some to save energy, as each bird behind can take the lift from the air
  rising off the wingtip of the one in front, and it may help them see each
  other) and the Canada goose. What's new now keeps only the names of
  1.426.0 and 1.426.1 (their words are in `HISTORY.md`). Test:
  `tests28700/skygeese.js` (outside the repo).

* **Swan, goose, mallard or eider? (v1.428)** - a water birds board, four
  birds of the duck family, `src/game/waterfowl.js` (`GG.Waterfowl`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `waterfowl`, ids `xf-`), at the 355th table slot, on the rules of
  all 14, west of the house at -4160,440 in the badlands, about 4,180 px
  away. Three cards for each of four: the mute swan (named for being quiet,
  though it hisses; swan upping on the Thames in the third week of July,
  when its young are weighed and measured; tired cygnets riding on a
  parent's back), the Canada goose (flying in a V, about 1 km up; the male's
  honk and the female's hrink; brought to Britain in the late 17th century
  for King James II's water birds in St James's Park), the mallard (the deep
  quack is the female's; the drake's thin white collar; ducklings kept close
  to their mother by imprinting) and the common eider (the down that lines
  its nest, and the eiderdown quilt; St Cuthbert's duck, with a famous
  colony on the Farne Islands; mothers sharing their ducklings in creches).
  The mallard's blue wing patch is already in the feathers' notes, and that
  most farm ducks come from mallards in the mallard's own notes, so both are
  left out. The pictures share one bird of the duck family floating on the
  water, drawn nine ways (`bird`: a swan, a cygnet, a goose, a mallard drake
  and duck, a duckling and an eider drake and duck), a goose in flight, a
  skiff of swan uppers, reeds and water (`flyingGoose`, `skiff`, `reeds`,
  `water`). The board is four little windows, and the card's one lights up
  in gold and comes to life: a tired cygnet climbs onto its parent's back
  (`GG.Waterfowl.boarding(f)`), Canada geese fly over in a V (`flying`), a
  line of ducklings follows their mother across the pond (`following`), and
  eider ducklings bob along together with their mothers (`bobbing`). Eight
  questions, one a day, and twelve facts in the notebook under Kinds of
  animal. Facts from Wikipedia on the mute swan, swan upping, the Canada
  goose, the mallard, the common eider and the eiderdown. Test:
  `tests28680/waterfowl.js` (outside the repo).

* **Your name in lights (v1.427.1)** - after the bits and bytes board, a
  little wooden sign for her wall, in Things for 25 sparkles (`namelights`),
  that spells out her name one letter at a time. For each letter a row of
  eight little lights shows its byte, a bit at a time, and then the letter
  itself lights up below them, made of tiny lights, five across and seven
  down (`GG.HomeArt.nameLightsAt(t)`, `nameLightsBits(ch)`); a row of little
  dots shows which letter of her name it is on. Only the plain letters A to
  Z of her name are shown, in capitals (`nameLightsWord`, from
  `GG.playerName()`); with none, it spells GUIN. Still, on the first letter,
  for less motion. The frame is painted once (`ITEM.namelights`); the lights
  are drawn live (`nameLightsLive`), on the wall and in Things. From
  Wikipedia on the byte (a plain letter of text takes one byte) and ASCII
  (first published in 1963; a capital A is 65, which in a byte is 01000001).
  What's new now keeps only the names of 1.425.0 and 1.425.1 (their words
  are in `HISTORY.md`). Test: `tests28660/namelights.js` (outside the repo).

* **Bit, byte, kilobyte or megabyte? (v1.427)** - a bits and bytes board,
  four units for how much information a computer keeps,
  `src/game/dataunits.js` (`GG.DataUnits`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `dataunits`, ids `xd-`), at
  the 354th table slot, on the rules of all 14, north-west of the house at
  -3600,-2080 in the tundra, about 4,160 px away. Three cards for each of
  four: the bit (only ever one of two things, 0 or 1, on or off; John
  Tukey's note of 9 January 1947 and Claude Shannon's paper of 1948; the
  punched card of 1732, a hole or no hole at each spot), the byte (almost
  always eight bits; 256 ways, so any whole number from 0 to 255; first the
  bits for one letter of text, and a plain letter like A still takes one),
  the kilobyte (1,000 bytes, as kilo means a thousand; often 1,024 for a
  computer's memory; the kibibyte of December 1998, exactly 1,024) and the
  megabyte (about a minute of squeezed music; the words of Great
  Expectations; the 1.44 of the 3.5-inch floppy disk). The number bases
  board already says that bit is short for binary digit, so that is left
  out. The pictures share a light bulb, a light switch, a row of little
  lights, a grid of little squares, a floppy disk, a punched card, a music
  note and a book (`bulb`, `switchAt`, `lights`, `grid`, `floppy`,
  `punchCard`, `note`, `bookAt`). The board is four little windows, and the
  card's one lights up in gold and comes to life: a lamp goes off, then on
  (`GG.DataUnits.flicking(f)`), eight little lights fill a row and make the
  letter A (`filling`), a thousand little squares fill up (`counting`), and
  a floppy disk fills as a million bytes are saved (`saving`). Eight
  questions, one a day, and twelve facts in the notebook under Numbers and
  data. Facts from Wikipedia on the bit, Basile Bouchon, the byte, Werner
  Buchholz, the kilobyte, the megabyte and the orders of magnitude of data.
  Test: `tests28640/dataunits.js` (outside the repo).

* **A kite of your own (v1.426.1)** - after the kites board, a red and
  yellow diamond kite of her own, flying on a long line from a little post
  with a reel outside the fence, down from the gate and to the left of the
  way out (`World.kitepost`, at -90,210 from the house, set down without
  rolling the dice, as the house is, so nothing else on the map moves;
  solid, so she walks round it). By day, when it is dry, it flies high over
  the garden in the same wind as the wind turbine, higher and further out as
  the wind blows harder, swaying, its tail waving (`GG.Kite.wind(t)` and
  `GG.Kite.at(t, calm)`, on the turbine's clock); at night and in rain or
  snow it lies on the grass by its post (`GG.Kite.up()`); still for less
  motion. The post is a prop (`GG.Props.kitepost`, `src/render/propart.js`);
  the line and the kite are drawn over the garden (`GG.FX.drawKite`,
  `src/render/fx.js`). The first time she stands by it while it flies, a
  note says how it stays up (`seenKite` in the save). From Wikipedia on
  kites (lift as the air moves round it, held against by its line) and the
  diamond kite (two crossed sticks, and a tail to keep it steady). What's
  new now keeps only the names of 1.424.0 and 1.424.1 (their words are in
  `HISTORY.md`). Test: `tests28620/kitepost.js` (outside the repo).

* **Diamond, box, delta or tetrahedral kite? (v1.426)** - a kites board,
  four kinds of kite, `src/game/kites.js` (`GG.Kites`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen `kites`, ids
  `xb-`), at the 353rd table slot, on the rules of all 14, west of the house
  at -4040,-680 in the badlands, about 4,100 px away. Three cards for each
  of four: the diamond kite (a tail to keep a flat one steady; William
  Eddy's bowed cross stick, by 1892, so it flew with no tail; ten Eddy kites
  in a line that reached 7,128 metres), the box kite (invented by Lawrence
  Hargrave in 1893; Hargrave lifted 16 feet off Stanwell Park Beach under
  four of them on 12 November 1894; taken up by weather stations round the
  world), the delta kite (named after the Greek letter for its shape; first
  made by Wilbur Green, an architect in Texas, in the mid-1940s; the
  single-kite height record of about 4,880 metres in 2014) and the
  tetrahedral kite (built of many cells with four triangle faces; Alexander
  Graham Bell's work on it from 1895 to 1910; the Cygnet of 1907, with 3,393
  cells). The pictures share clouds, a kite's sagging line, a diamond kite
  with its tail, a box kite, a delta kite, a tetrahedral kite's cells and a
  person flying a kite (`cloud`, `kline`, `diamond`, `boxKite`, `delta`,
  `cellAt`, `tetKite`, `person`); Franklin's kite, already on the
  electricity board, is left out. The board is four little windows, and the
  card's one lights up in gold and comes to life: a diamond kite sways with
  its tail waving (`GG.Kites.waving(f)`), a box kite climbs up its line
  (`rising`), a delta kite rides up on rising warm air (`riding`), and a
  tetrahedral kite is built up cell by cell (`building`). Eight questions,
  one a day, and twelve facts in the notebook under Forces and magnets.
  Facts from Wikipedia on kites, the diamond kite, William Abner Eddy, the
  box kite, Lawrence Hargrave, the delta kite and the tetrahedral kite.
  Test: `tests28600/kites.js` (outside the repo).

* **A dot painting for your home (v1.425.1)** - after the painters board, a
  dot painting for her wall, in Things for 25 sparkles (`dotpic` in
  `src/data/homedecor.js`, with `grows: 10`, so the cottage remembers the
  day she got it): a picture in a gold frame made only of tiny dots of
  colour side by side, in Seurat's way, painted a little more each day for
  ten days from the day she gets it (`GG.HomeArt.dotPicDays()`, as the ant
  farm digs; `dotPicCount(n)`: 30 dots on the first day and all 330 after
  ten), until the dots make a little cottage with a red roof, a tree, a
  pond, flowers in the grass and the sun (`dotPicColour(u, v, k)`, from one
  fixed list of dots, `dotPicDots()`, so it comes out the same each time).
  Now and then one of the newest dots catches the light; still for less
  motion. The frame is painted once (`ITEM.dotpic`); the dots are drawn live
  (`GG.HomeArt.dotPicLive`, from `src/game/house.js`). In Things it shows
  all its dots. From Wikipedia on pointillism and Georges Seurat: small dots
  of colour side by side that the eye blends into one shade, and La Grande
  Jatte, painted from 1884 to 1886. What's new now keeps only the names of
  1.423.0 and 1.423.1 (their words are in `HISTORY.md`). Test:
  `tests28580/dotpic.js` (outside the repo).

* **Monet, Vermeer, Seurat or O'Keeffe? (v1.425)** - a painters board, four
  famous painters, `src/game/painters.js` (`GG.Painters`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen `painters`,
  ids `xa-`), at the 352nd table slot, on the rules of all 14, west of the
  house at -3960,1000 in the savanna, about 4,080 px away. Three cards for
  each of four: Claude Monet (Impressionism named after his Impression,
  Sunrise; his water garden with its green bridge in the Japanese style; the
  same view painted many times to catch the changing light), Johannes
  Vermeer (only 34 paintings agreed by everyone to be his; rooms at home lit
  by a window on the left; the costly blue ultramarine, made from lapis
  lazuli), Georges Seurat (tiny dots of colour that the eye blends together;
  La Grande Jatte, painted from 1884 to 1886; the lady with a pet monkey on
  a lead in it) and Georgia O'Keeffe (flowers painted big so that busy
  people would stop to look; clouds seen from aeroplane windows; the patio
  wall and door of her house in New Mexico). The pictures share picture
  frames, lily pads and water lilies that open, Monet's green bridge, poplar
  trees, a jug, a room in Vermeer's way whose window lets the light in, a
  fixed list of dots for Seurat's river picture, a big flower that opens, a
  lady with a sunshade and a little pet monkey (`frame`, `pad`, `lily`,
  `bridge`, `poplar`, `jug`, `room`, `dotted`, `bigFlower`, `lady`,
  `monkey`). The board is four little windows, and the card's one lights up
  in gold and comes to life: three water lilies open one after another under
  the green bridge (`GG.Painters.opening(f, i)`), the light comes in through
  the window of one of Vermeer's rooms (`shining`), Seurat's river picture
  is painted dot by dot (`dotting`), and one of O'Keeffe's flowers grows
  until it fills the picture (`growing`). Eight questions, one a day, and
  twelve facts in the notebook under Light and sound. Facts from Wikipedia
  on Claude Monet, his garden at Giverny, the Water Lilies, Johannes
  Vermeer, the Girl with a Pearl Earring, Georges Seurat, A Sunday Afternoon
  on the Island of La Grande Jatte, Georgia O'Keeffe, her flower paintings
  and Sky Above Clouds. Test: `tests28560/painters.js` (outside the repo).

* **A Black Forest hat to wear (v1.424.1)** - after the famous forests
  board, a Black Forest hat in My character, under Accessory (`bobblehat` in
  `GG.LOOKS.ACCS`, `src/data/looks.js`, right after the sun hat): a wide
  white straw hat with eleven big round bobbles on top, in the accessory's
  colour, the back ones drawn first, seen from the front, the side (its
  bobbles closer together) or behind (`src/render/playerart.js`, `drawAcc`).
  Like the cap and the sun hat, it comes off for the riding helmet. Its tile
  in My character shows a little more above the head, as the cat ears' does,
  so the top bobbles show (`src/ui/charselect.js`). From Wikipedia on the
  Black Forest: the Bollenhut, the region's traditional hat, with red
  bobbles for unmarried women and black ones for married women. What's new
  now keeps only the names of 1.422.0 and 1.422.1 (their words are in
  `HISTORY.md`). Test: `tests28540/bobblehat.js` (outside the repo); the
  antlers test (`tests26480/antlers.js`) now counts at least ten
  accessories, not exactly ten.

* **Amazon, Black Forest, Sherwood or Daintree? (v1.424)** - a famous
  forests board, four of the most famous forests in the world,
  `src/game/forests.js` (`GG.Forests`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `forests`, ids `wy-`), at
  the 351st table slot, on the rules of all 14, west of the house at
  -3800,1440 in the savanna, about 4,060 px away. Three cards for each of
  four: the Amazon rainforest (across parts of nine countries; about 390
  billion trees of about 16,000 kinds; more than half of all the rainforest
  on Earth), the Black Forest (wooden cuckoo clocks made by farmers in
  winter; where two small rivers meet and become the Danube; the Bollenhut,
  with red bobbles, or black for married women), Sherwood Forest (the Major
  Oak, 800 to 1,200 years old and about 23 tonnes; the story of Robin Hood
  and his Merry Men sheltering under it; more than a thousand oaks over 500
  years old) and the Daintree Rainforest (around 180 million years old;
  reaching down to white sandy beaches with coral reefs just offshore;
  southern cassowaries and Bennett's tree-kangaroos). The pictures share
  rainforest treetops, fir trees, a big old oak with its props, an acorn, a
  cuckoo clock whose bird comes out, a person, a blue-and-gold macaw, a
  cassowary and a tree-kangaroo (`canopy`, `fir`, `oak`, `acorn`,
  `cuckooClock`, `person`, `macaw`, `cassowary`, `treeRoo`). The board is
  four little windows, and the card's one lights up in gold and comes to
  life: a macaw flies over the treetops (`GG.Forests.flying(f)`), a cuckoo
  pops out of its clock among dark firs, twice (`popping`), three acorns
  drop from the Major Oak one after another (`dropping(f, i)`), and a wave
  laps up the beach where the rainforest meets the sea (`lapping`). Eight
  questions, one a day, and twelve facts in the notebook under Plants and
  fungi. Facts from Wikipedia on the Amazon rainforest, the Black Forest,
  Sherwood Forest, the Major Oak and the Daintree Rainforest. Test:
  `tests28520/forests.js` (outside the repo).

* **A four seasons picture for your home (v1.423.1)** - after the composers
  board, a four seasons picture for her wall, in Things for 25 sparkles
  (`seasonspic` in `src/data/homedecor.js`): a painting of a tree on a hill
  in a gold frame, in whatever season it is now
  (`GG.HomeArt.seasonsPicSeason(month)`: spring from March, summer from
  June, autumn from September and winter from December, as the garden's snow
  goes, and winter when the snow is forced on), with two little birds
  singing in spring, each now and then with a note, a warm sun in summer,
  leaves drifting down in autumn and snow falling in winter; still for less
  motion. The frame and its little plate are painted once (`ITEM.seasonspic`
  in `src/render/homeart.js`); the season's picture is drawn live
  (`GG.HomeArt.seasonsPicLive`). From Wikipedia on The Four Seasons: four
  violin concertos by Vivaldi, published in 1725, each picturing a season,
  with singing birds, storms, a barking dog and frozen landscapes. The size
  checks on the one-file copy (`tests19870/tidy.js` and
  `tests20470/joined.js`, outside the repo) now allow 9 MB, as the composers
  board took it past 8 MB (8.01 MB, of which the scripts are 7.7 MB and
  their words 3 MB; harder squeezing would save only about 1%), and the
  Claude copy is packed to about 3.4 MB. What's new now keeps only the names
  of 1.421.0 and 1.421.1 (their words are in `HISTORY.md`). Test:
  `tests28500/seasonspic.js` (outside the repo).

* **Bach, Handel, Vivaldi or Mozart? (v1.423)** - a composers board, four
  composers whose music is still played all over the world,
  `src/game/composers.js` (`GG.Composers`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `composers`, ids `ww-`), at
  the 350th table slot, on the rules of all 14, west of the house at
  -3880,-1200 in the badlands, about 4,060 px away. Three cards for each of
  four: Bach (450 km each way in 1705, reportedly on foot, to hear famous
  organists play; The Well-Tempered Clavier, a prelude and a fugue in every
  major and minor key; a family of musicians for four generations, and four
  of his children composers), Handel (the Water Music, played by about 50
  musicians on a barge on the Thames for King George I in 1717; Messiah,
  written in about three weeks in 1741; his house at 25 Brook Street, now a
  museum), Vivaldi (called the Red Priest, for his red hair; The Four
  Seasons, four violin concertos; the dog in Spring, barked by the violas
  while the goatherd sleeps) and Mozart (twelve variations on the tune of
  Twinkle, Twinkle, Little Star; playing the keyboard and violin, and
  composing, by five; his first symphony at eight). The pictures share a
  person, a keyboard, an organ, a barge with players under a little roof, a
  tree in each of the four seasons, stars, a violin, a dog, a quill and a
  sheet of music, with music notes drawn as shapes (`person`, `keys`,
  `organ`, `barge`, `tree`, `star`, `violin`, `dog`, `quill`, `sheet`,
  `note`). The board is four little windows, and the card's one lights up in
  gold and comes to life: an organ's nine pipes sound one after another
  (`GG.Composers.sounding(f)`), a barge of musicians goes up the Thames
  (`drifting`), a tree goes from spring to summer, autumn and winter
  (`season`), and seven stars come out one by one over a keyboard
  (`twinkling`). Eight questions, one a day, and twelve facts in the
  notebook under Light and sound. Facts from Wikipedia on Johann Sebastian
  Bach, George Frideric Handel, the Water Music, Antonio Vivaldi, The Four
  Seasons, Wolfgang Amadeus Mozart and Ah! vous dirai-je, maman. Test:
  `tests28480/composers.js` (outside the repo).

* **A ship's compass for your home (v1.422.1)** - after the navigation
  board, a ship's compass for her cottage, in Things for 25 sparkles
  (`shipcompass` in `src/data/homedecor.js`): a brass bowl in a little
  wooden box, hung in a gimbal ring on two pins so it stays level, with a
  compass card floating in liquid inside, its eight points drawn in blue and
  fawn, and north in red (`GG.HomeArt.SHIPCOMPASS`). Every 30 seconds the
  card swings out and, slowed by the liquid, settles back on north, away
  from her (`GG.HomeArt.shipCompassAngle(t)`); still for less motion. The
  box, ring and bowl are painted once (`ITEM.shipcompass` in
  `src/render/homeart.js`); the card, the liquid's shine and the little mark
  at the front of the bowl are drawn live (`GG.HomeArt.shipCompassLive`).
  From Wikipedia on Edward Samuel Ritchie: by 1860 he had a patent for the
  first successful liquid-filled marine compass; the liquid damps the card,
  and with its gimbals it stayed steady as the deck pitched and rolled; and
  on the binnacle: the waist-high stand in front of the person steering that
  holds a ship's compass, its name from the Latin for a little dwelling.
  What's new now keeps only the names of 1.420.0 and 1.420.1 (their words
  are in `HISTORY.md`). Test: `tests28460/shipcompass.js` (outside the
  repo).

* **Compass, astrolabe, sextant or chronometer? (v1.422)** - a navigation
  board, four tools that sailors used to find their way at sea,
  `src/game/navtools.js` (`GG.NavTools`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `navtools`, ids `wu-`), at
  the 349th table slot, on the rules of all 14, west of the house at
  -3800,-1400 in the badlands, about 4,050 px away. Three cards for each of
  four: the magnetic compass (at first a magnetised needle floating in a
  bowl of water; the first record of sailors using one, from China, between
  1111 and 1117; Alexander Neckam's record of one in Europe, around 1190),
  the mariner's astrolabe (held up to measure how high the Sun was at noon;
  an open ring so the wind blew through it; made heavy, with extra brass low
  down, to hang steady), the sextant (its frame one sixth of a circle, from
  the Latin sextans; two mirrors, made first by John Hadley and Thomas
  Godfrey around 1731; used by Buzz Aldrin on Gemini XII in 1966) and the
  marine chronometer (John Harrison's H4, just 5 seconds slow on reaching
  Jamaica in 1761; like a big pocket watch 12 cm across; kept below deck in
  a box hung in gimbals). The pictures share a compass needle and card, an
  astrolabe with its turning arm, a sextant with its mirrors and little
  telescope, a chronometer's face, a sailing ship and a person (`needle`,
  `rose`, `astrolabe`, `sextant`, `face`, `hull`, `person`). The board is
  four little windows, and the card's one lights up in gold and comes to
  life: a compass needle swings and settles on north
  (`GG.NavTools.settling(f)`), an astrolabe's arm turns up to sight the Sun
  (`sighting`), a sextant brings the Sun's picture down to sit on the
  horizon (`bringing`), and a chronometer's face stays level in its gimbals
  as the ship rolls (`rocking`). Eight questions, one a day, and twelve
  facts in the notebook under Shapes and measures. Facts from Wikipedia on
  the history of the compass, the mariner's astrolabe, the sextant, the
  marine chronometer and John Harrison. Test: `tests28440/navtools.js`
  (outside the repo).

* **An ant farm for your home (v1.421.1)** - after the famous tunnels
  board, an ant farm for her cottage, in Things for 25 sparkles (`antfarm`
  in `src/data/homedecor.js`, `grows: 10`): two panes of glass in a little
  wooden frame on a stand, with sand between them and a little colony of
  ants inside. Each day for ten days from the day she gets it
  (`Save.data.home.since.antfarm`, as for the redwood sapling), the ants
  dig their tunnels and rooms a little further, twelve tunnels and five
  rooms in all (`GG.HomeArt.ANTFARM`, `GG.HomeArt.antFarmDays()`,
  `GG.HomeArt.antFarmDug(n)`); they walk down the tunnels they have dug
  and back up, carrying tiny bits of sand to the top, where a little hill
  grows by the way in, and two walk to and fro on the top
  (`GG.HomeArt.antFarmAnt(i, t, dug)`); still for less motion. The frame,
  glass and sand are painted once (`ITEM.antfarm` in
  `src/render/homeart.js`); the tunnels, the hill and the ants are drawn
  live (`GG.HomeArt.antFarmLive`). From Wikipedia on the formicarium: an
  ant farm is made for watching ant colonies and how ants behave, thin
  enough that the tunnels and hollows the ants make can be seen; Charles
  Janet, a French entomologist, came up with it, a nest between two panes
  of glass, and showed it in Paris in 1900; and on the ant colony: workers
  carry tiny bits of dirt and pebbles near the way out, and pile sand or
  soil outside the entrance into a mound. What's new now keeps only the
  names of 1.419.0 and 1.419.1 (their words are in `HISTORY.md`). Test:
  `tests28420/antfarm.js` (outside the repo).
* **Channel, Gotthard, Seikan or Thames Tunnel? (v1.421)** - a famous
  tunnels board, four tunnels that each did something no tunnel had done
  before, `src/game/tunnels.js` (`GG.Tunnels`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `tunnels`, ids
  `wo-`), at the 348th table slot, on the rules of all 14, north-west of
  the house at -3400,-2200 in the tundra, about 4,050 px away. Three cards
  for each of four: the Channel Tunnel (the two workers, from England and
  France, who broke through and met under the sea on 1 December 1990; the
  shuttle trains that carry cars and coaches with their passengers; the
  longest part under water of any tunnel, 37.9 km), the Gotthard Base
  Tunnel (the longest railway tunnel in the world, 57.09 km; up to 2,450
  metres of rock above it, the deepest railway tunnel; the first flat
  route through the Alps), the Seikan Tunnel (under the Tsugaru Strait
  between Honshu and Hokkaido; its track 240 metres below sea level, the
  deepest below the sea; Shinkansen bullet trains through it since 2016)
  and the Thames Tunnel (the first tunnel known to be built under a river
  that ships sail on; Marc Brunel and his son Isambard Kingdom Brunel;
  used first by people on foot, and now by trains). The pictures share
  rock in a cut through the ground, mountains, a train seen from the side
  (a bullet train has a long nose and one windscreen), people, hard hats
  and top hats, a sailing boat, a car, bricks and a tunnel seen in a cut
  (`rock`, `mountains`, `train`, `person`, `hardHat`, `topHat`,
  `sailboat`, `car`, `bricks`, `bore`). The board is four little windows,
  and the card's one lights up in gold and comes to life: a train crosses
  under the sea from England to France while a boat sails over it
  (`GG.Tunnels.crossing(f)`), a red train runs straight through under the
  Alps (`through`), a bullet train dips down under the strait between two
  islands and up again (`dipping`), and people walk through under the
  Thames, then a train (`walking`, `oncoming`). Eight questions, one a
  day, and twelve facts in the notebook under Shapes and measures. Facts
  from Wikipedia on the Channel Tunnel, the Gotthard Base Tunnel, the
  Seikan Tunnel and the Thames Tunnel. Test: `tests28400/tunnels.js`
  (outside the repo).
* **A periodic table for your home (v1.420.1)** - after the chemists
  board, a periodic table poster for her cottage wall, in Things for 25
  sparkles (`ptable` in `src/data/homedecor.js`): all 118 elements as
  little squares in their places, 18 columns wide, coloured by block, the
  s-block's two columns on the left (with helium, an s element, at the far
  right of the top row), the d-block's ten in the middle, the p-block's
  six on the right and the f-block's fourteen, La to Yb and Ac to No, in
  two rows below (`GG.HomeArt.PTABLE`, `GG.HomeArt.ptableCell(z)`). The
  paper is painted once (`ITEM.ptable` in `src/render/homeart.js`); over
  it a soft light goes through the elements one by one in order of atomic
  number, a quarter of a second each, down to the two rows below after
  barium and radium and back up again, then rests for two and a half
  seconds and starts over (`GG.HomeArt.ptableAt(t)`,
  `GG.HomeArt.ptableLive`, drawn with the wall's other live things in
  `GG.House.drawWallLive`); still for less motion. From Wikipedia on the
  periodic table: in the standard table the elements are listed in order
  of increasing atomic number, in groups numbered 1 to 18; 118 elements
  are known; elements in the same group tend to show similar chemical
  characteristics; for reasons of space the f-block is cut out and put
  below the main body, which takes the columns from 32 to 18; and on the
  blocks of the periodic table: the f-block holds La to Yb and Ac to No,
  and helium is an s element that sits in group 18. What's new now keeps
  only the names of 1.418.0 and 1.418.1 (their words are in `HISTORY.md`).
  Test: `tests28380/ptable.js` (outside the repo).
* **Curie, Mendeleev, Lavoisier or Dalton? (v1.420)** - a chemists board,
  four people whose work on what things are made of changed chemistry,
  `src/game/chemists.js` (`GG.Chemists`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `chemists`, ids `wm-`), at
  the 347th table slot, on the rules of all 14, west of the house at
  -3960,-840 in the badlands, about 4,050 px away. Three cards for each of
  four: Marie Curie (the first woman to win a Nobel Prize, in 1903;
  polonium, named after Poland, where she was born; the word radioactivity,
  which she and Pierre Curie made up), Dmitri Mendeleev (who said he saw his
  table of the elements in a dream; the gaps he left for elements nobody had
  found yet; his mother taking him from Siberia to Moscow to study), Antoine
  Lavoisier (weighing things in sealed glass jars, to show that the mass
  stays the same in a chemical change; water made of two gases, hydrogen and
  oxygen; helping to make the metric system) and John Dalton (a weather
  diary kept for 57 years, with more than 200,000 notes; his own circles for
  the atoms of each element; his table of six elements in 1805, with
  hydrogen as 1). The pictures share a medal, element tiles, a person, a
  glass jar, scales, Dalton's atoms, a book and little weather signs
  (`medal`, `tile`, `person`, `jar`, `scales`, `atom`, `book`, `sunIcon`,
  `cloudIcon`); his atoms are plain circles, with no dot in the middle, and
  none crossed. The board is four little windows, and the card's one lights
  up in gold and comes to life: Marie Curie's two Nobel Prize medals come
  one after the other (`GG.Chemists.medals(f, which)`), the gaps in
  Mendeleev's table fill in (`filling`), a sealed jar changes colour on
  Lavoisier's scales while they stay level (`changing`), and two of Dalton's
  atoms come together (`joining`). Eight questions, one a day, and twelve
  facts in the notebook under Materials. Facts from Wikipedia on Marie
  Curie, Dmitri Mendeleev, Antoine Lavoisier and John Dalton. Test:
  `tests28360/chemists.js` (outside the repo).
* **A leatherback at sea (v1.419.1)** - after the sea turtles board, by day
  in spring, summer and autumn, where she can see the open sea, a
  leatherback sea turtle now and then swims slowly across, a little nearer
  the shore than the seals, just under the water (`GG.FX.turtleUpdate`,
  `GG.FX.drawTurtle`, in `src/render/fx.js`). It comes right up for a breath
  from 6 to 9 seconds, with rings spreading round its head
  (`GG.FX.turtleUp(life)`), then dives away again; each is in sight for 18
  seconds, the first after 25 seconds of looking at the sea, then one every
  100 seconds. It only comes when no whale, seal or tall ship is in sight,
  and they wait for it in turn. The first time, a note says what it is
  (`seenLeatherback` in the save). It is drawn by the sea turtles board's
  own turtle, seen from above (`GG.SeaTurtles.turtleArt`). From Wikipedia on
  the leatherback sea turtle: the largest living turtle; its body can be up
  to 18 degrees warmer than the water round it, from heat its own body
  makes, and it is found as far north as Alaska and Norway. What's new now
  keeps only the names of 1.417.0 and 1.417.1 (their words are in
  `HISTORY.md`). Test: `tests28340/leatherback.js` (outside the repo).
* **Leatherback, green, loggerhead or hawksbill? (v1.419)** - a sea turtles
  board, four of the seven kinds of sea turtle, `src/game/seaturtles.js`
  (`GG.SeaTurtles`, on `GG.pickTable` with its usual answers and buttons,
  save key, card and screen `seaturtles`, ids `wi-`), at the 346th table
  slot, on the rules of all 14, west of the house at -4000,360 in the
  badlands, about 4,020 px away. Three cards for each of four: the
  leatherback (seven ridges along its back; one of the deepest-diving
  animals in the sea, recorded to 1,280 metres; a body up to 18 degrees
  warmer than the water round it, so it swims as far north as Norway), the
  green sea turtle (a name that does not come from its shell, which is olive
  to black; groups basking on warm beaches in Hawaii; five plates down the
  middle of its shell and four pairs along the sides), the loggerhead
  (Adelita, who swam about 14,500 km from Mexico across the Pacific, the
  first animal tracked across a whole ocean; more than 100 kinds of animals
  and 37 kinds of algae that can live on its shell; the world's largest
  hard-shelled turtle) and the hawksbill (the first reptile recorded to be
  biofluorescent, in 2015; overlapping shell plates with a jagged back edge,
  like a saw; resting each day in caves and ledges in coral reefs). The
  pictures share one turtle seen from above and one from the side, each
  drawn for its kind (`turtle`, `side`, with their shells, plates, heads and
  flippers in `PAL`), corals, bubbles and a palm. The board is four little
  windows, and the card's one lights up in gold and comes to life: a
  leatherback dives down into the deep (`GG.SeaTurtles.diving(f)`), a green
  turtle comes up out of the sea onto the warm sand (`basking`), a
  loggerhead swims across the ocean from one coast to the other
  (`crossing`), and a hawksbill glows on a reef at night (`glowing`). Eight
  questions, one a day, and twelve facts in the notebook under Animals.
  Facts from Wikipedia on sea turtles, the leatherback, green, loggerhead
  and hawksbill sea turtles. Test: `tests28320/seaturtles.js` (outside the
  repo).
* **A pot of tulips for your home (v1.418.1)** - after the famous gardens
  board, in Things, for 25 sparkles, a pot of tulips for her cottage
  (`tulippot`): a white pot with a blue pattern, and five tulips, red,
  yellow, pink, orange and purple, among their long leaves. Through the
  morning, from 7 to 10, as the day warms, the flowers open wide and show
  their six stamens; through the evening, from half past 4 to half past 7,
  as it cools, they close up into tight cups again, and they stay shut all
  night (`GG.HomeArt.tulipPotOpen(minutes)`, from 0 shut to 1 wide open,
  by the garden's own clock). They sway a touch, still for less motion.
  The pot is painted once (`ITEM.tulippot`); the tulips are drawn live
  (`GG.HomeArt.tulipPotLive`, from `House.drawEntry`), wide open in
  Things. From Wikipedia on thermonasty, a plant's movement in answer to
  warmth: flower opening in certain crocus and tulip species is
  thermonastic, a signal for opening and closing as it gets warmer and
  cooler; and on the tulip: six tepals and six stamens, and tulips bloom
  in spring. What's new now keeps only the names of 1.416.0 and 1.416.1
  (their words are in `HISTORY.md`). Test: `tests28300/tulippot.js`
  (outside the repo).
* **Kew, Versailles, Keukenhof or Butchart? (v1.418)** - a famous gardens
  board, four of the world's best-known gardens,
  `src/game/famousgardens.js` (`GG.FamousGardens`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen
  `famousgardens`, ids `we-`), at the 345th table slot, on the rules of
  all 14, west of the house at -4000,200 in the badlands, about 4,000 px
  away. Three cards for each of four: Kew Gardens (its Great Pagoda,
  finished in 1762, ten storeys with eight gold dragons on each; the
  Treetop Walkway, 18 metres up; the Temperate House, the largest
  glasshouse left from Victorian times), the gardens of Versailles (the
  Grand Canal, 1,500 metres long, dug from 1668 to 1671, for boating
  parties; 55 fountains with 620 jets; orange trees kept in the Orangery
  through the winter), Keukenhof (about 7 million bulbs planted each
  autumn by 40 gardeners; open to everyone for eight weeks each spring for
  its tulips; its name means kitchen garden, as it was a castle's kitchen
  garden in the 1400s) and the Butchart Gardens (the Sunken Garden, made
  in a worked-out limestone quarry and finished in 1921; a Rose Garden of
  2,500 plants of 280 kinds; tennis courts made into an Italian garden in
  1926). The pictures share a pagoda, a glasshouse, fountains, a gondola,
  orange trees in boxes, tulips, bulbs, rose bushes and a quarry
  (`pagoda`, `glasshouse`, `fountain`, `gondola`, `orangeTree`, `tulip`,
  `bulb`, `roseBush`, `quarry`). The board is four little windows, and the
  card's one lights up in gold and comes to life: the ten storeys of Kew's
  pagoda light up one by one (`GG.FamousGardens.storeys(f)`), the
  fountains of Versailles leap up and fall back by the Grand Canal
  (`leaping`), Keukenhof's tulips open row by row (`opening`), and the
  bare quarry at Butchart fills with green and flowers (`greening`). Eight
  questions, one a day, and twelve facts in the notebook under Plants and
  fungi. Facts from Wikipedia on Kew Gardens, the Royal Botanic Gardens,
  Kew, the gardens of Versailles, Keukenhof and the Butchart Gardens.
  Test: `tests28280/famousgardens.js` (outside the repo).
* **A knotted plant hanger for your home (v1.417.1)** - after the knots
  board, in Things, for 25 sparkles, a knotted plant hanger for her wall
  (`planthanger`, `wall: 1`): a little wooden ring on a nail, four cream
  cords tied in three rows of square knots, the same knot as the reef
  knot, which then part to hold a clay pot with a trailing green plant in
  it, and gather in a little knot and a tassel below. The whole hanger
  sways gently on its nail, and its trailing stems a little more, still
  for less motion (`GG.HomeArt.plantHangerAt(t)`). The nail is painted
  once with the room (`ITEM.planthanger`); the rest is drawn live over it
  (`GG.HomeArt.plantHangerLive`, from `House.drawWallLive`). From
  Wikipedia on macrame: a textile made by knotting rather than weaving or
  knitting, whose main knots are the square knot, or reef knot, and forms
  of hitching; sailors made it while they were not busy at sea, and called
  it square knotting; in the 1970s it was used for wall hangings and plant
  hangers. What's new now keeps only the names of 1.415.0 and 1.415.1
  (their words are in `HISTORY.md`). Test: `tests28260/planthanger.js`
  (outside the repo).
* **Reef knot, bowline, clove hitch or figure-eight? (v1.417)** - a knots
  board, four knots sailors and climbers use, `src/game/knots.js`
  (`GG.Knots`, on `GG.pickTable` with its usual answers and buttons, save
  key, card and screen `knots`, ids `wj-`), at the 344th table slot, on
  the rules of all 14, west of the house at -3920,520 in the badlands,
  about 3,950 px away. Three cards for each of four: the reef knot (the
  ancient Greeks called it the Hercules knot, and it is at least 4,000
  years old; tied right over left, then left over right; with both ends
  slipped, the knot for shoelaces), the bowline (sometimes called the king
  of the knots; the rhyme of the rabbit that comes up its hole, goes round
  the big tree and back down the hole; recommended in the USA for tying
  down small planes), the clove hitch (two single hitches, one after the
  other; good for tying the middle of a rope to a fence post; used by
  Scouts to start and finish a lashing) and the figure-eight knot (its
  name printed in a book on ships' ropes in London in 1808; a loop of it
  is the knot climbers most often tie to their harness; much easier to
  untie than an overhand knot, as it does not jam). The ropes are drawn
  along smooth curves a little at a time, so a later part lies over an
  earlier one where they cross (`spline`, `rope`), with the reef knot's
  two locked loops, a figure-eight knot, a post, a pulley block, a rabbit,
  a tree, a crown and a climber (`reefKnot`, `eightKnot`, `post`, `block`,
  `rabbit`, `tree`, `crown`, `person`). The board is four little windows,
  and the card's one lights up in gold and comes to life: two loops of
  rope slide into each other and lock on top of a bundle of sticks
  (`GG.Knots.locking(f)`), a rabbit comes up out of its hole, goes round
  the tree and back down the hole, its rope behind it (`hopping`), a rope
  goes twice round a post and crosses itself (`laying`), and a rope is
  pulled up through a plank until its figure-eight knot stops it
  (`pulled`). Eight questions, one a day, and twelve facts in the notebook
  under Forces and magnets. Facts from Wikipedia on the reef knot, the
  bowline, the clove hitch, the figure-eight knot and the Ashley Book of
  Knots. Test: `tests28240/knots.js` (outside the repo).
* **A floral clock by the gate (v1.416.1)** - after the naturalists board,
  a floral clock out through the garden gate, down on the grass to the
  right of the way out (`World.floralclock`, at the house +70,+206, set
  down without rolling the dice, so nothing else on the map moves; flat,
  so she walks over it, and drawn with the flat props, under her feet; the
  flowers and tufts that grew just where its bed is go): a round bed of
  flowers made into a clock face, seen from a little above, with a border
  of earth, a ring of flowers round its edge, a little bunch at each of
  the twelve hours, bigger at twelve, three, six and nine, and two hands
  of low green hedge, the short one for the hours and the long one for the
  minutes, turned live to the garden's own time (`GG.FloralClock.hands(m)`
  and `GG.FloralClock.now()` in `src/render/fx.js`; drawn by
  `GG.Props.floralclock` in `src/render/propart.js`). The first time she
  stands by it, by day, for a second and a half, a note says what it is
  (`Save.data.seenFloralClock`). From Wikipedia on the floral clock: a
  large clock whose face is made of carpet bedding, usually in a park,
  with its works under the flower bed; the first was planted in Edinburgh
  in 1903, in West Princes Street Gardens, with only an hour hand, and a
  minute hand was added the next year. What's new now keeps only the names
  of 1.414.0 and 1.414.1 (their words are in `HISTORY.md`). Test:
  `tests28220/floralclock.js` (outside the repo).
* **Darwin, Linnaeus, Mendel or Merian? (v1.416)** - a naturalists board,
  four people who studied living things, `src/game/naturalists.js`
  (`GG.Naturalists`, on `GG.pickTable` with its usual answers and buttons,
  save key, card and screen `naturalists`, ids `wn-`), at the 343rd table
  slot, on the rules of all 14, west of the house at -3800,1000 in the
  savanna, about 3,930 px away. Three cards for each of four: Charles
  Darwin (five years at sea on HMS Beagle, from 1831 to 1836; the
  mockingbirds of the Galapagos, different from island to island; On the
  Origin of Species, on sale on 22 November 1859), Carl Linnaeus (two-part
  names for living things, like Homo sapiens; more than 2,000 km through
  Lapland in 1732; the first Systema Naturae, in 1735, only twelve pages),
  Gregor Mendel (some 28,000 plants, most of them peas, from 1856 to 1863;
  yellow-seeded crossed with green-seeded peas gave all yellow, and green
  came back in the next lot, 1 in 4; his work hardly noticed until it was
  found again in 1900) and Maria Sibylla Merian (her drawings of every
  stage of an insect's life, when many thought insects came from mud; her
  voyage to Suriname with her daughter in 1699; each caterpillar painted
  on its plant). The pictures share a sailing ship, little grey birds,
  books, pea plants and pods, caterpillars, pupae and butterflies (`ship`,
  `bird`, `book`, `peaplant`, `pod`, `caterpillar`, `pupa`, `butterfly`).
  The board is four little windows, and the card's one lights up in gold
  and comes to life: the Beagle sails across the sea
  (`GG.Naturalists.voyage(f)`), a leaf, a ladybird and a fish are sorted
  into their boxes (`sorting`), a pea pod opens to show three yellow peas
  and one green (`opening`), and a caterpillar turns into a pupa and then
  a butterfly (`stage`). Eight questions, one a day, and twelve facts in
  the notebook under Animals. Facts from Wikipedia on Charles Darwin, Carl
  Linnaeus, Gregor Mendel and Maria Sibylla Merian. Test:
  `tests28200/naturalists.js` (outside the repo).
* **A bean machine for your home (v1.415.1)** - after the famous towers
  board, and to go with the chances board of 1.236, a bean machine in
  Things, for 25 sparkles, for the floor and marked new (`beanmachine`,
  after the redwood sapling): an upright wooden board behind glass, with a
  funnel at the top, six rows of pegs and seven slots at the bottom. Beads
  drop through the funnel one at a time, every 0.3 seconds; at each peg a
  bead bounces left or right, each just as likely, and the slots fill into
  a hump, a bell curve; when all 40 have fallen, they empty out and it
  starts again (`A.BEANMACHINE`, `A.beanMachineAt(t)`,
  `A.beanMachineSpot(i, f)` and `A.beanMachineLive` in
  `src/render/homeart.js`; the frame is `ITEM.beanmachine`). Which slot
  each bead lands in is set out once, in the shares of a fair six-row
  machine (1, 6, 15, 20, 15, 6 and 1 in 64, so 1, 4, 9, 12, 9, 4 and 1 of
  the 40), in a fixed shuffle, so the hump always comes out the same; in
  Things it shows its slots full. From Wikipedia on the Galton board (a
  vertical board with interleaved rows of pegs; beads bounce either left
  or right as they hit the pegs, with a chance of 0.5 each way on a level
  machine, and the bins fill into a pattern that comes close to a bell
  curve; first shown in 1874). What's new now keeps only the names of
  1.413.0 and 1.413.1 (their words are in `HISTORY.md`). Test:
  `tests28160/beanmachine.js` (outside the repo).
* **Eiffel, Pisa, CN Tower or Burj Khalifa? (v1.415)** - a famous towers
  board, four famous towers from round the world,
  `src/game/famoustowers.js` (`GG.FamousTowers`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen `famoustowers`,
  ids `wk-`), at the 342nd table slot, on the rules of all 14, west of the
  house at -3720,-1160 in the badlands, about 3,900 px away. Three cards
  for each of four: the Eiffel Tower (built for a world's fair in Paris
  from 1887 to 1889; on a hot day its top moves up to 18 cm away from the
  Sun; meant to come down in 1909, but kept for radio), the Leaning Tower
  of Pisa (the bell tower of Pisa Cathedral, with seven bells; begun in
  1173 and built over 199 years; soil taken from under its higher side
  from 1993 to 2001, so it tilts a little less), the CN Tower (named after
  Canadian National, the railway company that built it; a glass floor 342
  m up; its antenna lifted into place in 36 pieces by a helicopter called
  Olga in 1975) and the Burj Khalifa (163 floors, the most of any
  building; its shape based on a desert flower, Hymenocallis, a Y from
  above; water from its air conditioning, 68 million litres a year, waters
  the park round it). The pictures share each tower's drawing (`eiffel`,
  `pisa`, `cntower`, `burj`), with flags, a train, a bell chamber, a glass
  floor, a helicopter and a park. The board is four little windows, and
  the card's one lights up in gold and comes to life: radio signals go out
  from the top of the Eiffel Tower (`GG.FamousTowers.signal(f)`), a line
  dropped from the top of the Leaning Tower lands well beside its foot
  (`plumb`), a helicopter lifts the last piece of the CN Tower's antenna
  into place (`hoist`), and a lift races up the Burj Khalifa (`lift`).
  Eight questions, one a day, and twelve facts in the notebook under
  Shapes and measures. Facts from Wikipedia on the Eiffel Tower, the
  Leaning Tower of Pisa, the CN Tower and the Burj Khalifa. Test:
  `tests28180/famoustowers.js` (outside the repo).
* **A hot-air balloon over the garden (v1.414.1)** - after the flying
  machines board, a striped hot-air balloon drifts slowly across the sky
  over the garden, from left to right, twice a day in dry weather (from
  ten in the morning and from three in the afternoon, for an hour and a
  half of the garden's clock, 45 seconds), with its soft shadow far below
  (`GG.SkyBalloon.at()` and `spot(p, vw, vh)`, drawn by
  `GG.FX.drawSkyBalloon` at the end of `GG.FX.draw`, over everything and
  before the light of the hour). Not at night, nor in rain or snow. The
  first time she watches it for three seconds while it is well across the
  sky, a note says how it floats and that it cannot really be steered
  (`GG.FX.sbUpdate`, `Save.data.seenSkyBalloon`). From Wikipedia on the
  hot air balloon (the heated air in its envelope is less dense than the
  colder air outside; controlled steering is not possible, though a pilot
  can go up or down to catch winds going other ways). What's new now keeps
  only the names of 1.412.0 and 1.412.1 (their words are in `HISTORY.md`).
  Test: `tests28120/skyballoon.js` (outside the repo).
* **Balloon, airship, glider or helicopter? (v1.414)** - a flying machines
  board, four ways people fly, `src/game/flyingmachines.js`
  (`GG.FlyingMachines`, on `GG.pickTable` with its usual answers and
  buttons, save key, card and screen `flyingmachines`, ids `vv-`), at the
  341st table slot, on the rules of all 14, west of the house at
  -3800,-800 in the badlands, about 3,880 px away. Three cards for each of
  four: the hot-air balloon (its big bag, the envelope, holds air warmed
  by a propane burner, lighter than the cooler air outside; on 21 November
  1783, over Paris, the first people flew free in one, a Montgolfier
  brothers' balloon; it cannot really be steered, so its pilot goes higher
  or lower to find a wind going the right way), the airship (it floats on
  a gas lighter than air, usually helium, but has engines and a rudder; in
  1852 Henri Giffard flew 27 km in one with a steam engine, the first time
  a person flew with an engine; blimps keep their shape only by the
  pressure of the gas inside; air bags inside, ballonets, are pumped full
  to go down and let out to go up), the glider (no engine, so it is towed
  up by a plane or a winch; it climbs by circling in thermals; in the
  1890s Otto Lilienthal flew ones he had built, steering by swinging his
  body) and the helicopter (it can hover and fly forwards, backwards and
  sideways; a small tail rotor stops its body from turning; its name was
  made up in 1861 from Greek words for spiral and wing). The pictures
  share a striped balloon, an airship with its cabin and propeller, a
  glider from above and from the side, a little tow plane, a helicopter
  whose rotors turn, an 1890s glider with its pilot hanging underneath,
  warm air rising, arrows and clouds (`balloon`, `airship`, `glider`,
  `gliderSide`, `towplane`, `heli`, `batwing`, `warm`, `arrow`, `cloud`).
  The board is four little windows, and the card's one lights up in gold
  and comes to life (`GG.FlyingMachines.beat(t)`): the balloon rises as
  warm air shimmers in it (`GG.FlyingMachines.rise(f)`); the airship
  floats along, its propeller turning; the glider circles up in rising
  warm air (`GG.FlyingMachines.circling(t)`); and the helicopter lifts
  straight up and hovers (`GG.FlyingMachines.lift(f)`). Eight questions,
  one a day, and twelve facts in the notebook under Forces and magnets.
  Facts from Wikipedia on the hot air balloon, the airship, the glider
  (sailplane) and the helicopter. Test: `tests28100/flyingmachines.js`
  (outside the repo).
* **The Space Station in your window (v1.413.1)** - after the famous
  spacecraft board, on a clear night (no rain or snow), just after dark
  and just before dawn, the International Space Station glides across the
  cottage window from left to right, a steady bright point with no
  blinking lights, rising a little towards the middle and dimmer near the
  edges (`GG.House.stationAt()`, `stationSpot(p)`, `drawWindowStation(c)`
  in `src/game/house.js`). It goes over on the hour at 8 and 9 in the
  evening and 4 and 5 in the morning, taking 24 minutes of the garden's
  clock (12 seconds) to cross. The first time she watches it go over,
  awake, for a couple of seconds while it is well inside the window, a
  note says what it is (`stationUpdate`, called from `updateHouse` in
  `src/main.js`; `Save.data.seenStation`). From Wikipedia on the night sky
  (shortly after sunset and before sunrise, satellites often look like
  stars but move quite quickly; those in low Earth orbit cross the sky in
  a couple of minutes) and on satellite watching (they shine only by the
  sunlight they reflect, so the best times are a few hours after dusk or
  before dawn). What's new now keeps only the names of 1.411.0 and 1.411.1
  (their words are in `HISTORY.md`). Test: `tests28080/station.js`
  (outside the repo).
* **Sputnik 1, Voyager 1, Hubble or the ISS? (v1.413)** - a famous
  spacecraft board, four spacecraft that made history,
  `src/game/famouscraft.js` (`GG.FamousCraft`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `famouscraft`, ids
  `vl-`), at the 340th table slot, on the rules of all 14, west of the
  house at -3840,280 in the badlands, about 3,850 px away. Three cards for
  each of four: Sputnik 1 (launched by the Soviet Union on 4 October 1957,
  the first artificial satellite of the Earth; a polished metal ball 58 cm
  across with four long radio aerials, whose beep, beep radio fans round
  the world could hear; about 96 minutes round the Earth), Voyager 1
  (launched by NASA in 1977, now the farthest human-made object from the
  Earth; on 14 February 1990 it took the first family portrait of the
  Solar System, with the Earth as a pale blue dot; on 25 August 2012 it
  crossed the heliopause into interstellar space), the Hubble Space
  Telescope (carried up by the Space Shuttle Discovery on 24 April 1990; a
  main mirror 2.4 metres across; repaired and upgraded on five Space
  Shuttle missions) and the International Space Station (lived in all the
  time since 2 November 2000; round the Earth about 15.5 times a day at
  28,200 km/h; run by five space agencies, NASA, Roscosmos, ESA, JAXA and
  CSA). The pictures share Sputnik 1, Voyager 1, Hubble, the Space
  Station, a starry sky, the edge of the Earth seen from orbit, a ringed
  planet, a spiral galaxy and a floating astronaut (`sputnik`, `voyager`,
  `hubble`, `station`, `space`, `limb`, `ringed`, `galaxy`, `astronaut`).
  The board is four little windows, and the card's one lights up in gold
  and comes to life (`GG.FamousCraft.beat(t)`): Sputnik 1 goes round the
  Earth sending out its beeps (`GG.FamousCraft.orbit(t)`); Voyager 1
  drifts away past Saturn; Hubble turns to a galaxy and its picture fills
  in (`GG.FamousCraft.look(f)`); and the Space Station goes by as the Sun
  comes up over the edge of the Earth. Eight questions, one a day, and
  twelve facts in the notebook under Space. Facts from Wikipedia on
  Sputnik 1, Voyager 1, the Hubble Space Telescope and the International
  Space Station. Test: `tests28060/famouscraft.js` (outside the repo).
* **A redwood sapling for your home (v1.412.1)** - after the record trees
  board, a coast redwood sapling in a terracotta pot, in Things for 25
  sparkles, for the floor and marked new (`sapling`, after the model
  junk). Things that grow (`grows` in `src/data/homedecor.js`) remember
  the day she gets them (`Save.data.home.since`, set by
  `GG.House.placeItem`), and the sapling grows a little each day after
  that for ten days, a tier of needles taller each time
  (`GG.HomeArt.saplingDays()`, `GG.HomeArt.saplingHeight(n)`); it sways a
  touch, and is still for less motion. The pot is painted once
  (`ITEM.sapling`) and the tree drawn live (`GG.HomeArt.saplingLive`, from
  `GG.House.drawEntry`), half grown in Things. From Wikipedia on the coast
  redwood (the species has produced the tallest living trees on Earth; the
  tallest, Hyperion, is 116.22 m; its leaves take in water straight from
  fog). What's new keeps only the names of 1.410.0 and 1.410.1 (their
  lines are in `HISTORY.md`). Test: `tests28040/sapling.js` (outside the
  repo).
* **Hyperion, General Sherman, Methuselah or Pando? (v1.412)** - a record
  trees board, four trees that hold world records,
  `src/game/recordtrees.js` (`GG.RecordTrees`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `recordtrees`, ids
  `vy-`), at the 339th table slot, on the rules of all 14, west of the
  house at -3560,-1400 in the badlands, about 3,820 px away. Three cards
  for each of four: Hyperion (a coast redwood, at 116.22 metres the
  tallest known living tree, found in Redwood National Park in 2006 by
  Chris Atkins and Michael Taylor; trees of its kind take in water from
  fog through their leaves and their bark), General Sherman (a giant
  sequoia, by volume the largest known living single-stem tree on Earth,
  31.3 metres round at the ground, its largest branch 2.1 metres across),
  Methuselah (a Great Basin bristlecone pine, 4,789 years old by its rings
  when it was sampled in 1957, thought to have sprouted around 2833 BC;
  the Forest Service keeps its exact spot in the White Mountains of
  California a secret) and Pando (a quaking aspen in Utah that looks like
  a forest of about 47,000 trees but is one living thing on one root
  system, which keeps sending up new stems; about 6,000 tonnes, thought
  the heaviest living thing). The pictures share a coast redwood, a giant
  sequoia, a gnarled bristlecone pine, quaking aspens whose leaves quiver,
  little people for scale, wisps of fog and a strip of wood with its rings
  (`redwood`, `sequoia`, `bristlecone`, `aspen`, `person`, `wisp`,
  `core`). The board is four little windows, and the card's one lights up
  in gold and comes to life (`GG.RecordTrees.beat(t)`): fog drifts past
  Hyperion while an arrow climbs from its foot to its top; three friends
  walk round General Sherman's huge trunk (`GG.RecordTrees.round(t, i)`);
  Methuselah's rings appear one by one in a strip of its wood
  (`GG.RecordTrees.ringsShown(f)`); and light runs along Pando's shared
  roots under its trunks while its leaves quake
  (`GG.RecordTrees.rootGlow(f)`). Eight questions, one a day, and twelve
  facts in the notebook under Plants and fungi. Facts from Wikipedia on
  the coast redwood, the General Sherman Tree, Methuselah and Pando. Test:
  `tests28020/recordtrees.js` (outside the repo).
* **A kingfisher at the Lily Pond (v1.411.1)** - after the famous trains
  board, a kingfisher at the Lily Pond, by day: it sits on a bare branch
  over the water at the west side of the pond, then darts fast and low
  across it to another bare branch at the north-east side, sits there a
  while, and darts back, once every 24 seconds (`GG.Kingfisher.at(t,
  calm)`, its branches from `GG.Kingfisher.perches()`, its round in
  `GG.FX.kfT`); it stays on its first branch for less motion, and is away
  at night, when only its branches are left. The bird and its branches are
  drawn on the water, under everything that stands up
  (`GG.FX.drawKingfisher`, from `drawSea`). The first time she sees it, by
  day, for two seconds, a note says what it is (`GG.FX.kfUpdate`, saved as
  `seenKingfisher`). From Wikipedia on the common kingfisher (blue
  upperparts, orange underparts and a long bill; its flight is fast,
  direct and usually low over water; its flight call is a short, sharp
  whistle, chee, repeated two or three times) and the 500 Series
  Shinkansen (its front shaped like a kingfisher's beak, which lowered its
  energy use and noise). What's new keeps only the names of 1.409.0 and
  1.409.1 (their lines are in `HISTORY.md`). Test:
  `tests28000/kingfisher.js` (outside the repo).
* **Rocket, Flying Scotsman, Mallard or Shinkansen? (v1.411)** - a famous
  trains board, four trains that made railway history,
  `src/game/famoustrains.js` (`GG.FamousTrains`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen `famoustrains`,
  ids `vw-`), at the 338th table slot, on the rules of all 14, west of the
  house at -3720,760 in the badlands, about 3,800 px away. Three cards for
  each of four: Rocket (the only engine to finish the Rainhill trials of
  October 1829, held by the Liverpool and Manchester Railway to find out
  whether engines could pull its trains; it reached 30 miles per hour
  pulling 13 tons), Flying Scotsman (the first steam engine to reach an
  officially measured 100 miles per hour, on 30 November 1934; on its tour
  of Australia it set a world record for the longest non-stop run by a
  steam engine, 422 miles; often called the most famous steam engine in
  the world), Mallard (126 miles per hour on 3 July 1938, the world speed
  record for steam, which still stands; a wooden model a twelfth of its
  size had smoke tests in a wind tunnel; one of six new engines each named
  after a bird, as Nigel Gresley liked breeding wild birds) and the
  Shinkansen (its first line, Tokyo to Osaka, opened on 1 October 1964,
  just before the Tokyo Olympics; the 500 Series has a front shaped like a
  kingfisher's beak, to use less energy and make less noise; in 2016 the
  trains on JR Central's line were 24 seconds late on average). The
  pictures share Rocket with its driver and water barrel, Flying Scotsman
  with its tender, Mallard, a Shinkansen, a kingfisher, a mallard duck, a
  stretch of line, spoked wheels that turn and puffs of steam (`rocket`,
  `scotsman`, `mallard`, `bullet`, `kingfisher`, `duck`, `rails`, `wheel`,
  `puff`). The board is four little windows, and the card's one lights up
  in gold and its train runs right across it, in at the left and out at
  the right, the oldest slowest and the bullet train fastest
  (`GG.FamousTrains.along(k, t)`): Rocket puffs along with its driver,
  Flying Scotsman steams by, Mallard races past with the wind streaming
  behind it, and a Shinkansen glides by in front of a snowy mountain.
  Eight questions, one a day, and twelve facts in the notebook under
  Forces and magnets. Facts from Wikipedia on the Rainhill trials, Flying
  Scotsman, Mallard, the Shinkansen and the 500 Series Shinkansen. Test:
  `tests27980/famoustrains.js` (outside the repo).
* **A model junk for your home (v1.410.1)** - after the world boats board,
  a model junk in Things, for 25 sparkles, for the floor and marked new
  (`modeljunk`, after the thaumatrope): a junk with a high stern on a
  little wooden stand, with two masts (`ITEM.modeljunk`). Over and over,
  its two sails are pulled up, their battens spreading out one panel at a
  time, held up for a while, then let down again, dropping back into a
  neat bundle on the deck (`GG.HomeArt.modelJunkAt(t)`,
  `GG.HomeArt.modelJunkLive`, drawn live in the room by
  `GG.House.drawEntry`). From Wikipedia on the junk rig (battens span the
  full width of the sail and keep it from collapsing; reefing is very
  easy, as all that is needed is to ease the halyard, and the sail drops
  into its lazy jacks; the rig is easier to use and to look after for
  blue-water cruisers). What's new keeps only the names of 1.408.0 and
  1.408.1 (their lines are in `HISTORY.md`). Test:
  `tests27960/modeljunk.js` (outside the repo).
* **Dhow, junk, outrigger or coracle? (v1.410)** - a world boats board,
  four traditional boats from round the world, `src/game/worldboats.js`
  (`GG.WorldBoats`, on `GG.pickTable` with its usual answers and buttons,
  save key, card and screen `worldboats`, ids `vu-`), at the 337th table
  slot, on the rules of all 14, north-west of the house at -3240,-1960 in
  the tundra, about 3,790 px away. Three cards for each of four: the dhow
  (sailing boats of the Red Sea and the Indian Ocean, with lateen or
  settee sails; they often sail south with the monsoon and home again in
  late spring or early summer; in former times the planks of the hull were
  held together with coconut rope; the largest wooden one ever built, in
  Kuwait City, has never been floated), the junk (a Chinese sailing ship
  whose full-length battens keep its sails flat; walls inside its hull
  made watertight rooms; the Keying sailed from China round the Cape of
  Good Hope to the United States and England between 1846 and 1848), the
  outrigger canoe (a float, the ama, at its side keeps it steady; first
  built by Austronesian peoples, who sailed out from Taiwan across the
  Indian and Pacific Oceans from about 3000 BC; racing them is a popular
  sport) and the coracle (a small, round boat from Wales, made to be
  carried on its owner's back, with a frame of woven willow rods; in 1974
  Bernard Thomas crossed the English Channel in one, in 13 and a half
  hours). The pictures share a dhow with its lateen sail, a junk whose
  battened sails can be shown part raised, a paddler, an outrigger canoe
  with its float, a coracle, a woven willow frame and a palm tree (`dhow`,
  `junk`, `paddler`, `outrigger`, `coracle`, `willowBowl`, `palm`). The
  board is four little windows, and the card's one lights up in gold and
  comes to life (`GG.WorldBoats.beat(t)`): a dhow sails along before the
  wind; a junk's battened sails go up one panel at a time
  (`GG.WorldBoats.sailUp(f)`); an outrigger canoe rocks on the waves while
  its float keeps it steady (`GG.WorldBoats.rock(t)`); and a coracle is
  paddled across a river, turning as it goes. Eight questions, one a day,
  and twelve facts in the notebook under Rivers and oceans. Facts from
  Wikipedia on the dhow, the junk, the outrigger boat and the coracle.
  Test: `tests27940/worldboats.js` (outside the repo).
* **A cup anemometer by the gate (v1.409.1)** - after the speed units
  board, a cup anemometer outside the fence, left of the gate
  (`World.anemometer`, at the house -130,124, set down without rolling the
  dice, so nothing else on the map moves; solid, so she walks round it): a
  slim pole on a little base, with three arms at its top, each ending in a
  cup, drawn as a half sphere whose round back leads the way it goes
  (`GG.Props.anemometer`). Its cups turn in the same wind as the wind
  turbine, 2.4 times as fast as its blades, faster and slower as the wind
  gusts and faster in rain or snow (`GG.Anemometer.spin(t, wet)`,
  `GG.FX.anemoA`), and they are still for less motion. The first time she
  stands by it, by day, a note says how it works and how fast the wind is
  blowing just then, in knots (`GG.Anemometer.knots(t, wet)`, saved as
  `seenAnemometer`). From Wikipedia on the anemometer (its name is from
  the Greek for wind and measure; the wind turns the cups, and the rate of
  turning is roughly proportional to the wind's speed; Thomas Romney
  Robinson made a cup anemometer with four cups in 1845, and John
  Patterson, a Canadian meteorologist, one with three in 1926). What's new
  keeps only the names of 1.407.0 and 1.407.1 (their lines are in
  `HISTORY.md`). Test: `tests27920/anemometer.js` (outside the repo).
* **Knot, mph, km/h or Mach? (v1.409)** - a speed units board, four ways
  of saying how fast something goes, `src/game/speedunits.js`
  (`GG.SpeedUnits`, on `GG.pickTable` with its usual answers and buttons,
  save key, card and screen `speedunits`, ids `vs-`), at the 336th table
  slot, on the rules of all 14, west of the house at -3760,440 in the
  badlands, about 3,790 px away. Three cards for each of four: the knot
  (one nautical mile an hour, exactly 1.852 km an hour; the unit for speed
  at sea and in the air, and for wind; named after the ties along the rope
  of a chip log, which sailors let run out behind the ship and counted
  while a little sand-glass ran), miles per hour (the unit on speed limit
  signs in the United Kingdom and the United States, on the railways of
  the United States, Canada and Ireland, and for how fast a ball is
  bowled, served or pitched in some countries), kilometres per hour (the
  unit on speed limit signs in Sweden, Finland, Norway, Mexico and many
  more; 3.6 of them make one metre per second; a European rule of 1975
  says speedometers must show km/h, written the same way in every
  language) and the Mach number (how many times faster than sound
  something goes; named in 1929 after the Austrian scientist Ernst Mach;
  sound goes faster in warmer air). The pictures share a ship under sail,
  a rope with its ties and its little board, a sand-glass, a passenger
  plane, round and tall speed limit signs, a speedometer, a road, a car, a
  train, a cricket ball, pine trees, a thermometer and the sun (`ship`,
  `rope`, `glass`, `plane`, `limitSign`, `usSign`, `dial`, `road`, `car`,
  `train`, `ball`, `pine`, `thermo`, `sun`). The board is four little
  windows, and the card's one lights up in gold and comes to life
  (`GG.SpeedUnits.beat(t)`): ties in a rope run out behind a ship while a
  little sand-glass empties; a car drives past a 30 sign; a speedometer's
  needle climbs, holds and drops back (`GG.SpeedUnits.needle(f)`); and a
  plane flies faster than the rings of its sound can spread, so they fall
  behind it (`GG.SpeedUnits.planeAt(f)`). Eight questions, one a day, and
  twelve facts in the notebook under Shapes and measures. Facts from
  Wikipedia on the knot, miles per hour, kilometres per hour and the Mach
  number. Test: `tests27900/speedunits.js` (outside the repo).
* **A thaumatrope for your home (v1.408.1)** - after the spinning things
  board, a thaumatrope in Things (`thaumatrope`, for the floor): a little
  card disc on two strings, strung between two wooden posts, with a bare
  tree painted on one side and its leaves on the other. The strings twist
  and untwist, so the disc twirls one way, slows, stops facing out and
  twirls back, once every 6 seconds; while it spins fast the two pictures
  blend into one, a tree in full leaf, and as it slows the other side
  shows through less and less. The stand, the posts and the strings are
  painted once (`ITEM.thaumatrope`); the disc, its pictures
  (`GG.HomeArt.thaumatropeTree`, `GG.HomeArt.thaumatropeLeaves`) and the
  little turns running along the strings are drawn live
  (`GG.HomeArt.thaumatropeLive`), as `GG.HomeArt.thaumatropeAt(t)` says.
  From Wikipedia on the thaumatrope (an optical toy introduced in 1825: a
  small illustrated disc on strings, and when the strings are twirled
  quickly between the fingers, the pictures on either side appear to blend
  into one image; one classic pair is a bare tree on one side and its
  leaves on the other; the first commercial version was published in
  London in 1825; the name translates roughly as wonder turner, from Greek
  words for wonder and turn). What's new keeps only the names of 1.406.0
  and 1.406.1 (their lines are in `HISTORY.md`). Test:
  `tests27880/thaumatrope.js` (outside the repo).
* **Spinning top, yo-yo, diabolo or gyroscope? (v1.408)** - a spinning
  things board, four toys and tools that keep going by spinning,
  `src/game/spintoys.js` (`GG.SpinToys`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `spintoys`, ids `vr-`),
  at the 335th table slot, on the rules of all 14, west of the house at
  -3520,-1240 in the badlands, about 3,730 px away. Three cards for each
  of four: the spinning top (it balances on its tip because of the
  gyroscopic effect; tops are the oldest known toys, found on every
  inhabited continent, with clay ones from Mesopotamia about 5,000 years
  old; a well-thrown gasing can spin for two hours; small ones are twirled
  by the fingers), the yo-yo (an axle joined to two disks, with a string
  round the axle; played with since at least 440 BC; its name probably
  comes from Ilocano, a language of the Philippines; spinning at the
  bottom of its string is called sleeping), the diabolo (an axle with two
  cups, spun on a string tied to two hand sticks; experts throw it fifty
  or sixty feet up and catch it again; some whistle as they spin) and the
  gyroscope (a spinning wheel whose axis can point any way; Foucault named
  it in 1852; tiny ones are in smartphones, and they help the Hubble Space
  Telescope keep track of where it points). The pictures share a spinning
  top with turning stripes, a yo-yo, a diabolo, hand sticks with their
  string, a gyroscope on its stand and a wooden table top (`top`, `yoyo`,
  `diabolo`, `sticks`, `gyro`, `grain`). The board is four little windows,
  and the card's one lights up in gold and comes to life
  (`GG.SpinToys.beat(t)`): a top spins on its tip, wobbling a little near
  the end; a yo-yo runs down its string, sleeps and climbs back
  (`GG.SpinToys.yoDrop(f)`); a diabolo is tossed up from its string and
  caught again (`GG.SpinToys.diaUp(f)`); and a gyroscope spins on its
  stand while its axle turns slowly round. Eight questions, one a day, and
  twelve facts in the notebook under Forces and magnets. Facts from
  Wikipedia on the spinning top, the yo-yo, the diabolo and the gyroscope.
  Test: `tests27860/spintoys.js` (outside the repo).
* **A music box for your home (v1.407.1)** - after the world instruments
  board, a music box in Things (`musicbox`, for the floor): a little
  wooden box with its lid open, where a brass cylinder turns once every 8
  seconds and the little pins on it pluck the teeth of a steel comb, one
  after another, so a 16-note tune plays over and over; each tooth quivers
  as it is plucked, and a little note floats up from it. The box, its lid
  and the comb's base are painted once (`ITEM.musicbox`); the pins, the
  teeth and the notes are drawn live (`GG.HomeArt.musicBoxLive`), as
  `GG.HomeArt.musicBoxAt(t)` says, with each tooth where
  `GG.HomeArt.musicBoxTooth(i)` puts it. From Wikipedia on the music box
  (an automatic musical instrument in a box that makes its notes with pins
  on a revolving cylinder or disc, which pluck the tuned teeth of a steel
  comb; spring-wound and driven; in 1796 Antoine Favre-Salomon, a
  clockmaker from Geneva, replaced a stack of bells with a comb of
  pre-tuned metal notes). What's new keeps only the names of 1.405.0 and
  1.405.1 (their lines are in `HISTORY.md`). Test:
  `tests27840/musicbox.js` (outside the repo).
* **Sitar, didgeridoo, bagpipes or steelpan? (v1.407)** - a world
  instruments board, four instruments from around the world,
  `src/game/worldinstruments.js` (`GG.WorldInstruments`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen
  `worldinstruments`, ids `vp-`), at the 334th table slot, on the rules of
  all 14, north-west of the house at -3080,-2080 in the tundra, about
  3,720 px away. Three cards for each of four: the sitar (from the Indian
  subcontinent, with 18 to 21 strings, only 6 or 7 of them plucked, the
  rest ringing along in sympathy; its body is a calabash gourd; George
  Harrison played it on Beatles songs, and Ravi Shankar made it known
  round the world), the didgeridoo (a wooden tube 1 to 3 m long, like a
  straight trumpet, made by Aboriginal peoples of northern Australia at
  least 1,000 years ago; good players use circular breathing, breathing in
  through the nose while pushing out air kept in their cheeks), bagpipes
  (a bag keeps air flowing to the pipes; the chanter plays the tune and
  the drones each sound one steady note; the Great Highland bagpipe of
  Scotland is well known, but they are played across Europe, North Africa
  and West Asia) and the steelpan (made from steel oil drums since about
  1947 in Trinidad and Tobago, its national instrument since 1992; the
  bigger a note's patch, the lower its note). The pictures share a sitar,
  a didgeridoo, waves of sound, a set of bagpipes with a tartan bag and
  its drones tied with a tasselled cord, a steelpan, a pan stick, an oil
  drum, hills and a little musical note (`sitar`, `didge`, `rings`,
  `bagpipes`, `steelpan`, `stick`, `drum`, `hills`, `note`). The board is
  four little windows, and the card's one lights up in gold and comes to
  life (`GG.WorldInstruments.beat(t)`, `GG.WorldInstruments.swell(t)`): a
  pick plucks a sitar's string and the strings under it ring along; sound
  rolls steadily out of a didgeridoo; a bagpipe's bag fills with air and
  its drones sound; and sticks strike a steelpan's notes in turn
  (`GG.WorldInstruments.panNote(f)`). Eight questions, one a day, and
  twelve facts in the notebook under Light and sound. Facts from Wikipedia
  on the sitar, the didgeridoo, circular breathing, bagpipes and the
  steelpan. Test: `tests27820/worldinstruments.js` (outside the repo).
* **A bamboo water fountain for your home (v1.406.1)** - after the plant
  materials board, a bamboo water fountain in Things (`bamboofount`, for
  the floor), of a kind used in Japanese gardens: a thin trickle of water
  runs from a little bamboo spout into the open end of a bamboo tube,
  which rests on a pivot with its closed end down on a stone; as it fills,
  it tips, pours its water into a stone basin and swings back to strike
  the stone with a clack, once every 6 seconds. The basin, the stone, the
  posts and the spout are painted once (`ITEM.bamboofount`); the tube, the
  water and the clack are drawn live (`GG.HomeArt.bambooFountLive`), where
  `GG.HomeArt.bambooFountAt(t)` and `GG.HomeArt.bambooFountEnds(a)` put
  them. From Wikipedia on the shishi-odoshi (a type of water fountain used
  in Japanese gardens, a segmented tube, usually of bamboo, pivoted to one
  side of its balance point; when it fills, it tips and the water pours
  out, then its heavier end falls back against a rock, making a sharp
  sound) and on bamboo (its stems are usually hollow between their
  joints). What's new keeps only the names of 1.404.0 and 1.404.1 (their
  lines are in `HISTORY.md`). Test: `tests27800/bamboofount.js` (outside
  the repo).
* **Cork, rubber, paper or bamboo? (v1.406)** - a plant materials board,
  four useful materials that come from plants,
  `src/game/plantmaterials.js` (`GG.PlantMaterials`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen
  `plantmaterials`, ids `vm-`), at the 333rd table slot, on the rules of
  all 14, north-west of the house at -3400,-1480 in the badlands, about
  3,710 px away. Three cards for each of four: cork (the thick outer bark
  of the cork oak, taken off every nine years or so once the tree is about
  25 years old, without harming it, as the bark grows back; about half the
  world's cork comes from Portugal; it is an essential part of a badminton
  shuttlecock), rubber (natural rubber, mostly from the latex of the Para
  rubber tree; people in Mesoamerica made balls of it as early as 1600 BC;
  in 1770 Joseph Priestley wrote that it was excellent for wiping pencil
  marks off paper; in 1858 Hymen Lipman got the first patent for fixing a
  rubber to a pencil's end), paper (a thin sheet of matted fibres, drained
  on a wire mesh, pressed and dried; in AD 105 Cai Lun made it from tree
  bark, hemp, old rags and fishing nets; its name comes from papyrus) and
  bamboo (in the grass family; some kinds grow 91 cm in a day; still used
  as scaffolding for skyscrapers in Hong Kong; many kinds flower only
  every 65 or 120 years). The pictures share a cork, a cork oak with its
  lower bark taken off, curved pieces of cork bark, a shuttlecock, a
  rubber, a pencil, a pencil line, a ball, a sheet, a wire mesh in its
  frame, a papyrus plant, bamboo stems and leaves and a sun (`cork`,
  `oak`, `slab`, `shuttle`, `eraser`, `pencil`, `scribble`, `ball`,
  `sheet`, `mesh`, `papyrusPlant`, `culm`, `leaf`, `sun`). The board is
  four little windows, and the card's one lights up in gold and comes to
  life (`GG.PlantMaterials.beat(t)`, `GG.PlantMaterials.swell(t)`): a cork
  drops into water and bobs up to float (`GG.PlantMaterials.corkY(f)`); a
  rubber rubs out a pencil line; a wire mesh lifts out of a tub of water
  with a new sheet of paper on it; and a bamboo shoot grows tall while the
  sun crosses the sky. Eight questions, one a day, and twelve facts in the
  notebook under Materials. Facts from Wikipedia on cork (material),
  Quercus suber, natural rubber, the eraser, paper, Cai Lun, papyrus and
  bamboo. Test: `tests27780/plantmaterials.js` (outside the repo).
* **Ice spikes in the bird bath (v1.405.1)** - after the ice shapes board,
  on about one frozen winter morning in four an ice spike stands up out of
  the ice in the bird bath in Bird Town, like an icicle upside down, where
  it stands, how tall it is and how far it leans the same all day and
  different from day to day (`GG.WinterBath.spikeOf(p)`, drawn by
  `GG.WinterBath.drawSpike`); the first time she comes within 150 px of
  one, a card tells her how it grew, for 1 sparkle
  (`GG.WinterBath.spikeHint`, saved as `Save.data.bath.spikeSeen`). Giving
  the birds fresh water lifts it out with the rest of the ice. From
  Wikipedia on ice spikes (they tend to form in containers such as bird
  baths; the surface freezes over except for a small hole, the freezing
  water below pushes the rest up through it, its edge freezes while its
  middle stays liquid, and layer on layer a tube of ice grows upwards;
  they have been reported as a rare natural phenomenon for decades).
  What's new keeps only the names of 1.403.0 and 1.403.1 (their lines are
  in `HISTORY.md`). Test: `tests27760/icespike.js` (outside the repo).
* **Needle ice, hair ice, ice spike or frost flower? (v1.405)** - an ice
  shapes board, four surprising shapes that ice can grow into,
  `src/game/iceshapes.js` (`GG.IceShapes`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `iceshapes`, ids
  `vj-`), at the 332nd table slot, on the rules of all 14, west of the
  house at -3640,-680 in the badlands, about 3,700 px away. Three cards
  for each of four: needle ice (columns of ice that grow from water in the
  ground when the soil is above freezing but the air is below; they lift a
  thin crust of frozen soil on top; called shimobashira, frost pillars, in
  Japan), hair ice (fine, silky strands on damp old wood from broadleaf
  trees, about 0.02 mm thick and up to 20 cm long; Alfred Wegener wrote
  about it in 1918, and in 2015 scientists found a fungus in the wood is
  the key to it), ice spikes (often like an icicle upside down, in bird
  baths, pets' water bowls and freezer trays of distilled water, as water
  is pushed up through a hole in the frozen surface and freezes round its
  edge; in 1963 a man saw spikes 1.5 m high all over Lake Erie) and frost
  flowers (thin layers of ice pushed out of the stems of plants such as
  frostweed in autumn or early winter; the ribbon kinds are called rabbit
  ice; they melt in sunlight, so they are seen early in the morning or in
  shade). The pictures share columns of needle ice with their lifted
  crust, a log, tufts of ice hairs, a bird bath, a spike of ice, a plant
  stem, a curling ribbon of ice, a robin and a rabbit (`needles`, `log`,
  `hairs`, `birdbath`, `spike`, `stem`, `ribbon`, `bird`, `rabbit`). The
  board is four little windows, and the card's one lights up in gold and
  comes to life, each growing as far as `GG.IceShapes.grown(k, f)` says
  (`GG.IceShapes.beat(t)`, `GG.IceShapes.swell(t)`): columns of ice grow
  out of the ground and lift the soil on top of them; fine hairs of ice
  grow out of a damp log; a spike of ice grows up out of a frozen bird
  bath; and ribbons of ice curl out of a plant's stem. Eight questions,
  one a day, and twelve facts in the notebook under Weather and ice. Facts
  from Wikipedia on needle ice, hair ice, ice spikes and frost flowers.
  Test: `tests27740/iceshapes.js` (outside the repo).
* **A magnetic field tray for your home (v1.404.1)** - after the mineral
  powers board, a magnetic field tray in Things (`magnettray`, for the
  floor): a little wooden table with a tray on it, where iron filings lie
  in curving lines round a bar magnet, its north end red and its south end
  grey-blue, and a little brass compass goes slowly round the magnet, once
  every 20 seconds, its needle turning to point along the lines. The field
  is worked out as from two poles at the magnet's ends
  (`GG.HomeArt.magnetField(u, v)`), on the tray's own flat grid, drawn
  squashed as seen from above; the filings are short dashes along it, and
  the compass's needle points along it where the compass is
  (`GG.HomeArt.magnetTrayAt(t)`). The table, tray, filings and magnet are
  painted once (`ITEM.magnettray` in `src/render/homeart.js`); the compass
  is drawn live (`GG.HomeArt.magnetTrayLive`). From Wikipedia on iron
  filings (very small pieces of iron, often used to show the direction of
  a magnetic field, as the field makes each one a tiny bar magnet, so they
  form chains along it) and on field lines (iron filings in a magnetic
  field form lines that match its field lines; compass needles point in
  the direction of the local magnetic field, towards a magnet's south pole
  and away from its north pole). What's new keeps only the names of
  1.402.0 and 1.402.1 (their lines are in `HISTORY.md`). Test:
  `tests27720/magnettray.js` (outside the repo).
* **Magnetite, fluorite, ulexite or tourmaline? (v1.404)** - a mineral
  powers board, four minerals that do surprising things,
  `src/game/mineralpowers.js` (`GG.MineralPowers`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen
  `mineralpowers`, ids `vi-`), at the 331st table slot, on the rules of
  all 14, west of the house at -3560,-840 in the badlands, about 3,660 px
  away. Three cards for each of four: magnetite (the most magnetic mineral
  found in nature; pieces of it that are magnets, lodestones, hung so they
  could turn, were the first magnetic compasses; lodestone meant leading
  stone in Middle English; the leading theory is that lightning turns them
  into magnets), fluorite (called the most colourful mineral in the world;
  George Gabriel Stokes named fluorescence after it in 1852; Blue John,
  from caves in Derbyshire), ulexite (its fibres act like optical fibres,
  so a piece cut across them shows a picture of whatever is under it, and
  it is called TV rock; it forms small rounded masses like cotton balls;
  mined mostly at Boron, in California) and tourmaline (the only common
  mineral with three-sided crystals; warmed or cooled, it becomes
  electrically charged, and Linnaeus called it the electric stone in 1747;
  its crystals are often two colours or more). The pictures share a black
  lodestone, a little iron clip, a cube of fluorite, a long three-sided
  crystal, a block of ulexite with its fibres, a star and a soft glow
  (`lodestone`, `clip`, `cube`, `prism`, `ulexBlock`, `star`, `halo`). The
  board is four little windows, and the card's one lights up in gold and
  comes to life (`GG.MineralPowers.beat(t)`, `GG.MineralPowers.swell(t)`):
  little iron clips slide over to a black lodestone and hold on
  (`GG.MineralPowers.clipAt(i, f)`); an ultraviolet lamp comes on and a
  fluorite crystal glows blue; a block of ulexite slides over a star, and
  the star shows on its top; and a tourmaline crystal warms in the sun as
  tiny scraps jump up to it (`GG.MineralPowers.hopAt(i, f)`). Eight
  questions, one a day, and twelve facts in the notebook under Rocks and
  the Earth. Facts from Wikipedia on magnetite, lodestone, fluorite,
  ulexite, tourmaline and pyroelectricity. Test:
  `tests27700/mineralpowers.js` (outside the repo).
* **An amethyst geode for your home (v1.403.1)** - after the famous caves
  board, an amethyst geode in Things (`geode`, for the floor): half of a
  round rock on a little wooden stand, which turns slowly round, once
  every 16 seconds, showing its rough outside and then its cut face: a
  pale band of agate, then purple crystals pointing in to a dark, uneven
  hollow, with sparkles twinkling on them while the face looks out. Its
  flat face is drawn as an ellipse that narrows as it turns away, and its
  round back as half a circle on the far side (`A.geodeAt(t)`). The stand
  is painted once (`ITEM.geode` in `src/render/homeart.js`); the half-rock
  is drawn live (`GG.HomeArt.geodeLive`). From Wikipedia on geodes
  (hollow, roughly round rocks in which masses of mineral matter, which
  may include crystals, are kept; they can form in gas bubbles in igneous
  rocks, as mineral-rich water slowly leaves crystals in the hole; many
  hold banded agate; their quartz may be purple, as amethyst; the word
  comes from the Ancient Greek for earthlike). What's new keeps only the
  names of 1.401.0 and 1.401.1 (their lines are in `HISTORY.md`). Test:
  `tests27680/geode.js` (outside the repo).
* **Mammoth, Son Doong, Lascaux or Eisriesenwelt? (v1.403)** - a famous
  caves board, four of the most famous caves in the world,
  `src/game/famouscaves.js` (`GG.FamousCaves`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `famouscaves`, ids
  `vh-`), at the 330th table slot, on the rules of all 14, west of the
  house at -3600,640 in the badlands, about 3,660 px away. Three cards for
  each of four: Mammoth Cave (in Kentucky; more than 686 km of its
  passages mapped, the longest known cave system; named for its wide, long
  passages, not for woolly mammoths; two kinds of eyeless cavefish; a
  national park since 1941), Son Doong (in Vietnam, near the border with
  Laos; the largest known cave passage by volume; Ho Khanh found its
  entrance on 10 December 1990; trees grow where dolines let sunlight in;
  cave pearls as big as baseballs behind the Great Wall of Vietnam, a
  flowstone wall 60 m high), Lascaux (near Montignac, in south-west
  France; more than 600 paintings, 364 of them horses, in red, yellow and
  black from minerals such as ochre and hematite, about 17,000 to 22,000
  years old; Marcel Ravidat found its entrance on 12 September 1940, and
  his dog was called Robot) and Eisriesenwelt (in Austria, near Werfen;
  German for World of the Ice Giants; the largest ice cave in the world,
  more than 42 km long, with only its first kilometre covered in ice; cold
  winter winds freeze the melted snow that trickles in). The pictures
  share a tree, a tiny explorer with a lamp, a cave-painting horse, an
  icicle and a blobby cave outline (`tree`, `explorer`, `horse`, `icicle`,
  `blob`). The board is four little windows, and the card's one lights up
  in gold and comes to life (`GG.FamousCaves.beat(t)`,
  `GG.FamousCaves.swell(t)`): a lamp goes along a long winding passage,
  mapping it in gold as it goes (`GG.FamousCaves.along(f)`); trees grow in
  a sunbeam falling through a hole in a cave's roof; a horse is painted on
  a cave wall by a flickering lamp; and icicles grow as cold wind blows
  into an ice cave. Eight questions, one a day, and twelve facts in the
  notebook under Landscapes. Facts from Wikipedia on Mammoth Cave National
  Park, Hang Son Doong, Lascaux and Eisriesenwelt. Test:
  `tests27660/famouscaves.js` (outside the repo).
* **Glow-in-the-dark stars for your home (v1.402.1)** - after the
  astronomers board, glow-in-the-dark stars in Things (`glowstars`, for
  the wall): six stars and a crescent moon stuck straight on to the wall.
  By day they look pale yellow-green; at night, whenever the garden is
  dark (`GG.Time.isDark`), they glow green, brightest at dusk after a day
  of light and fading slowly through the night, still glowing a little by
  morning (`A.glowStarsLevel(mins)`). The stickers are painted once
  (`ITEM.glowstars` in `src/render/homeart.js`); their glow is drawn over
  the room's night tint (`GG.HomeArt.glowStarsGlow`, from
  `GG.House.drawGlows`). From Wikipedia on phosphorescence (a
  phosphorescent material does not give out straight away the light it
  takes in, but over a much longer time; everyday ones include
  glow-in-the-dark toys, stickers, paint and clock dials; they glow after
  being charged by a bright light; strontium aluminate is far brighter and
  glows much longer than zinc sulfide; the word comes from the Greek for
  light). What's new keeps only the names of 1.400.0 and 1.400.1 (their
  lines are in `HISTORY.md`). Test: `tests27640/glowstars.js` (outside the
  repo).
* **Copernicus, Kepler, Herschel or Leavitt? (v1.402)** - an astronomers
  board, four people who worked out how the sky works,
  `src/game/astronomers.js` (`GG.Astronomers`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `astronomers`, ids
  `vg-`), at the 329th table slot, on the rules of all 14, west of the
  house at -3600,400 in the badlands, about 3,620 px away. Three cards for
  each of four: Nicolaus Copernicus (born in 1473 in Thorn, in the Kingdom
  of Poland; he put the Sun in the middle, with the Earth and the other
  planets going round it, and said the Earth turns on its axis once a day;
  his book On the Revolutions of the Heavenly Spheres came out in 1543;
  element 112, copernicium, was named after him on his birthday in 2010),
  Johannes Kepler (born in 1571 in Weil der Stadt; each planet moves in an
  ellipse with the Sun at one focus, sweeping out equal areas in equal
  times; in 1611 he first described the six-sided shape of snowflakes; his
  story Somnium, The Dream, tells of a trip to the Moon; a space telescope
  named after him went up in 2009), William Herschel (born in Hanover in
  1738; a musician who wrote 24 symphonies; on 13 March 1781, at his house
  in Bath, he found Uranus, which he first thought a comet; he made more
  than 400 mirrors for telescopes) and Henrietta Swan Leavitt (born in
  1868 in Lancaster, Massachusetts; one of the computers at Harvard
  College Observatory; she found 1,777 variable stars, and that the
  brighter a Cepheid is the longer it takes to brighten and fade, which
  let astronomers measure the distance to other galaxies; Edwin Hubble
  used it). The pictures share a night sky, the Sun, the Earth, planets,
  stars, a snowflake, a galaxy and a telescope (`sky`, `sun`, `earth`,
  `planet`, `twinkle`, `snowflake`, `galaxy`, `telescope`). The board is
  four little windows, and the card's one lights up in gold and comes to
  life (`GG.Astronomers.beat(t)`, `GG.Astronomers.swell(t)`): the planets
  go round the Sun in the middle; a planet goes round an ellipse, its
  place worked out from Kepler's own equation
  (`GG.Astronomers.keplerAt(t)`), so it speeds up near the Sun, with the
  area it sweeps out in gold; a telescope finds a new blue-green planet
  among the stars; and a star brightens quickly and fades slowly while its
  brightness is drawn as a wave (`GG.Astronomers.cepheid(t)`). Eight
  questions, one a day, and twelve facts in the notebook under Space.
  Facts from Wikipedia on Nicolaus Copernicus, copernicium, Johannes
  Kepler, Somnium (novel), the Kepler space telescope, William Herschel
  and Henrietta Swan Leavitt. Test: `tests27620/astronomers.js` (outside
  the repo).
* **A drawing pantograph for your home (v1.401.1)** - after the drawing
  tools board, a drawing pantograph in Things (`pantograph`, for the
  wall): a little drawing board with four wooden bars joined in a
  parallelogram and pinned at one corner. Its pointer traces a small star,
  heart, house or flower in turn, and its pencil, always twice as far from
  the pin as the pointer and in the same direction, draws the same shape
  twice the size; each copy fades before the next. The board, paper and
  pin are painted once (`ITEM.pantograph` in `src/render/homeart.js`); the
  bars, the pointer, the pencil and the drawing are drawn live
  (`GG.HomeArt.pantographLive`, from `pantographAt(t)`, whose bars come
  from `pntBars`). From Wikipedia on the pantograph (a linkage based on
  parallelograms, in which one pen tracing a picture makes a second pen
  move the same way; it was first used for copying and scaling line
  drawings; in 1603 Christoph Scheiner used one to copy and scale
  diagrams; its name comes from the Greek for all and to write). What's
  new keeps only the names of 1.399.0 and 1.399.1 (their lines are in
  `HISTORY.md`). Test: `tests27600/pantograph.js` (outside the repo).
* **Ruler, protractor, compasses or set square? (v1.401)** - a drawing
  tools board, four tools for measuring and drawing shapes,
  `src/game/drawtools.js` (`GG.DrawTools`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `drawtools`, ids
  `vf-`), at the 328th table slot, on the rules of all 14, west of the
  house at -3440,-1000 in the badlands, about 3,580 px away. Three cards
  for each of four: the ruler (it measures lengths and helps draw straight
  lines; the usual one is about 30 cm long; one found at Mohenjo-daro, in
  the Indus Valley, is marked in steps of 33.5 mm; Anton Ullrich invented
  the folding ruler in 1851), the protractor (it measures angles, in
  degrees; many are a half-circle of clear plastic marked to 180 degrees,
  some a full circle marked to 360; military ones are made to lie on top
  of detailed maps), the pair of compasses (two legs joined by a hinge,
  one with a spike and the other holding a pencil, for circles and arcs;
  opening the legs changes the circle's size; with a straight edge it is
  used to construct shapes in geometry, as Euclid did in his Elements) and
  the set square (a triangle for drawing at a right angle or another set
  angle; one usual kind has corners of 45, 45 and 90 degrees and the other
  30, 60 and 90; the simplest is clear plastic with its middle cut out; in
  American English it is called a triangle). The pictures share one ruler,
  protractor, pair of compasses, set square and pencil (`ruler`,
  `protractor`, `compasses`, `setSquare`, `pencil`), on squared paper
  (`paper`). The board is four little windows, and the card's one lights
  up in gold and comes to life (`GG.DrawTools.beat(t)`,
  `GG.DrawTools.swell(t)`): a pencil draws a straight line along a ruler,
  a protractor's pointer sweeps round and its angle is marked, a pair of
  compasses draws a circle round its spike, and a pencil draws a line
  straight up along a set square standing on a straight edge. Eight
  questions, one a day, and twelve facts in the notebook under Shapes and
  measures. Facts from Wikipedia on the ruler, the protractor, the compass
  (drawing tool) and the set square. Test: `tests27580/drawtools.js`
  (outside the repo).
* **A wave bottle for your home (v1.400.1)** - after the ocean currents
  board, a wave bottle in Things (`wavebottle`, for the floor): a glass
  bottle lying on a little wooden rocker, half blue water and half clear
  oil. The rocker rocks gently from side to side, and the water rolls from
  end to end under the oil, like a wave, its line keeping nearly level and
  lagging a little behind the bottle. The water line's height is worked
  out each moment from the bottle's own shape (its round end, straight
  part, shoulder and neck, `wvbHalf`), so that there is always the same
  amount of water. The shadow is painted once (`ITEM.wavebottle` in
  `src/render/homeart.js`); the rocker, the bottle and what is inside are
  drawn live (`GG.HomeArt.waveBottleLive`, from `waveBottleAt(t)`). From
  Wikipedia on miscibility (oil is not soluble in water, so the two are
  immiscible) and on decantation (immiscible liquids with different
  densities can be separated; when oil and water stand in a beaker, the
  oil layer floats on top of the water layer). What's new keeps only the
  names of 1.398.0 and 1.398.1 (their lines are in `HISTORY.md`). Test:
  `tests27560/wavebottle.js` (outside the repo).
* **Gulf Stream, Kuroshio, Humboldt or Circumpolar? (v1.400)** - an ocean
  currents board, four of the great currents of the sea,
  `src/game/oceancurrents.js` (`GG.OceanCurrents`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen
  `oceancurrents`, ids `ve-`), at the 327th table slot, on the rules of
  all 14, north-west of the house at -2920,-2000 in the tundra, about
  3,540 px away. Three cards for each of four: the Gulf Stream (a warm,
  swift current of the Atlantic; it starts in the Gulf of Mexico and flows
  out through the Straits of Florida; Benjamin Franklin's chart of it was
  printed in London in 1769; it makes Western and Northern Europe warmer
  and milder than they would otherwise be), the Kuroshio (a warm current
  flowing north on the west side of the North Pacific, then along the
  southern edge of Japan; named the Black Current for the deep blue look
  of its waters; the Pacific's version of the Gulf Stream), the Humboldt
  Current (cold and low in salt, flowing north along the west coast of
  South America; named after Alexander von Humboldt, who reported
  measuring it in his book Cosmos in 1846; largely why the Atacama Desert
  is so dry) and the Antarctic Circumpolar Current (it flows from west to
  east right round Antarctica; at the Drake Passage it carries about 135
  times as much water as all the world's rivers; it joins the Atlantic,
  Pacific and Indian Oceans). The pictures share three little maps, of
  Florida, Japan and the west coast of South America, and Antarctica from
  above (`FLORIDA`, `japan`, `southAm`, `antarctica`), with broad arrows
  for the currents (`current`, `ringArrows`). The board is four little
  maps, and the card's one lights up in gold and its water flows along it
  (`flow`, from `GG.OceanCurrents.beat(t)`): round the tip of Florida and
  up the coast, along the islands of Japan, north up the coast of South
  America, and clockwise right round Antarctica, as seen from above the
  South Pole. Eight questions, one a day, and twelve facts in the notebook
  under Rivers and oceans. Facts from Wikipedia on the Gulf Stream, the
  Kuroshio Current, the Humboldt Current and the Antarctic Circumpolar
  Current. Test: `tests27540/oceancurrents.js` (outside the repo).
* **A record player for your home (v1.399.1)** - after the electric music
  board, a record player in Things (`recordplayer`, for the floor): a
  wooden box with a speaker in front, its record turning clockwise at 33
  and a third turns a minute. Its arm lifts, swings over to the outside
  edge and goes down, plays its way in towards the middle while little
  notes float up above it, then lifts and swings back to its rest, and the
  record slows to a stop. The box, platter and record are painted once
  (`ITEM.recordplayer` in `src/render/homeart.js`); the label, the arm and
  the notes are drawn live (`GG.HomeArt.recordPlayerLive`, from
  `recordPlayerAt(t)`, which also counts the record's turns on from round
  to round). From Wikipedia on the phonograph (invented in 1877 by Thomas
  Edison; a playback stylus traces the groove and is vibrated by it; Emile
  Berliner moved from cylinders to flat discs in the 1890s) and the
  phonograph record (12-inch discs played at 33 and a third rpm and 7-inch
  ones at 45; the groove usually starts near the outside edge and ends
  near the centre). What's new keeps only the names of 1.397.0 and 1.397.1
  (their lines are in `HISTORY.md`). Test: `tests27520/recordplayer.js`
  (outside the repo).
* **Guitar, theremin, synthesiser or organ? (v1.399)** - an electric music
  board, four instruments that use electricity, `src/game/elecmusic.js`
  (`GG.ElecMusic`, on `GG.pickTable` with its usual answers and buttons,
  save key, card and screen `elecmusic`, ids `vd-`), at the 326th table
  slot, on the rules of all 14, west of the house at -3480,-520 in the
  badlands, about 3,520 px away. Three cards for each of four: the
  electric guitar (its pickups are magnets wound with coils of very fine
  wire, which turn the strings' vibrations into electric signals; the most
  common kind has six strings; Les Paul built one with a solid body in
  1940), the theremin (played without being touched; one antenna sets the
  pitch and the other the volume; invented in October 1920 and named after
  its inventor), the synthesiser (Robert Moog's was first sold in 1964; it
  can imitate violins and horns; its oscillators make waves, and its
  filters cut or boost some of their frequencies) and the Hammond organ
  (until 1975 its sound came from metal tonewheels turning near pickups;
  it was first sold to churches, costing less than a pipe organ; around
  two million have been made since 1935). The pictures share one guitar,
  theremin, synthesiser, organ, tonewheel and speaker (`guitar`,
  `theremin`, `synth`, `organ`, `tonewheel`, `speaker`). The board is four
  little windows, and the card's one lights up in gold and comes to life
  (`GG.ElecMusic.beat(t)`, `GG.ElecMusic.swell(t)`): a plucked string
  sounds through a speaker, a hand comes closer to a theremin's pitch
  antenna and its wave gets closer together, a synthesiser's sharp wave
  comes out of its filter smooth, and an organ's tonewheels turn as its
  drawbars slide out. Eight questions, one a day, and twelve facts in the
  notebook under Electricity. Facts from Wikipedia on the electric guitar,
  the theremin, the synthesizer and the Hammond organ. Test:
  `tests27500/elecmusic.js` (outside the repo).
* **A top bun for your character (v1.398.1)** - after the hair and nails
  board, a new hairstyle in My character, under Hair, for anyone
  (`topbun`, in `GG.LOOKS.HAIRS` right after Afro): the hair wound into a
  bun on top of the head, with a hair tie at its base in the accessory
  colour, like the ties on pigtails, buns and braids. It is drawn from the
  front, the side and behind (`STYLES.topbun` in
  `src/render/playerart.js`, on the back layer from the front and the
  side, so the hair on top covers its base, and over the hair from
  behind), with its parted fringe (`FRINGE.topbun`). From Wikipedia on the
  bun (the hair is pulled back from the face, twisted or plaited, and
  wrapped in a circular coil around itself, typically on top or at the
  back of the head; the chignon, a low bun at the nape of the neck, from
  the French for a bun, can be traced back to ancient Greece, where
  Athenian women commonly wore it). What's new keeps only the names of
  1.396.0 and 1.396.1 (their lines are in `HISTORY.md`). Test:
  `tests27480/topbun.js` (outside the repo).
* **Hair, nail, eyelash or eyebrow? (v1.398)** - a hair and nails board,
  four things that grow from your skin, `src/game/hairnails.js`
  (`GG.HairNails`, on `GG.pickTable` with its usual answers and buttons,
  save key, card and screen `hairnails`, ids `vc-`), at the 325th table
  slot, on the rules of all 14, south-west of the house at -3200,1440 on
  the savanna, about 3,510 px away. Three cards for each of four: the hair
  on your head (about 90,000 to 150,000 grow on a head; while it is
  growing, each gets about 1 cm longer a month, for three to five years;
  two pigments colour it), a nail (fingernails grow up to four times
  faster than toenails; the whitish crescent at its base is the lunula,
  from the Latin for little moon; it is flatter than a claw), an eyelash
  (90 to 160 along an upper eyelid; they grow to about a third of the
  width of the eye; a touch on one makes you blink) and an eyebrow (it
  helps keep sweat and rain out of the eyes; a quick lift, for about a
  fifth of a second, says hello to someone you know; lifted high, it shows
  surprise). The pictures share one face, one eye and one fingertip
  (`face`, `eye`, `finger`), so an eye can blink and a face can lift its
  eyebrows. The board is four little windows, and the card's one lights up
  in gold and comes to life (`GG.HairNails.beat(t)`,
  `GG.HairNails.swell(t)`): hair grows longer, a nail grows out from its
  base, a speck of dust touches an eye's lashes and it blinks, and a face
  flashes its eyebrows hello. Eight questions, one a day, and twelve facts
  in the notebook under Your body. Facts from Wikipedia on human hair
  growth, hair, nails, the lunula, eyelashes, eyebrows and the eyebrow
  flash. Test: `tests27460/hairnails.js` (outside the repo).
* **A sliding picture puzzle for your home (v1.397.1)** - after the
  puzzles board, a sliding picture puzzle for the cottage wall, in
  Decorate my home under Things (`slidepuzzle`, 25 sparkles, with a New
  label). Fifteen square tiles sit in a wooden frame four tiles wide and
  four high, with one space. One at a time, each tile next to the space
  slides into it, until the picture, a sunny garden, comes right; a shine
  crosses the picture, and the tiles are mixed up again, quicker, ready to
  start over (`GG.HomeArt.slidePuzzleAt(t)`, a round of
  `GG.HomeArt.slidePuzzleRound()` seconds; the moves are in
  `GG.HomeArt.SLIDEPUZZLE.moves`, and the tiles come back the way they
  went). From Wikipedia on the 15 puzzle (15 square tiles numbered 1 to 15
  in a frame four tiles high and four wide, with one place empty; a craze
  in the United States in 1880; half of all starting positions can never
  be solved) and on sliding puzzles (the pieces may show parts of a bigger
  picture, and slide flat rather than being lifted). The frame is painted
  once (`ITEM.slidepuzzle`), and the tiles are drawn live
  (`GG.HomeArt.slidePuzzleLive`, from the room's wall loop). What's new
  keeps only the names of 1.395.0 and 1.395.1 (their lines are in
  `HISTORY.md`). Test: `tests27440/slidepuzzle.js` (outside the repo).
* **Magic square, sudoku, tangram or jigsaw? (v1.397)** - a puzzles board,
  four famous kinds of puzzle, `src/game/puzzlekinds.js`
  (`GG.PuzzleKinds`, on `GG.pickTable` with its usual answers and buttons,
  save key, card and screen `puzzlekinds`, ids `vb-`), at the 324th table
  slot, on the rules of all 14, west of the house at -3280,1120 in the
  badlands, about 3,470 px away. Three cards for each of four: magic
  square (in the 3 by 3 Lo Shu square every row, column and diagonal adds
  up to 15; a story says its pattern was first seen on a turtle's shell,
  from the Lo River; an artist hid the year 1514 in the bottom row of the
  4 by 4 one in his picture), sudoku (first printed in 1979, in an
  American puzzle magazine, as Number Place; its Japanese name is short
  for the digits must be single; it needs at least 17 clues to have one
  answer), tangram (five of its seven pieces are triangles; its pieces can
  make only 13 convex shapes; probably invented in China in the late 1700s
  and carried to America and Europe by ship) and jigsaw (the first, made
  in London around 1760, were maps glued to wood and cut up country by
  country; the knobs are tabs and the gaps blanks; many have 500 or 1,000
  pieces). The numbers in its pictures are true ones: the Lo Shu square,
  the 4 by 4 square from 1514 (every line 34) and a solved sudoku. The
  board is four little windows, and the card's one lights up in gold and
  comes to life (`GG.PuzzleKinds.beat(t)`, `GG.PuzzleKinds.swell(t)`): the
  eight lines of the Lo Shu square light up in turn, a box of a sudoku
  fills with 1 to 9, the seven tans slide together into a square, and the
  last piece of a jigsaw drops into place. Eight questions, one a day, and
  twelve facts in the notebook under Numbers and data. Facts from
  Wikipedia on magic squares, sudoku, tangrams and jigsaw puzzles. Test:
  `tests27420/puzzlekinds.js` (outside the repo).
* **A toy carousel for your home (v1.396.1)** - after the horse family
  board, a toy carousel for the cottage floor, in Decorate my home under
  Things (`carousel`, 25 sparkles, with a New label). Its four horses go
  round on their poles under a red and white striped canopy, turning
  clockwise seen from above, and each rises and falls three times a turn,
  as if galloping (`GG.HomeArt.carouselAt(t)`, a turn of
  `GG.HomeArt.carouselRound()` seconds). The horses in front go right to
  left and face the way they go, and turn side on as they go round the
  ends. From Wikipedia on the carousel (a rotating circular platform with
  horses on posts that move up and down to imitate galloping; called a
  merry-go-round, and a galloper in British English; in the United Kingdom
  carousels usually turn clockwise; in 1880 Frederick Savage added gears
  and offset cranks so that the horses moved up and down). The platform is
  painted once (`ITEM.carousel`), and the horses, poles, middle column and
  canopy are drawn live (`GG.HomeArt.carouselLive`, from the room's
  `drawEntry`). What's new keeps only the names of 1.394.0 and 1.394.1
  (their lines are in `HISTORY.md`). Test: `tests27400/carousel.js`
  (outside the repo).
* **Horse, donkey, zebra or mule? (v1.396)** - a horse family board, four
  animals of the horse family, `src/game/horsefamily.js`
  (`GG.HorseFamily`, on `GG.pickTable` with its usual answers and buttons,
  save key, card and screen `horsefamily`, ids `va-`), at the 323rd table
  slot, on the rules of all 14, north-west of the house at -2760,-2080 on
  the tundra, about 3,460 px away. Three cards for each of four: horse (it
  moves in four natural ways, walk, trot, canter and gallop; its hooves
  are made of the same stuff as fingernails, and keep growing; its eyes
  are among the largest of any land animal), donkey (its bray can last
  about 20 seconds and be heard more than 3 km away; most have dark
  stripes on the back and shoulders that make a cross; it was first tamed
  in Africa some 5,000 to 7,000 years ago), zebra (its skin is black under
  its stripes; its foal is born brown and white; the plains zebra barks
  a-ha, a-ha) and mule (it has 63 chromosomes, 32 from its horse mother
  and 31 from its donkey father; with the parents the other way round the
  foal is a hinny; it is patient, hardy and sure-footed, and carries
  packs). All four are drawn by one function, with their own coats, ears,
  manes and tails. The board is four little windows, and the card's one
  lights up in gold and comes to life (`GG.HorseFamily.beat(t)`,
  `GG.HorseFamily.swell(t)`): a horse gallops, a donkey lifts its head and
  brays, a zebra runs with its foal, and a mule walks by with a pack.
  Eight questions, one a day, and twelve facts in the notebook under Kinds
  of animal. Facts from Wikipedia on horses, donkeys, zebras and mules.
  Test: `tests27380/horsefamily.js` (outside the repo).
* **A wind-up hedgehog for your home (v1.395.1)** - after the spiny animals
  board, a wind-up hedgehog toy on a little green mat for the cottage
  floor, in Decorate my home under Things (`windhog`, 25 sparkles, with a
  New label). Its brass key turns as it walks across the mat; then it
  rolls into a tight spiny ball, rolls back across the mat, uncurls, and
  its key is wound up again (`GG.HomeArt.windHogAt(t)`, a round of
  `GG.HomeArt.windHogRound()` seconds). From Wikipedia on the hedgehog (it
  rolls into a tight spiny ball, tucking in its furry face, feet and belly)
  and the wind-up toy (powered by a clockwork motor with a spring drive;
  European toy makers made the first wind-up tin toys in the late 1880s).
  The mat is painted once (`ITEM.windhog`), and the hedgehog is drawn live
  (`GG.HomeArt.windHogLive`, from the room's `drawEntry`). What's new keeps
  only the names of 1.393.0 and 1.393.1 (their lines are in `HISTORY.md`).
  Test: `tests27360/windhog.js` (outside the repo).
* **Hedgehog, porcupine, echidna or sea urchin? (v1.395)** - a spiny
  animals board, four animals of four different kinds that are all covered
  in spines, `src/game/spinyanimals.js` (`GG.SpinyAnimals`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `spinyanimals`, ids `uz-`), at the 322nd table slot, on the rules
  of all 14, west of the house at -3440,280 in the badlands, about 3,450
  px away. Three cards for each of four: hedgehog (its babies, hoglets,
  are born with their spines covered by a soft skin; its spines are hollow
  hairs that do not easily come out; its name came into use around 1450,
  as it is often found in hedgerows), porcupine (its name means thorn pig;
  the biggest kind is the third-largest rodent, after the capybara and the
  beaver; it cannot throw its quills), echidna (a mother lays one leathery
  egg straight into her pouch; the baby is a puggle; one in a zoo lived to
  50) and sea urchin (it walks on tube feet; urchin is an old word for a
  hedgehog; some red ones in Canada are about 200 years old). The board is
  four little windows, and the card's one lights up in gold and comes to
  life (`GG.SpinyAnimals.swell(t)`): a hedgehog rolls into a ball, a
  porcupine raises its quills, an echidna digs itself in, and a sea urchin
  walks along the sea floor (`GG.SpinyAnimals.beat(t)`). Eight questions,
  one a day, and twelve facts in the notebook under Animals. Facts from
  Wikipedia on hedgehogs, porcupines, echidnas and sea urchins. Test:
  `tests27340/spinyanimals.js` (outside the repo).
* **A walking spring toy for your home (v1.394.1)** - after the springs
  board, a little set of four wooden steps for the cottage floor, in
  Decorate my home under Things (`walkspring`, 25 sparkles, with a New
  label), with a soft, rainbow coil spring on the top step. The spring
  walks down the steps by itself, end over end, one step at a time: its
  top end swings over and lands on the step below, then the rest follows
  over, until it stands up again on the lower step
  (`GG.HomeArt.walkSpringEnds(x, y, t)` and `GG.HomeArt.walkSpringRings`).
  After three steps it rests at the bottom, fades away and stands again at
  the top (`GG.HomeArt.walkSpringAt(t)`, a round of
  `GG.HomeArt.walkSpringRound()` seconds). From Wikipedia on the Slinky (a
  helical spring toy, first shown at Gimbels department store in
  Philadelphia on 27 November 1945, when the first 400 sold within 90
  minutes; it descends end over end, as if walking down one step at a
  time). The steps are painted once (`ITEM.walkspring`), and the spring is
  drawn live (`GG.HomeArt.walkSpringLive`, from the room's `drawEntry`).
  What's new keeps only the names of 1.392.0 and 1.392.1 (their lines are
  in `HISTORY.md`). Test: `tests27320/walkspring.js` (outside the repo).
* **Compression, extension, torsion or leaf spring? (v1.394)** - a springs
  board, four kinds of spring, `src/game/springkinds.js`
  (`GG.SpringKinds`, on `GG.pickTable` with its usual answers and buttons,
  save key, card and screen `springkinds`, ids `uy-`), at the 321st table
  slot, on the rules of all 14, west of the house at -3200,-1280 in the badlands, about
  3,450 px away. Three cards for each of four: compression spring (made to
  get shorter when pushed, with wide gaps between its coils; squashed as you
  land on a pogo stick; a typical use is in car suspension), extension
  spring (made to get longer when pulled, its coils side by side until
  pulled, with a hook or loop at each end; round the edge of a trampoline,
  and across the back of a wooden garden gate), torsion spring (works by
  twisting; given to the clothes peg in 1853; big ones balance heavy garage
  doors; Coulomb's torsion balance of 1777 measured tiny forces) and leaf
  spring (a curved strip of steel, heavier ones with several leaves stacked
  up; the earliest known on carriages in France in the mid-1600s; still
  used in heavy vans, lorries and railway carriages). The board is four
  little windows, and the card's one lights up in gold and comes to life,
  pushed, pulled, twisted or loaded and then let go (`GG.SpringKinds.press(t)`):
  a block squashes a spring, a weight stretches one until gaps open between
  its coils, a torsion spring's arm is twisted round, and a stack of steel
  leaves flattens under a load. Eight questions, one a day, and twelve
  facts in the notebook under Forces and magnets. Facts from Wikipedia on
  springs, coil springs, torsion springs, leaf springs, clothes pegs, pogo
  sticks, trampolines and the Slinky, and RS Components' guide to extension
  springs. Test: `tests27300/springkinds.js` (outside the repo).
* **A pinhole camera box for your home (v1.393.1)** - after the looking
  tools board, a little wooden box on short legs for the cottage floor, in
  Decorate my home under Things (`pinbox`, 25 sparkles, with a New label),
  with a tiny hole in its far side and a frosted screen on its near side.
  On the screen the garden outside shows upside down: grass along the top,
  a tree hanging down and the sky at the bottom, with a cloud drifting
  across (`GG.HomeArt.pinboxCloud(t)`, once every 24 seconds). The sky
  follows the garden clock (`GG.HomeArt.pinboxSky(minutes)` and
  `GG.HomeArt.pinboxDark(minutes)`): blue by day, peach at dawn and dusk,
  and dark blue at night, with stars and the moon in place of the sun.
  From Wikipedia on the pinhole camera (a light-proof box with a small
  hole in one side; light from a scene passes through it and makes an
  inverted image on the opposite side) and the camera obscura (the image
  is upside down; caught on a transparent screen it can be viewed from the
  back; it shows the colours as they are; portable models in boxes became
  available in the 18th century). Painted once (`ITEM.pinbox`), with the
  screen drawn again live (`GG.HomeArt.pinboxLive`, from the room's
  `drawEntry`). What's new keeps only the names of 1.391.0 and 1.391.1
  (their lines are in `HISTORY.md`). Test: `tests27280/pinbox.js` (outside
  the repo).
* **Periscope, kaleidoscope, pinhole or binoculars? (v1.393)** - a looking
  tools board, four things people look through that use light in their own
  ways, `src/game/lookingtools.js` (`GG.LookingTools`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen
  `lookingtools`, ids `ux-`), at the 320th table slot, on the rules of all
  14, west of the house at -3400,560 in the badlands, about 3,450 px
  away. Three cards for each of four:
  periscope (two mirrors, one at each end of a tube, both tilted at 45
  degrees, let you see over a wall; a submarine just under the surface uses
  one to look around above the water; in 1854 one was made for ships),
  kaleidoscope (its name from Greek words for beautiful, form and to look;
  loose bits of coloured glass tumble about while mirrors repeat them into
  a symmetrical pattern; patented by David Brewster in 1817, and about
  200,000 sold in London and Paris in three months), pinhole camera (a
  light-proof box with a tiny hole and no lens; its picture is upside down;
  the smaller the hole, the sharper but dimmer the picture) and binoculars
  (two telescopes side by side, one for each eye, giving depth; in 8x42,
  things look eight times bigger and the front lenses are 42 millimetres
  across; a birdwatcher's most basic tool). The board is four little
  windows, and the card's one lights up in gold and comes to life: light
  travels from a butterfly over a wall and down a periscope to an eye
  (`GG.LookingTools.along(t)`), a kaleidoscope pattern turns, an
  upside-down tree appears inside a pinhole camera, and a bird is brought
  closer in binoculars (`GG.LookingTools.grown(t)`). Eight questions, one a
  day, and eleven facts in the notebook under Light and sound. Facts from
  Wikipedia on periscopes, kaleidoscopes, pinhole cameras and binoculars.
  Test: `tests27260/lookingtools.js` (outside the repo).
* **A little weaving loom for your home (v1.392.1)** - after the fibres
  board, a wooden frame loom for the cottage wall, in Decorate my home
  under Things (`loom`, 25 sparkles, for the wall, with a New label), hung
  from a nail by a cord, with nine warp threads held between two bars. A
  striped cloth is woven on it, row by row, in pink, yellow, blue and green:
  for each row the heddle bar lifts every other warp thread to open the
  shed, a little shuttle carries the weft across, one way and then the
  other, and the beater comes down to push the new row against the cloth;
  each row goes over and under the warp threads the other way from the row
  below (`GG.HomeArt.loomOver(row, warp)`, a tabby weave). After twelve
  rows the cloth rests, then fades away and weaving starts again
  (`GG.HomeArt.loomAt(t)`, a 33-second round). From Wikipedia on the loom
  (it holds the warp threads under tension so the weft can be woven
  between them; shedding, picking and battening; the shed is the space
  between the raised and unraised warp threads, through which the shuttle
  carries the weft; the newest weft thread is beaten against the fell;
  lifting the odd and the even threads alternately makes a tabby weave;
  the earliest evidence of a horizontal loom is on a pottery dish from
  ancient Egypt, from 4400 BC). Painted once (`ITEM.loom`), with the cloth,
  shuttle, heddle bar and beater drawn again live (`GG.HomeArt.loomLive`,
  from the room's `drawWallLive`). What's new keeps only the names of
  1.390.0 and 1.390.1 (their lines are in `HISTORY.md`). Test:
  `tests27240/loom.js` (outside the repo).
* **Cotton, wool, linen or nylon? (v1.392)** - a fibres board, four
  fibres that cloth is made from, `src/game/fibres.js` (`GG.Fibres`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `fibres`, ids `uw-`), at the 319th table slot, on the rules of all
  14, west of the house at -3320,840 in the badlands, about 3,420 px
  away. Three cards for each of four: cotton
  (a soft, fluffy fibre that grows in a boll round the seeds of a plant;
  blue jeans, most T-shirts and socks; thick, loopy terrycloth for bath
  towels), wool (a strong natural wave in each fibre, called crimp, which
  makes it springy; mostly from sheep, but from goats, rabbits and alpacas
  too; lanolin, a grease taken from it, in hand creams), linen (from the
  fibres inside the stems of the flax plant; about a fifth stronger when
  wet; cool to touch and comfortable in hot weather, but creases very
  easily) and nylon (first made by Wallace Carothers on 28 February 1935,
  the first fully synthetic fibre; never grown, but made from chemicals in
  a factory; many guitars have nylon strings, first tried on stage in New
  York in 1944). The board is four little windows, and the card's one
  lights up in gold and comes to life: a cotton boll opens
  (`GG.Fibres.grown(t)`), a wavy wool fibre is stretched and springs back
  (`GG.Fibres.stretch(t)`), fibres peel from a flax stem, and threads come
  out of a spinneret's tiny holes. Eight questions, one a day, and twelve
  facts in the notebook under Materials. Facts from Wikipedia on cotton,
  wool, linen, flax, nylon and synthetic fibres. Test:
  `tests27220/fibres.js` (outside the repo).
* **A snowflake photo frame for your home (v1.391.1)** - after the snow
  crystals board, a small dark wooden frame for the cottage wall, in
  Decorate my home under Things (`snowframe`, 25 sparkles, for the wall,
  with a New label), hung from a nail by a cord. On its black velvet it
  shows one snow crystal at a time, fading over a second from one to the
  next every five seconds: a dendrite, a plate, a column and a capped
  column, the four on the snow crystals board (`GG.HomeArt.snowFrameAt(t)`
  gives how bright each one shows). From Wikipedia on Wilson Bentley
  (Snowflake Bentley photographed his first snowflake on 15 January 1885;
  he caught the flakes on black velvet, attached a bellows camera to a
  compound microscope, and captured more than 5,000 images of crystals).
  Painted once with the dendrite (`ITEM.snowframe`), with the crystals
  drawn again live (`GG.HomeArt.snowFrameLive`, from the room's
  `drawWallLive`). What's new keeps only the names of 1.389.0 and 1.389.1
  (their lines are in `HISTORY.md`). Test: `tests27200/snowframe.js`
  (outside the repo).
* **Plate, column, capped column or dendrite? (v1.391)** - a snow
  crystals board, four shapes a single snow crystal can grow into,
  `src/game/snowcrystals.js` (`GG.SnowCrystals`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen
  `snowcrystals`, ids `uv-`), at the 318th table slot, on the rules of all
  14, north-west of the house at -3000,-1640 in the taiga, about 3,420 px
  away. Three cards for each of four: plate (thin, flat and six-sided, like
  a tiny glass tile; grows just below freezing, down to about minus 3
  degrees; at about minus 15 degrees in fairly dry air too), column
  (shaped like a short six-sided pencil; many with a cone-shaped hollow at
  each end; grows best at about minus 6 degrees and looks like little bits
  of white hair on a sleeve, very long ones being called needles), capped
  column (a six-sided rod with a flat cap on each end, like two wheels on
  an axle or an empty spool; the rod grows at about minus 6, then the caps
  at about minus 15, as the temperature changes) and dendrite (six arms
  with side branches; the best grow at about minus 15 degrees in damp air;
  big and common, easy to spot on a sleeve, the shape most people draw).
  The board is four little windows of winter sky, and the card's one
  lights up in gold and grows (`GG.SnowCrystals.grown(t)`, and for the
  capped column `GG.SnowCrystals.rod(t)` then `GG.SnowCrystals.caps(t)`).
  Eight questions, one a day, and eleven facts in the notebook under
  Weather and ice. Facts from Wikipedia on snowflakes and Ukichiro Nakaya,
  and Kenneth Libbrecht's guide to snowflakes and snow crystal science
  (SnowCrystals.com, Caltech). Test: `tests27180/snowcrystals.js` (outside
  the repo).

* **A planisphere for your home (v1.390.1)** - after the star patterns
  board, a round star map for the cottage wall, in Decorate my home under
  Things (`planisphere`, 25 sparkles, for the wall, with a New label):
  a star disc with a cream rim of month ticks, and over it a blue cover
  whose oval window shows part of the sky, hung from a nail by a cord. The
  disc turns anticlockwise with the garden clock, once round each garden
  day (`GG.HomeArt.planisphereAngle(minutes)`), carrying the Plough and
  Cassiopeia, near the North Star at the pivot, which stay in the window,
  and Orion, near the rim, which comes and goes
  (`GG.HomeArt.planisphereStar`, `GG.HomeArt.planisphereInWindow`). From
  Wikipedia on the planisphere (two adjustable discs on a common pivot;
  line up the time on the cover with the date on the star disc and the
  window shows the stars that can be seen; stars below the horizon are
  masked; each is made for a particular latitude; the first star chart
  named a planisphere was made in 1624 by Jacob Bartsch). Painted once at
  the garden's time (`ITEM.planisphere`), with the disc and cover drawn
  again live (`GG.HomeArt.planisphereLive`, from the room's
  `drawWallLive`). What's new keeps only the names of 1.388.0 and 1.388.1
  (their lines are in `HISTORY.md`). Test: `tests27160/planisphere.js`
  (outside the repo).

* **Orion, Plough, Cassiopeia or Southern Cross? (v1.390)** - a star
  patterns board, four of the easiest star patterns to know in the night
  sky, `src/game/starpatterns.js` (`GG.StarPatterns`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen
  `starpatterns`, ids `uu-`), at the 317th table slot, on the rules of
  all 14, north-east of the house at 2600,-2120, out on the tundra, about
  3,360 px away. Three cards for each of four: Orion (three bright stars in
  a short row make its belt; follow the belt and you come to Sirius, the
  brightest star in the night sky; below the belt, a fuzzy patch of
  glowing gas where new stars are made), the Plough (two of its stars,
  the Pointers, lead to the North Star; named after a farm tool in
  Britain and called the Big Dipper in America; faint Alcor beside Mizar,
  an old test of good eyesight), Cassiopeia (five bright stars make a W,
  or an M the other way up; from Britain, Canada and the northern United
  States it never sets; a rich part of the Milky Way runs through it) and
  the Southern Cross (the smallest of all 88 constellations; its stars on
  the flags of Australia, New Zealand, Brazil, Papua New Guinea and Samoa;
  its long arm, followed about four and a half times its length, leads
  close to the point in the sky above the South Pole). The board is four
  little windows of night sky, and the card's one lights up in gold and
  comes to life: a line grows from Orion's belt to Sirius
  (`GG.StarPatterns.belt(t)`), the Plough's seven stars are joined up one
  line at a time (`GG.StarPatterns.join(t)`), Cassiopeia's W turns round
  (`GG.StarPatterns.turn(t)`) and a line grows from the cross towards the
  pole (`GG.StarPatterns.point(t)`). Eight questions, one a day, and
  fourteen facts in the notebook under Space. Facts from Wikipedia on the
  IAU's 88 constellations, asterisms, the Big Dipper, Orion, Sirius,
  Cassiopeia and Crux. Test: `tests27140/starpatterns.js` (outside the
  repo).

* **A layered hill model for your home (v1.389.1)** - after the hill
  shapes board, a model for the cottage, in Decorate my home under Things
  (`hillmodel`, 25 sparkles, for the floor, with a New label): five
  layers stacked on a wooden board, each smaller than the one below, their
  edges wobbly like contour lines and coloured from green low down to
  brown high up, making a hill with a peak, a lower top and a saddle
  between them. A little peg walker hops up the layers from the board to
  the very top, waves for three seconds, and hops back down, every 20
  seconds (`GG.HomeArt.hillModelAt(t)`, its stops from
  `GG.HomeArt.hillModelStops()`). From Wikipedia on raised-relief maps
  (layers cut from sheet material with their edges along a map's contour
  lines can be stacked into a rough model of the land, and architectural
  models often use that way; relief maps usually exaggerate the height
  five to ten times, but stacked-layer models usually do not). The board
  and the layers are painted once (`ITEM.hillmodel`); the walker is drawn
  live (`GG.HomeArt.hillModelLive`, from the room's `drawEntry`). What's
  new keeps only the names of 1.387.0 and 1.387.1 (their lines are in
  `HISTORY.md`). Test: `tests27120/hillmodel.js` (outside the repo).

* **Peak, ridge, valley or saddle? (v1.389)** - a hill shapes board, the
  four shapes that hilly land makes and how a map shows them with contour
  lines, `src/game/hillshapes.js` (`GG.HillShapes`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen
  `hillshapes`, ids `ut-`), at the 316th table slot, on the rules of all
  14, south-west of the house at -3080,1280 in the desert, about 3,340 px
  away. Three cards for each of four: peak (its contour lines make rings
  inside rings, like a target; from its very top every step goes
  downhill; how much it stands out, its prominence, measured down to the
  lowest point you must cross to reach higher ground), ridge (long and
  narrow, its sides sloping away from a narrow crest; rain on each side
  running off a different way, as a drainage divide; its contour lines
  side by side, one set on each side), valley (on a map its contour lines
  bend into Vs that point upstream; a long low place between hills, often
  with a river along the bottom; a river's V shape and a glacier's U) and
  saddle (the lowest place on the high ground joining two summits; the
  land rising in front and behind and falling away to each side, as a
  riding saddle curves; roads, tracks and railways over mountains crossing
  there, the high point of the pass). The board is four little windows,
  and the card's one lights up in gold and comes to life: a walker climbs
  to the top (`GG.HillShapes.climb(t)`), a walker walks along the crest
  (`GG.HillShapes.along(t)`), a river's ripples flow along the valley
  floor (`GG.HillShapes.flow(t)`) and a car drives up and over the dip
  (`GG.HillShapes.drive(t)`). Eight questions, one a day, and fourteen
  facts in the notebook under Landscapes. Facts from the Ordnance Survey's
  MapZone on relief and contours, a physical geology lab book and
  LibreTexts on reading contour maps, and Wikipedia on summits, ridges,
  drainage divides, valleys and saddles. Test: `tests27100/hillshapes.js`
  (outside the repo).

* **Signal flags for your home (v1.388.1)** - after the codes board, a
  string of flags for the cottage wall, in Decorate my home under Things
  (`signalflags`, 25 sparkles, for the wall, with a New label): four of
  the international signal flags that ships use, hung from a cord between
  two nails, spelling G, U, I and N (G six upright stripes of yellow and
  blue, U red and white quarters, I yellow with a black circle, N a blue
  and white chequerboard, four squares by four). They sway gently, each a
  little after the one before it, as if a breeze were blowing along the
  string, and the breeze comes and goes (`GG.HomeArt.signalFlagsAt(t)`).
  From Wikipedia on international maritime signal flags (a row of flags
  can spell a message, each standing for a letter; each also has a meaning
  of its own, G being "I require a pilot"; for special occasions ships
  string them in a line from bow to stern as decoration). The nails and
  the cord are painted once (`ITEM.signalflags`); the flags are drawn live
  (`GG.HomeArt.signalFlagsLive`, from the room's `drawWallLive`). What's
  new keeps only the names of 1.386.0 and 1.386.1 (their lines are in
  `HISTORY.md`). Test: `tests27080/signalflags.js` (outside the repo).

* **Barcode, QR code, braille or semaphore? (v1.388)** - a codes board,
  four ways of turning words and numbers into patterns that can be read,
  `src/game/codes.js` (`GG.Codes`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `codes`, ids `us-`), at
  the 315th table slot, on the rules of all 14, west of the house at
  -3280,-560 in the badlands, about 3,330 px away. Three cards for each of
  four: barcode (its idea came to Norman Woodland at the beach, drawing
  dots and dashes like Morse code in the sand; the shop barcode's 12
  digits, printed underneath too; its last digit, a check digit), QR code
  (invented in Japan in 1994 to keep track of car parts; the three finder
  squares in its corners; short for quick response, read by a phone
  camera), braille (a cell of up to six raised dots in two columns of
  three, making 64 patterns; made by Louis Braille in 1824, at 15; read by
  touch, the fastest readers using both hands) and flag semaphore (a flag
  in each hand, each arm pointing one of eight ways; red and yellow flags
  at sea, white and blue on land; messages from ship to ship, which Scouts
  still learn). The board is four little windows, and the card's one
  lights up in gold and comes to life: a reading light sweeps across a
  barcode as its digits appear (`GG.Codes.sweep(t)`), a QR code's three
  finder squares are found one by one and it is read
  (`GG.Codes.corners(t)`), a fingertip moves along a row of braille, the
  dots under it lighting up (`GG.Codes.fingerAt(t)`), and a signaller's
  arms move from one position to the next (`GG.Codes.arms(t)`). Eight
  questions, one a day, and seventeen facts in the notebook under Numbers
  and data. Facts from Wikipedia on barcodes, Norman Joseph Woodland, the
  International Article Number (for the 12-digit Universal Product Code
  and its check digit), QR codes, braille and flag semaphore. Test:
  `tests27060/codes.js` (outside the repo).

* **A singing bird box for your home (v1.387.1)** - after the voice board,
  a little box for the cottage, in Decorate my home under Things
  (`birdbox`, 25 sparkles, with a New label): a blue box with gold edges
  on a small wooden stand. On a 30-second round its oval lid lifts (1
  second), a tiny blue and yellow bird rises out of the opening (1
  second), and for 15 seconds it sings: it turns from side to side, flaps
  its wings, moves its tail and opens its beak just as each note sounds,
  with little purple arcs in front of its beak, higher for higher notes.
  Then it sinks back and the lid closes, and the box rests until the next
  round (`GG.HomeArt.birdBoxAt(t)`, from the notes in
  `GG.HomeArt.SINGING_BIRD_BOX`). From Wikipedia on the singing bird box (a
  clockwork motor works a small bellows that sends air to a whistle, in
  which a close-fitting piston moves up and down to change the note; the
  beak moves with the air to the whistle; Pierre Jaquet-Droz invented it
  in Geneva in 1784 or 1785; a well-adjusted one sings for about fifteen
  seconds). The stand and the box are painted once (`ITEM.birdbox`); the
  lid, the bird and its song are drawn live (`GG.HomeArt.birdBoxLive`,
  from the room's `drawEntry`). What's new keeps only the names of 1.385.0
  and 1.385.1 (their lines are in `HISTORY.md`). Test:
  `tests27040/birdbox.js` (outside the repo).

* **Lungs, voice box, tongue or lips? (v1.387)** - a voice board, the
  four parts that make your voice and shape it into words,
  `src/game/voiceparts.js` (`GG.VoiceParts`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `voiceparts`, ids
  `ur-`), at the 314th table slot, on the rules of all 14, west of the
  house at -3080,-1120 in the desert, about 3,280 px away. Most cards are
  drawn on a head cut through down the middle, so the inside of the
  mouth, nose and throat show. Three cards for each of four: lungs (every
  word is powered by air pushed up from them; a very long sentence runs
  them out of air; in a whisper they still carry the words, though
  nothing buzzes), voice box (say aaah and touch your neck to feel it
  buzz; inside it are the vocal folds, two bands of smooth muscle tissue;
  a long zzz makes it vibrate and a long sss does not), tongue (its back
  rises to the soft roof of the mouth for k and g; its tip lifts for the l
  in leaf, the air flowing out past its sides; its back lifts for the ng in
  ring, the air going out through the nose) and lips (they press
  together for p, b and m; they make a small round opening for the oo in
  too; they stay shut for mmm, the air going out through the nose). The
  board is four little windows, and the card's one lights up in gold and
  comes to life: the lungs fill and empty as the air goes up
  (`GG.VoiceParts.breath(t)`), the vocal folds buzz
  (`GG.VoiceParts.hum(t)`), the back of the tongue rises for a k
  (`GG.VoiceParts.kay(t)`) and the lips pop open for a p
  (`GG.VoiceParts.pop(t)`). Eight questions, one a day, and thirteen facts
  in the notebook under Your body. Facts from the NIDCD (US National
  Institutes of Health) on how the body makes voice and speech and on
  taking care of your voice, and Wikipedia on whispering, phonation,
  bilabial and velar sounds, the l sound, rounded vowels and voice
  confrontation (why your recorded voice sounds different). Test:
  `tests27020/voiceparts.js` (outside the repo).

* **A sensor night lamp for your home (v1.386.1)** - after the sensors
  board, a lamp for the cottage floor, in Decorate my home under Things
  (`sensorlamp`, 25 sparkles, with a New label): a little round lamp on a
  stand, with a small round sensor window on the front of its foot. At night it lights up
  when she walks within 70 px of it (it rises to full in 0.4 seconds),
  stays on for 5 seconds after she walks away, then dims and goes out over
  1.2 seconds; in the daytime it stays off (`GG.HomeArt.sensorLampStep`,
  with one state for each place in the room, `sensorLampState`). From
  Wikipedia on motion detectors (passive infrared sensors notice a
  person's warmth; a twilight switch turns a lamp on when it gets dark;
  smart lighting saves energy by staying on only for a timer). The stand
  and the dome are painted once (`ITEM.sensorlamp`); the lit dome is drawn
  live in the room's frame (`GG.HomeArt.sensorLampLive`, from the room's
  `drawEntry`), and its glow over the night tint only while it is lit
  (`GG.HomeArt.sensorLampGlow`, from `drawGlows`). What's new keeps only
  the names of 1.384.0 and 1.384.1 (their lines are in `HISTORY.md`).
  Test: `tests27000/sensorlamp.js` (outside the repo).

* **Light, temperature, motion or sound sensor? (v1.386)** - a sensors
  board, four kinds of sensor that let machines notice the world,
  `src/game/sensors.js` (`GG.Sensors`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `sensors`, ids `uq-`), at
  the 313th table slot, on the rules of all 14, west of the house at -3120,1000 in the
  badlands, about 3,280 px away. Three cards for each of four: light (street lamps that switch on at dusk, with a
  light-dependent resistor whose resistance falls in daylight; a phone
  screen that dims in the dark, which saves battery power; a night lamp
  that glows once the room is dark), temperature (heating that a
  thermostat switches on when the room is chilly; a strip of two metals
  that grow by different amounts, so it bends as it warms and opens or
  closes a switch; the word thermostat, from the Greek for hot and
  standing), motion (shop doors that slide open as you walk up; a path
  lamp whose passive infrared sensor notices the warmth of a body moving
  past; a phone whose accelerometer turns its picture when it is turned)
  and sound (a lamp on a Clapper, sold since 1984, that switches at a
  clap; a baby monitor whose lights show how loud the baby is; a smart
  speaker listening for its wake word). The board is four little
  windows, and the card's one lights up in gold and comes to life: the sky
  grows dark and a street lamp comes on (`GG.Sensors.dusk(t)`), a
  thermometer rises and a fan starts (`GG.Sensors.warmth(t)`), someone
  walks up and the doors slide open (`GG.Sensors.walk(t)`) and two hands
  clap and a lamp comes on (`GG.Sensors.clap(t)`). Eight questions, one a
  day, and seventeen facts in the notebook under Electricity. Facts from
  Wikipedia on sensors, photoresistors, the iPhone's sensors,
  thermostats, bimetallic strips, passive infrared sensors, automatic
  doors, the Clapper, baby monitors and smart speakers, and NASA Science
  on Perseverance's microphones and the sounds of Mars. Test:
  `tests26980/sensors.js` (outside the repo).

* **An ellipse board for your home (v1.385.1)** - after the cone slices
  board, a board for the cottage wall, in Decorate my home under Things
  (`ellipseboard`, 25 sparkles, for the wall, with a New label): a cork
  board in a wooden frame with taped-on paper, two drawing pins (red and
  blue), a string tied to both pins and a pencil. On a 32-second round the
  pencil goes round once in 5.5 seconds, keeping the string tight, and
  draws an ellipse 28 px wide; the line stays a second, then fades as the
  pins slide closer together, over 1.5 seconds (11, 8, 5 and then 0 px from the middle),
  so each ellipse is rounder, and when the two pins meet the pencil draws
  a circle (`GG.HomeArt.ellipseBoardAt(t)`). The string is the same length
  all the way round, as the distances from a point of an ellipse to its
  two foci always add up to the same. From Wikipedia on the ellipse (two
  drawing pins, a length of string and a pencil draw one, the pins being
  its foci; gardeners outline an elliptical flower bed with two pegs and a
  rope, so it is called the gardener's ellipse; a circle is an ellipse
  whose two foci are the same point). The frame, the cork and the paper
  are painted once (`ITEM.ellipseboard`); the pins, the string, the pencil
  and its line are drawn live (`GG.HomeArt.ellipseBoardLive`, from
  `A.drawItem` and the room's `drawWallLive`). What's new keeps only the
  names of 1.383.0 and 1.383.1 (their lines are in `HISTORY.md`). Test:
  `tests26960/ellipseboard.js` (outside the repo).

* **Circle, ellipse, parabola or hyperbola? (v1.385)** - a cone slices
  board, the four curves you get by slicing a cone, the conic sections,
  `src/game/coneslices.js` (`GG.ConeSlices`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `coneslices`, ids
  `up-`), at the 312th table slot, on the rules of all 14, south-west of the house at -2960,1400 in the
  desert, about 3,270 px away. Three cards for each of four: circle (a slice straight across a cone, parallel
  to its base; every point the same distance from the centre; an orbit
  with an eccentricity of zero), ellipse (a slice at a slant, right across
  a cone, a closed oval; Kepler showed in 1609 that each planet goes round
  the Sun in one; from any point on it the distances to its two foci add
  up to the same), parabola (a slice parallel to a cone's sloping side, a
  curve that never closes; a thrown ball flies along one, as Galileo found
  in the early 1600s, and so do a fountain's jets; satellite dishes and
  most big telescope mirrors are parabolas, so waves bounce to one point)
  and hyperbola (a slice through both halves of a double cone, two
  separate pieces, mirror images; the shadow of the tip of a sundial's
  pointer can trace one over a day; comet Borisov came from beyond the
  Solar System in 2019 on a hyperbolic path, too fast for the Sun to keep
  it). Each slice picture shows the cone with the cut as a dashed line and
  the curve it makes beside it. The board is four little windows, and the
  card's one lights up in gold and comes to life: a dot goes round a
  circle on its radius (`GG.ConeSlices.spin(t)`), a planet goes round its
  ellipse with the Sun at one focus (`GG.ConeSlices.orbit(t)`), a ball is
  thrown up along a parabola (`GG.ConeSlices.toss(t)`) and a comet swings
  past the Sun along one branch of a hyperbola (`GG.ConeSlices.pass(t)`).
  Eight questions, one a day, and fifteen facts in the notebook under
  Shapes and measures. Facts from Wikipedia on conic sections, circles,
  parabolas and hyperbolas, NASA Science on orbits and Kepler's laws, and
  NASA (APOD and Hubble, 2019) on comet 2I/Borisov. Test:
  `tests26940/coneslices.js` (outside the repo).

* **A crow family mobile for your home (v1.384.1)** - after the crow
  family board, a mobile for the cottage wall, in Decorate my home under
  Things (`corvidmobile`, 25 sparkles, for the wall, with a New label): a
  wooden bar hung from a nail by two cords, and on four threads of
  different lengths four little painted birds of the crow family, a crow,
  a raven (with its tapering tail), a magpie (with its long green tail)
  and a jay (pinkish, with its blue wing patch). Each swings gently on its
  thread, those on longer threads more slowly, as a pendulum does (its
  swing's speed goes as one over the square root of the thread's length),
  and each slowly turns round on its thread; every 10 seconds the raven
  rolls right over, in 1.4 seconds (`GG.HomeArt.corvidMobileAt(t)`). From
  All About Birds on the common raven (an acrobatic flier, often doing
  rolls and somersaults) and the RSPB on the jay (a member of the crow
  family). The nail, the cords and the bar are painted once
  (`ITEM.corvidmobile`); the threads and the birds are drawn live
  (`GG.HomeArt.corvidMobileLive`, from `A.drawItem` and the room's
  `drawWallLive`). What's new keeps only the names of 1.382.0 and 1.382.1
  (their lines are in `HISTORY.md`). Test: `tests26920/corvidmobile.js`
  (outside the repo).

* **Crow, raven, magpie or jay? (v1.384)** - a crow family board, four
  birds of the crow family, `src/game/corvids.js` (`GG.Corvids`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `corvids`, ids `uo-`; `un-` was already taken by the snow
  page), at the 311th table slot, on the rules of all 14, north-east of the house at 2680,-1880 in the
  taiga, about 3,270 px away. Three
  cards for each of four: crow (it can tell one person's face from
  another's; its young often stay a few years and help their parents raise
  new chicks, in families of up to 15; in winter crows gather in roosts of
  up to two million), raven (in flight its tail tapers like a diamond,
  where a crow's looks square or rounded, and its bill is very large; it
  does rolls and somersaults, and one flew upside down for more than 800
  metres; its young drop sticks and dive to catch them in mid-air),
  magpie (in 2008 magpies took off stickers they could see only in a
  mirror, the first animals that are not mammals found to know
  themselves in one; it builds a dome of sticks over its nest, with a
  door in the side; it is black and white, with shimmering blue wings and
  a long, glossy green tail) and jay (in autumn it buries thousands of
  acorns and remembers where each one is; it is pinkish-fawn, with a
  white rump and a bright, blue-striped patch on each wing; a shy
  woodland bird, more often heard than seen). The board is four little
  windows, and the card's one lights up in gold and comes to life: a crow
  caws (`GG.Corvids.caw(t)`), a raven rolls over as it flies
  (`GG.Corvids.roll(t)`), a magpie at a mirror takes off its sticker
  (`GG.Corvids.peel(t)`) and a jay pushes an acorn into the ground
  (`GG.Corvids.bury(t)`). Eight questions, one a day, and sixteen facts in
  the notebook under Kinds of animal. Facts from the Cornell Lab of
  Ornithology's All About Birds on the American crow, the common raven,
  the Eurasian magpie and telling crows and ravens apart, University of
  Washington News on crows and faces, NPR on Helmut Prior's magpie mirror
  study, and the RSPB on magpies and jays. Test: `tests26900/corvids.js`
  (outside the repo).

* **A seahorse tank for your home (v1.383.1)** - after the animal tails
  board, a seahorse tank for the cottage, in Decorate my home under
  Things (`seahorsetank`, 25 sparkles, for the floor, with a New label):
  a glass tank of water on a wooden stand, with sand, pebbles, a shell,
  four swaying blades of seagrass and two seahorses, one yellow and one
  coral. Each holds a blade with its tail curled round it, a little way
  up; the two take turns, and every 6 seconds one lets go and swims
  across to a free blade in 4 seconds, upright, in a gentle arc, its back
  fin fluttering to a blur, its tail hanging in a loose curl, then curls
  its tail round the new blade (`GG.HomeArt.seahorseTankAt(t)`). In
  eight such steps (48 seconds) each has held all four blades and both
  are back where they began; they are never on the same blade at once,
  only one swims at a time, and a resting seahorse faces the middle of
  the tank. From National Geographic on seahorses (they swim upright,
  getting about with fast beats of a dorsal fin, and their prehensile
  tails grip things on the sea floor to keep from drifting) and Mark
  Tupper of the University of Portsmouth in The Conversation, 2021 (the
  tail is square in outline and wraps round seagrass, coral or sponges;
  the eyes move independently; the male carries the eggs in his brood
  pouch until they hatch). The stand, the glass, the water and the sand
  are painted once (`ITEM.seahorsetank`); the seagrass, the seahorses and
  a few bubbles are drawn live (`GG.HomeArt.seahorseTankLive`, from
  `A.drawItem` and the room's `drawEntry`). What's new keeps only the
  names of 1.381.0 and 1.381.1 (their lines are in `HISTORY.md`). Test:
  `tests26880/seahorsetank.js` (outside the repo).

* **Balance, swim, signal or grip? (v1.383)** - an animal tails board,
  four things animals do with their tails, `src/game/animaltails.js`
  (`GG.AnimalTails`, on `GG.pickTable` with its usual answers and
  buttons, save key, card and screen `animaltails`, ids `um-`), at the
  310th table slot, on the rules of all 14, north-west of the house at -2440,-2120 in the
  tundra, about 3,230 px away. Three cards for each
  of four: balance (a red kangaroo leans on its tail like a fifth leg
  when it walks slowly, and it pushes as hard as its front and back legs
  together; a snow leopard's very long, thick tail helps it keep steady on
  the rocks, and it wraps it round its body to keep out the cold; a
  woodpecker leans back on its stiff tail feathers like the third leg of a
  tripod), swim (a dolphin moves its flukes up and down, while fish swing
  their bodies from side to side; a tadpole sways its tail left and right,
  and it shrinks away as it becomes a frog; a beaver's flat tail steers
  like a rudder, and on land it helps it stay upright), signal (a
  white-tailed deer flicks up its white tail like a flag; ring-tailed
  lemurs hold their stripy tails up to keep the group together; a cat's
  tail held straight up comes before a friendly hello) and grip (a
  seahorse curls its tail round seagrass or coral; a harvest mouse holds
  on to grass stems with its tail; most chameleons wrap their tails round
  branches). The board is four little windows, and the card's one lights
  up in gold and comes to life: a woodpecker hops up a trunk
  (`GG.AnimalTails.hop(t)`), a dolphin swims with its flukes going up and
  down (`GG.AnimalTails.kick(t)`), a cat's tail rises as it says hello
  (`GG.AnimalTails.raise(t)`) and a seahorse holds on to swaying seagrass
  (`GG.AnimalTails.sway(t)`). Eight questions, one a day, and fifteen
  facts in the notebook under Animals. Facts from UNSW Sydney on
  kangaroos, WWF on snow leopards, the Cornell Lab of Ornithology on
  woodpeckers, the National Marine Life Center on how dolphins swim, the
  University of St Andrews on tadpoles, the Smithsonian's National Zoo on
  beavers, the US National Park Service on white-tailed deer, the Duke
  Lemur Center on ring-tailed lemurs, Popular Science on Sarah Brown's
  study of cats' tails, Birch Aquarium at Scripps on seahorses, the
  Wildlife Trusts on harvest mice and San Diego Zoo on chameleons. Test:
  `tests26860/animaltails.js` (outside the repo).
* **A model canal lock for your home (v1.382.1)** - after the famous
  canals board, a model canal lock for the cottage, in Decorate my home
  under Things (`canallock`, 25 sparkles, for the floor, with a New
  label): a long glass tank on a wooden stand, seen from the side, with
  low water on the left, high water on the right on a raised stone bed,
  and a lock between them with a gate at each end. On a 24-second round
  (`GG.HomeArt.canalLockAt(t)`), a little narrowboat sails into the lock
  and the gate closes behind it; water flows in from the high side and
  lifts it until it is level with the high water; the gate ahead opens and
  it sails out; then it comes back into the lock, the gate behind it
  closes, the water flows out to the low side and lowers it, and the gate
  ahead opens to let it out again. The boat only passes an open gate, the
  water in the lock only moves while both gates are shut, and the boat
  always floats on the water under it. The model's gates slide down into
  slots in its floor to open. From the Canal and River Trust on how a
  canal lock works (a stretch of canal blocked off at each end by solid
  gates; the gates close behind a boat, and when the water reaches the
  level of the next part of the canal, the gates ahead open) and Parks
  Canada on how locks work (boats are raised or lowered by filling or
  emptying the lock chamber, the water entering by gravity). The stand,
  the glass and the stone bed are painted once (`ITEM.canallock`); the
  water, the gates and the boat are drawn live
  (`GG.HomeArt.canalLockLive`, from `A.drawItem` and the room's
  `drawEntry`). What's new keeps only the names of 1.380.0 and 1.380.1
  (their lines are in `HISTORY.md`). Test: `tests26840/canallock.js`
  (outside the repo).

* **Panama, Suez, Grand Canal or Corinth? (v1.382)** - a board of four
  famous canals, `src/game/famouscanals.js` (`GG.FamousCanals`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `famouscanals`, ids `ul-`), at the 309th table slot, on the rules
  of all 14, west of the house at -3120,-640 in the badlands, about
  3,190 px away. Three cards for each of four: the Panama Canal (it
  joins the Atlantic Ocean to the Pacific across Central America; its
  locks lift ships 26 metres up to Gatun Lake, a lake of fresh water, and
  down again; its Pacific end is a little further east than its Atlantic
  end), the Suez Canal (it joins the Mediterranean Sea to the Red Sea, so
  ships between Europe and Asia need not sail round Africa; it has no
  locks, as the land is flat and its ends are almost level; ships go
  through in convoys, passing in the Great Bitter Lake), the Grand Canal
  (about 1,776 km from Beijing to Hangzhou, the longest waterway people
  have made; it links five rivers, among them the Yellow River and the
  Yangtze; Qiao Weiyue invented the pound lock on it in 984) and the
  Corinth Canal (its rock walls rise about 90 metres, at about 80 degrees;
  only about 25 metres wide, so bigger boats are towed through by tugs;
  before it, ships were pulled across the land on a stone trackway, the
  Diolkos). The board is four little windows, and the card's one lights
  up in gold and comes to life: a ship rises in a lock as it fills
  (`GG.FamousCanals.lift(t)`), a ship glides through the desert
  (`GG.FamousCanals.glide(t)`), a boat floats under an arched stone bridge
  (`GG.FamousCanals.pass(t)`) and a tug pulls a ship between cliffs
  (`GG.FamousCanals.tow(t)`). Eight questions, one a day, and fifteen
  facts in the notebook under Rivers and oceans. Facts from Wikipedia on
  the Panama Canal, the Suez Canal, the Grand Canal of China and the
  Corinth Canal. Test: `tests26820/famouscanals.js` (outside the repo).
* **A cyanometer for your home (v1.381.1)** - after the sky or sunset
  board, a cyanometer for the cottage wall, in Decorate my home under
  Things (`cyanometer`, 25 sparkles, for the wall, with a New label): a
  round card in a wooden rim, hanging from a nail, with a ring of sixteen
  blue squares, from almost white at the top round to the darkest blue,
  and a needle in the middle that points to the square matching the
  garden's sky (`GG.HomeArt.cyanometerAt(minutes, wet)`): from square 2 at
  sunrise up to 11 at midday on a clear day, following how high the Sun
  is, 1 when it rains or snows (`GG.Time.rain`, `GG.Time.snow`), and 0 at
  night, when it rests at the top. The needle swings round to a new square
  rather than jumping, and the square it points to glows softly. From
  Wikipedia on the cyanometer (Horace de Saussure's had 53 shades of
  Prussian blue, from 0 for white to 52 for black, held up to the sky to
  find the closest colour; his readings were highest about noon, lower in
  the early morning and evening, and higher near Mont Blanc than at Geneva
  or Chamonix, with less haze in the line of sight). The card, the rim and
  the squares are painted once (`ITEM.cyanometer`); the needle and the
  glow are drawn live (`GG.HomeArt.cyanometerLive`, from `A.drawItem` and
  the room's `drawWallLive`). What's new keeps only the names of 1.379.0
  and 1.379.1 (their lines are in `HISTORY.md`). Test:
  `tests26800/cyanometer.js` (outside the repo).

* **Blue sky, sunset, white cloud or grey cloud? (v1.381)** - a sky or
  sunset board, four colours the sky shows and why,
  `src/game/skycolours.js` (`GG.SkyColours`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `skycolours`, ids
  `uk-`), at the 308th table slot, on the rules of all 14, west of the
  house at -3040,-880 in the desert, about 3,170 px away. Three
  cards for each of four: a blue sky (sunlight is made of all the colours;
  blue travels as shorter, smaller waves and the air scatters it most; the
  scattered blue comes from every direction), a sunset (the low Sun's
  light passes through more air, so the blue is scattered away and the
  reds and yellows come through; dust can make the western sky glow red;
  on Mars the dusty sky is orange by day and blue-grey round the setting
  Sun), a white cloud (its drops and ice crystals scatter every colour
  strongly; no colour wins, so they mix to white; at sunset it glows red,
  as white paper does under a red light) and a grey cloud (a thicker cloud
  reflects more sunlight and lets less through; its underside looks dull
  and dark; bigger drops near its base soak up more light). The board is
  four little windows, and the card's one lights up in gold and comes to
  life: blue light scatters out from a bit of air
  (`GG.SkyColours.scatter(t)`), the Sun goes down and the sky turns orange
  (`GG.SkyColours.setting(t)`), a white cloud drifts by
  (`GG.SkyColours.drift(t)`) and a cloud grows dark until it rains
  (`GG.SkyColours.darken(t)`). Eight questions, one a day, and fifteen
  facts in the notebook under Light and sound. Facts from NASA Space Place
  and NOAA SciJinks on why the sky is blue, and the Hong Kong Observatory
  on the colours of clouds. Test: `tests26780/skycolours.js` (outside the
  repo).
* **A rain radar screen for your home (v1.380.1)** - after the balloon or
  radar board, a rain radar screen for the cottage wall, in Decorate my
  home under Things (`rainradar`, 25 sparkles, for the wall, with a New
  label): a round dark screen in a grey case, with the coast, rings for
  distance and a gold dot for the cottage in the middle. Its beam goes
  round once every 4 seconds, with a fading trail behind it; when it is
  raining or snowing in the garden (`GG.Time.rain`, `GG.Time.snow`), three
  showers drift slowly across the screen, light at their edges and heaviest
  in their middles, pale for snow, brightest just after the beam has passed
  over them, and a little light on the case is lit; when it is dry the
  screen shows no rain (`GG.HomeArt.rainRadarAt(t, wet, snow)`). From the
  Met Office on its rainfall radar (its radars make a set of scans round
  about themselves, at different heights, every five minutes, and the
  picture uses colours for how heavy the rain is). The case, the screen,
  the coast and the rings are painted once (`ITEM.rainradar`); the beam and
  the showers are drawn live (`GG.HomeArt.rainRadarLive`, from
  `A.drawItem` and the room's `drawWallLive`). What's new keeps only the
  names of 1.378.0 and 1.378.1 (their lines are in `HISTORY.md`). Test:
  `tests26760/rainradar.js` (outside the repo).
* **Balloon, radar, satellite or buoy? (v1.380)** - a balloon or radar
  board, four ways people watch the weather, `src/game/weatherwatch.js`
  (`GG.WeatherWatch`, on `GG.pickTable` with its usual answers and
  buttons, save key, card and screen `weatherwatch`, ids `uj-`), at the
  307th table slot, on the rules of all 14, west of the house at -3160,0
  in the badlands, about 3,160 px away. Three cards for each of
  four: a weather balloon (let go at the same times every day from over
  800 places; it climbs more than 35 km, higher than most planes fly; it
  grows from about 1.5 m to over 6 m wide before it bursts, and a little
  orange parachute brings its sensors down), a radar (it sends out a pulse
  and listens for the echo; in an hour it sends pulses for only about 7
  seconds; in 2026, 18 of them watch over the United Kingdom and Ireland,
  each out to 255 km), a satellite (some stay over one spot, 35,800 km
  above the equator; some go round from pole to pole about every 100
  minutes; at night its infrared pictures show the highest, coldest cloud
  tops as white) and a buoy (some drift with the currents; some are round,
  3, 10 or 12 m across, and some are boat-shaped; anchored ones measure the
  wind and its gusts). The board is four little windows, and the card's
  one lights up in gold and comes to life: a balloon rises and grows
  (`GG.WeatherWatch.rise(t)`), a radar pulse goes out to a cloud and its
  echo comes back (`GG.WeatherWatch.pulse(t)`), a satellite goes round the
  Earth (`GG.WeatherWatch.orbit(t)`) and a buoy bobs on the waves with its
  wind cups turning (`GG.WeatherWatch.bob(t)`). Eight questions, one a
  day, and fifteen facts in the notebook under Weather and ice. Facts from
  the US National Weather Service on weather balloons, NOAA JetStream on
  how radar works, the Met Office on observations and on pictures from
  space, and NOAA's National Data Buoy Center on its moored buoys. Test:
  `tests26740/weatherwatch.js` (outside the repo).
* **A Galileo thermometer for your home (v1.379.1)** - after the force
  finders board, a Galileo thermometer for the cottage, in Decorate my home
  under Things (`galileothermo`, 25 sparkles, for the floor, with a New
  label): a tall glass tube of clear liquid on a wooden base, with five
  coloured glass bulbs in it, each with a little gold tag for 18, 20, 22,
  24 or 26 degrees Celsius. The cottage is coolest, 18 degrees, at 5 in
  the morning and warmest, 26, at 5 in the afternoon
  (`GG.HomeArt.galileoTemp(minutes)`); as it warms the bulbs sink one by
  one, the one marked lowest first, and as it cools they float up again,
  and the lowest bulb still floating at the top shows about how warm it is
  (`GG.HomeArt.galileoThermoAt(minutes)`). From the Royal Meteorological
  Society (the balls sink as the temperature rises and float up as it
  falls; the reading is the tag on the lowest floating ball) and Wikipedia
  on the Galileo thermometer (named after Galileo, who found the idea it
  works on, but made by the Accademia del Cimento in Florence). The base,
  the cap and the empty tube are painted once (`ITEM.galileothermo`); the
  liquid and the bulbs are drawn live (`GG.HomeArt.galileoThermoLive`, from
  `A.drawItem` and the room's `drawEntry`). What's new keeps only the names
  of 1.377.0 and 1.377.1 (their lines are in `HISTORY.md`). Test:
  `tests26720/galileothermo.js` (outside the repo).
* **Archimedes, Galileo, Newton or Hooke? (v1.379)** - a force finders
  board, four people who found out how things move, float, fall and
  stretch, `src/game/forcepioneers.js` (`GG.ForcePioneers`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `forcepioneers`, ids `uh-`), at the 306th table slot, on the rules
  of all 14, north-west of the house at -2200,-2200 in
  the tundra, about 3,110 px away. Three cards for each of four: Archimedes (born in
  Syracuse, in Sicily, about 287 BC; the water screw named after him; he
  moved a loaded ship across land with pulleys), Galileo (born in Pisa in
  1564; he rolled balls down ramps to slow their fall so he could study it;
  he found four moons going round Jupiter), Newton (born on 25 December
  1642 at Woolsthorpe; the same gravity felt on Earth keeps the planets
  going round the Sun; he spread light into colours with prisms and built
  the first reflecting telescope) and Hooke (his law: pull a spring twice
  as hard and it stretches twice as far; he named the little boxes in cork
  cells; he built an air pump with Robert Boyle). The board is four little
  windows, and the card's one lights up in gold and comes to life: a screw
  lifts water (`GG.ForcePioneers.lift(t)`), a ball rolls down a ramp,
  faster and faster (`GG.ForcePioneers.roll(t)`), a planet goes round the
  Sun (`GG.ForcePioneers.orbit(t)`) and a spring stretches, then stretches
  twice as far with two weights (`GG.ForcePioneers.stretch(t)`). Eight
  questions, one a day, and fifteen facts in the notebook under Forces and
  magnets. Facts from the University of St Andrews' MacTutor on
  Archimedes, Galileo and Hooke, the High Altitude Observatory on Newton,
  the UC Museum of Paleontology on Hooke and physics.info on springs.
  Test: `tests26700/forcepioneers.js` (outside the repo).
* **A rock tumbler for your home (v1.378.1)** - after the hematite or
  bauxite board, a rock tumbler for the cottage, in Decorate my home under
  Things (`rocktumbler`, 25 sparkles, for the floor, with a New label): a
  little box with two rollers, and on them a rubber barrel, seen end on,
  with stones, grit and water inside. The barrel turns once every 2.4
  seconds and the stones are carried up its side and tumble back down
  (`GG.HomeArt.rockTumblerAt(t, day)`). Each week of the garden the grit
  is finer, coarse, medium, fine and then polish, shown by four little
  lights on the box, and the stones go from dull and many-sided to round
  and shiny by the fourth week; then rough ones go in again
  (`GG.HomeArt.rockTumblerWeek(day)`). From Geology.com on rock tumblers
  (coarse grit for one or two weeks, then medium, fine and polish for a
  week each; the stones come out rounded and brightly polished) and the
  International Gem Society (tumbling is like a stream or a beach rounding
  stones, much faster, about a month in all). The box, the rollers and the
  lights' sockets are painted once (`ITEM.rocktumbler`); the barrel, the
  stones and the lit light are drawn live (`GG.HomeArt.rockTumblerLive`,
  from `A.drawItem` and the room's `drawEntry`). What's new keeps only the
  names of 1.376.0 and 1.376.1 (their lines are in `HISTORY.md`). Test:
  `tests26680/rocktumbler.js` (outside the repo).
* **Hematite, bauxite, malachite or cassiterite? (v1.378)** - a board of
  four ores, the rocks and minerals that metals come from,
  `src/game/ores.js` (`GG.Ores`, on `GG.pickTable` with its usual answers
  and buttons, save key, card and screen `ores`, ids `ug-`), at the 305th
  table slot, on the rules of all 14, west of the house at -2920,-1000 in
  the desert, about 3,090 px away. Three cards for each of four:
  hematite (it always leaves a reddish streak; one of the commonest
  minerals on Mars; used as red paint for at least 40,000 years), bauxite
  (it forms in warm, wet places, where rain washes much of the soil away;
  some is full of tiny round grains; making metal from it takes a huge
  amount of electricity), malachite (bright green with bands of greens;
  one of the first ores used for copper; made into gems, carvings and
  green paint) and cassiterite (so heavy and hard that it collects in
  stream beds as stream tin; about seven times as heavy as the same amount
  of water; its rare clear crystals sparkle almost like a diamond). The
  board is four little windows, and the card's one lights up in gold and
  comes to life: a red streak is drawn on a white tile
  (`GG.Ores.streak(t)`), rain falls on warm hills (`GG.Ores.rain(t)`),
  green bands swirl (`GG.Ores.swirl(t)`) and heavy dark grains sink in a
  stream (`GG.Ores.sink(t)`). Eight questions, one a day, and fifteen facts
  in the notebook under Rocks and the Earth. Facts from Geology.com on
  hematite, bauxite, malachite and cassiterite. Test: `tests26660/ores.js`
  (outside the repo).
* **A Newton's cradle for your home (v1.377.1)** - after the bronze or
  brass board, a Newton's cradle for the cottage, in Decorate my home
  under Things (`newtoncradle`, 25 sparkles, for the floor, with a New
  label): five steel balls hanging in a row from a steel frame on a
  wooden base, just touching. An end ball swings out and back, knocks the
  row, and the ball at the other end swings out to the same height while
  the three between stay still, and back again; three times round with
  one ball, then three with two, when two swing out at the other end
  (`GG.HomeArt.newtonCradleAt(t)`, a swing every 0.55 s). From Virginia
  Tech's physics demonstrations (the same number of balls go up on the
  other side to about the same height; momentum and energy are passed
  on) and Wikipedia's Newton's cradle (the balls are usually steel). The
  frame is painted once (`ITEM.newtoncradle`); the threads and balls are
  drawn live (`GG.HomeArt.newtonCradleLive`, from `A.drawItem` and the
  room's `drawEntry`). What's new keeps only the names of 1.375.0 and
  1.375.1 (their lines are in `HISTORY.md`). Test:
  `tests26640/newtoncradle.js` (outside the repo).
* **Bronze, brass, steel or pewter? (v1.377)** - a board of four alloys,
  metals mixed with other elements, `src/game/alloys.js` (`GG.Alloys`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `alloys`, ids `uf-`), at the 304th table slot, on the rules of
  all 14, east of the house at 2960,-840 in the rainforest, about 3,080 px
  away. Three cards for each of four: bronze (big church bells are cast
  from bell metal, a bronze with nearly a quarter tin; the Bronze Age;
  with about 5 per cent tin it is harder than copper), brass (trumpets,
  trombones and many saxophones; golden, about two parts copper to one
  of zinc; doorknobs, locks, hinges and little gears), steel (girders for
  bridges and electricity pylons; bicycle chains and cutting tools;
  stainless steel, with chromium, does not rust) and pewter (little
  figures, game pieces and models; it melts at only about 170 to 230
  degrees Celsius; a pewter bell does not ring clearly unless it is made
  very cold). The board is four little windows, and the card's one lights
  up in gold and comes to life: a big bell swings and rings
  (`GG.Alloys.swing(t)`), a trumpet plays (`GG.Alloys.toot(t)`), a train
  crosses a steel bridge (`GG.Alloys.cross(t)`) and a shine runs across a
  little pewter cat (`GG.Alloys.shine(t)`). Eight questions, one a day,
  and fifteen facts in the notebook under Materials. Facts from the Royal
  Society of Chemistry's periodic table pages on tin and iron, the
  University of Cambridge's Department of Materials Science and
  Metallurgy on bell bronze and on stainless steels, and Wikipedia on
  brass and pewter. Test: `tests26620/alloys.js` (outside the repo).
* **Iceland spar for your home (v1.376.1)** - after the quartz or mica
  board, a piece of Iceland spar for the cottage, in Decorate my home under
  Things (`icespar`, 25 sparkles, for the floor, with a New label): a clear
  crystal of calcite on a little turning stand on a wooden plinth, over a
  white card with one black dot. The stand turns once every 16 seconds
  (`GG.HomeArt.iceSparAt(t)`), and through the crystal the one dot looks
  like two: one stays where it is, the other goes round it, always the same
  way across the crystal. A red mark on the card's rim shows the stand
  turning. Iceland spar is the clear, colourless kind of calcite, named
  after Iceland, where there is a lot of it, and it splits light into two
  rays, so what is seen through it looks doubled (Wikipedia, Iceland spar);
  as the crystal turns, one image stays still and the other goes round it
  (Florida State University's Molecular Expressions primer on Iceland
  spar). The plinth, the stand and its card are painted once
  (`ITEM.icespar`); the crystal, the dots and the mark are drawn live
  (`GG.HomeArt.iceSparLive`, from `A.drawItem` and the room's
  `drawEntry`). What's new keeps only the names of 1.374.0 and 1.374.1
  (their lines are in `HISTORY.md`). Test: `tests26600/icespar.js`
  (outside the repo).
* **Quartz, feldspar, mica or calcite? (v1.376)** - a board of four of
  the commonest minerals in rocks, `src/game/rockminerals.js`
  (`GG.RockMinerals`, on `GG.pickTable` with its usual answers and
  buttons, save key, card and screen `rockminerals`, ids `ue-`), at the
  303rd table slot, on the rules of all 14,
  east of the house at 3000,120 in the rainforest, about 3,000 px away.
  Three cards for each of four: quartz (most of our glass comes from it;
  its crystals help clocks and radios to work; six-sided crystals with
  pointed ends), feldspar (over half of the Earth's crust; its name from
  the German for field and crystal; moonstone is a kind of it), mica
  (big clear sheets were once windows, called Muscovy glass; its flakes
  make the sparkle in pretend snow; it peels apart like the pages of a
  book) and calcite (it fizzes with a drop of weak acid; corals, snails
  and clams build their shells of it; it makes the decorations in caves).
  The board is four little windows, and the card's one lights up in gold
  and comes to life: a glint of light runs up a quartz crystal
  (`GG.RockMinerals.glint(t)`), a moonstone shimmers on a slab of granite,
  the top sheet of mica peels off (`GG.RockMinerals.peel(t)`) and a drop
  falls on calcite and it fizzes (`GG.RockMinerals.drip(t)`). Eight
  questions, one a day, and fifteen facts in the notebook under Rocks and
  the Earth. Facts from the University of Minnesota's Common Minerals
  pages on quartz, potassium feldspar, muscovite and calcite, and
  Geology.com on muscovite. Test: `tests26580/rockminerals.js` (outside
  the repo).
* **Prairie dogs by the gate (v1.375.1)** - after the prairie or steppe
  board, a little town of three black-tailed prairie dogs just outside the
  garden, out to the right of the gate (`World.prairiedogs`, a prop of
  its own, `prairiedogs` in `src/render/propart.js`, set down without
  rolling the dice and not solid; the flowers, tufts and reeds just where
  their mounds are go). Each sits up on its mound by its burrow, and every
  8 seconds a jump-yip goes through them like a wave: one stretches up
  tall, its arms out and its head back, its mouth open in a wee-oo, then
  the next and the next, 0.4 s apart, from the left and then from the
  right (`GG.PrairieDogs.up(t, i)` on `GG.FX.pdClock`). At night only the
  mounds show, and for less motion they sit still. The first time she
  stands by them, by day, a note says what they are doing
  (`Save.data.seenPrairieDogs`). From National Geographic (2014) on James
  Hare's work at the University of Manitoba: jump-yips spread through a
  colony like a wave through a crowd, and help a prairie dog find out how
  many neighbours are about and paying attention. What's new keeps only
  the names of 1.373.0 and 1.373.1 (their lines are in `HISTORY.md`).
  Test: `tests26560/prairiedogs.js` (outside the repo).
* **Prairie, steppe, pampas or savanna? (v1.375)** - a board of the
  world's great grasslands, `src/game/grasslands.js` (`GG.Grasslands`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `grasslands`, ids `ud-`), at the 302nd table slot, on the rules
  of all 14,
  west of the house at -3000,0 in the desert, about 3,000 px away.
  Three cards for each of four: the prairie (grasses in North America
  2 metres tall or more; more than three quarters of each tall grass
  under the ground, in its roots; a French name, from the Latin for a
  meadow), the steppe (known for short grasses; a Russian name; about
  8,000 km from Hungary to north-east China), the pampas (a name from
  Quechua for a flat, endless plain; across Argentina from the Atlantic,
  into Uruguay and southern Brazil; pampas grass, with feathery plumes up
  to 3 metres, named after them) and the savanna (single trees dotted
  across it; almost half of Africa; a name that came through Spanish
  from the Taino people of the Caribbean). The board is four little
  windows, and the card's one lights up in gold and comes to life: tall
  grass sways round a little person (`GG.Grasslands.sway(t)`), clouds
  drift over short grass and a round felt tent
  (`GG.Grasslands.drift(t)`), pampas plumes wave in the breeze, and a
  giraffe strolls past the flat-topped trees (`GG.Grasslands.stroll(t)`).
  Eight questions, one a day, and fifteen facts in the notebook under
  Landscapes. Facts from the University of California Museum of
  Paleontology on the grassland biome, the US National Park Service on
  the Flint Hills tallgrasses, Merriam-Webster and Dictionary.com on the
  four names, Wikipedia on the Eurasian Steppe and the Cambridge
  University Botanic Garden on pampas grass. Test:
  `tests26540/grasslands.js` (outside the repo).
* **Model lungs for your home (v1.374.1)** - after the hiccup or yawn
  board, a new thing in Decorate my home, Model lungs (`lungmodel` in
  `src/data/homedecor.js`, 25 sparkles, for the floor): a clear bottle on
  a little wooden stand, like the model lung in Science Buddies' lung
  model activity. The bottle is the ribcage; a forked tube through its
  cork, the windpipe, holds two balloons, the lungs; and a rubber sheet
  over its open bottom is the diaphragm. When the sheet is pulled down
  there is more room inside, so air comes in and the balloons fill; when
  it goes back up, the air goes out again. It breathes 15 times a minute,
  one breath every 4 seconds (`GG.HomeArt.LUNG_MODEL`,
  `GG.HomeArt.lungModelAt(t)`), inside the 12 to 20 breaths a minute that
  the American Lung Association gives for a grown-up at rest. The stand,
  the bottle and the tube are painted once (`ITEM.lungmodel` in
  `src/render/homeart.js`); the balloons and the sheet are drawn live by
  `GG.HomeArt.lungModelLive`, in Decorate my home and in her room
  (`src/game/house.js`). What's new keeps only the names of 1.372.0 and
  1.372.1 (their lines are in `HISTORY.md`). Test:
  `tests26520/lungmodel.js` (outside the repo).
* **Hiccup, yawn, shiver or goosebumps? (v1.374)** - a board of things
  the body does by itself, `src/game/bodyactions.js` (`GG.BodyActions`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `bodyactions`, ids `uc-`), at the 301st table slot, on the rules
  of all 14,
  east of the house at 2920,-680 in the rainforest, about 3,000 px away.
  Three cards for each of four: a hiccup (air rushes in and the throat
  snaps shut with a hic; the diaphragm under the lungs pulls down harder
  than usual; babies hiccup much more than grown-ups), a yawn (seeing,
  hearing or reading about one can make you yawn; dogs catch them from
  their owners; one idea is that yawning cools the brain), a shiver
  (muscles tightening fast, over and over, to make heat; sensors all over
  the body notice the cold; all mammals, and birds too) and goosebumps
  (the medical name, from the Latin for skin and goose; a furry animal
  fluffs up its fur to trap warm air; moving music can bring them on).
  The board is four little windows, and the card's one lights up in gold
  and comes to life: the diaphragm jumps down with a hic
  (`GG.BodyActions.jump(t)`), a face yawns wide (`GG.BodyActions.mouth(t)`),
  a child shakes in the snow (`GG.BodyActions.shake(t)`) and hairs stand
  up on the skin (`GG.BodyActions.stand(t)`). Eight questions, one a day,
  and thirteen facts in the notebook under Your body. Facts from
  Scientific American and National Geographic on hiccups, Ask A Biologist
  on yawning, The Conversation on shivering, and Harvard Health and the
  Smithsonian's Human Origins Program on goosebumps. Test:
  `tests26500/bodyactions.js` (outside the repo).
* **Antlers to wear (v1.373.1)** - after the headgear board, a new
  accessory in My character, Antlers (`antlers` in `GG.LOOKS.ACCS`, after
  Cat ears): a band over the head, like the headband's, in the
  accessory's colour, with two branching antlers in an antler's own brown
  (`ANTLER`, `ANTLER_D`), drawn from the front, the side (the far one in
  a darker brown) and behind by `drawAcc` in `src/render/playerart.js`.
  They are like a reindeer's: in reindeer both the males and the females
  grow antlers (the American Museum of Natural History). The antlers
  reach up to about 48 px above the feet at scale 1, inside the sprite's
  box, and their tile in My character shows a little more above the head
  (`src/ui/charselect.js`). Surprise me can pick them too. What's new
  keeps only the names of 1.371.0 and 1.371.1 (their lines are in
  `HISTORY.md`). Test: `tests26480/antlers.js` (outside the repo).
* **Antler, horn, ossicone or pronghorn? (v1.373)** - a headgear board,
  `src/game/headgear.js` (`GG.HeadGear`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `headgear`, ids `ub-`),
  at the 300th table slot, on the rules of all 14,
  west of the house at -2760,-1120 in the desert, about 2,980 px away.
  Three cards for each of four kinds of headgear that animals grow:
  antlers (an elk's can grow about an inch a day; grown under soft
  velvet; on female reindeer too), horns (a bone core in keratin, like
  fingernails; on cows, goats and their relatives; never shed, growing
  all through life), ossicones (every giraffe is born with them, lying
  flat; only on giraffes and okapis; cartilage that hardens into bone)
  and the pronghorn's (on just one animal alive today; its keratin cover
  shed every year; a cover that branches). The board is four little
  windows, and the card's one lights up in gold and comes to life: a
  deer's antlers grow in velvet, turn to bare bone and fall
  (`GG.HeadGear.antlerAt(t)`), a goat keeps its horns through summer
  and snow, a newborn giraffe's ossicones stand up
  (`GG.HeadGear.upright(t)`) and a pronghorn's cover lifts off and a new
  one grows (`GG.HeadGear.cover(t)`). Eight questions, one a day, and
  thirteen facts in the notebook under Animals. Facts from the American
  Museum of Natural History and the US National Park Service on horns and
  antlers, and the Giraffe Conservation Foundation on ossicones. Test:
  `tests26460/headgear.js` (outside the repo).
* **A gear drawing set for your home (v1.372.1)** - after the maths
  makers board, a gear drawing set in Decorate my home, under Things
  (`geardraw`, 25 sparkles): a little drawing board on a wooden stand,
  with a clear ring of 96 teeth pinned to its paper and three coloured
  pens on its foot. A toothed wheel rolls round inside the ring, and a pen
  in one of its holes draws a looping curve (a hypotrochoid). The two
  numbers of teeth cut down to lowest terms give the loops and how many
  times the wheel goes round before the curve closes: 60 teeth make 8
  loops in 5 times round, 40 teeth 12 loops in 5, and 72 teeth 4 loops
  in 3 (Craig Kaplan, University of Waterloo, on Spirograph curves,
  Bridges 2016). Each pattern takes 2 seconds a time round, stays 2
  seconds and is wiped for the next, in another colour
  (`GG.HomeArt.gearDrawAt(t)`, `GG.HomeArt.gearDrawPen`). The board, its
  stand and the ring are painted once (`ITEM.geardraw`); the pen's line
  and the wheel are drawn live (`GG.HomeArt.gearDrawLive`). What's new
  keeps only the names of 1.370.0 and 1.370.1 (their lines are in
  `HISTORY.md`). Test: `tests26440/geardraw.js` (outside the repo).
* **Pythagoras, Euclid, Al-Khwarizmi or Lovelace? (v1.372)** - a maths
  makers board, `src/game/mathpioneers.js` (`GG.MathPioneers`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `mathpioneers`, ids `ua-`, the two-letter ids starting with q
  being all used), at the 299th table slot, on the rules of all 14,
  north-west of the house at -2360,-1760 in the taiga, about 2,940 px away.
  Three cards for each of four people whose ideas shaped mathematics:
  Pythagoras (born on Samos; the rule about the squares on a right-angled
  triangle's sides; strings that sound in tune), Euclid (the Elements in
  thirteen books; a teacher in Alexandria; at the centre of maths teaching
  for about 2,000 years), Al-Khwarizmi (algebra from al-jabr in his book's
  title; algorithm from his name; the numbers we write, zero and all,
  brought to Europe) and Ada Lovelace (her notes of 1843 on Charles
  Babbage's Analytical Engine; a machine that might write music; the poet
  Lord Byron's daughter). The board is four little windows, and the
  card's one lights up in gold and its work comes to life: the squares on
  a 3, 4, 5 triangle's sides glow in turn, a compass draws a circle
  (`GG.MathPioneers.drawn(t)`), the digits we write appear one by one
  (`GG.MathPioneers.written(t)`) and a card with holes runs through an
  engine as its wheels turn. Eight questions, one a day, and thirteen
  facts in the notebook under Numbers and data. Facts from MacTutor, the
  University of St Andrews' history of mathematics. Test:
  `tests26420/mathpioneers.js` (outside the repo).
* **A blinking light kit for your home (v1.371.1)** - after the circuit
  parts board, a blinking light kit in Decorate my home, under Things
  (`blinker`, 25 sparkles): a little green circuit board on short legs
  with a battery pack, a resistor, a capacitor and a red LED. The battery
  charges the capacitor through the resistor along a capacitor's curve,
  fast at first and then more slowly, about 63% full after one time
  constant (0.8 seconds here); at 90% it empties through the LED, which
  flashes, and it begins again, about every 2 seconds
  (`GG.HomeArt.blinkerAt(t)`). The board, the battery, the resistor and
  the capacitor's case are painted once (`ITEM.blinker`); the charge in
  the capacitor and the LED are drawn live (`GG.HomeArt.blinkerLive`).
  What's new keeps only the names of 1.369.0 and 1.369.1 (their lines are
  in `HISTORY.md`). Test: `tests26400/blinker.js` (outside the repo).
* **Resistor, capacitor, diode or transistor? (v1.371)** - a circuit parts
  board, `src/game/circuitparts.js` (`GG.CircuitParts`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen
  `circuitparts`, ids `qt-`), at the 298th table slot, on the rules of all
  14, west of the house at -2920,280 in the desert, about 2,930 px away.
  Three cards for each of four little parts found inside electronics: the
  resistor (its coloured stripes a code for how strongly it holds back the
  current; wired with an LED to keep its current small; measured in
  ohms), the capacitor (two plates close together but kept apart; storing
  energy for a camera's flash; the Leyden jar of the 1740s), the diode
  (current through it one way only; its name from the Greek for two and
  path, its ends the anode and the cathode; an LED is one) and the
  transistor (a switch with no moving parts; the first working one made
  at Bell Labs in 1947; billions on one chip). The board is four little
  windows, and the card's one lights up in gold and comes to life: a
  little current goes slowly through a resistor to an LED, charge piles
  up on a capacitor's plates and goes all at once in a flash
  (`GG.CircuitParts.charge(t)`), current goes through a diode one way and
  is stopped the other, and a transistor switches a lamp on and off
  (`GG.CircuitParts.switchedOn(t)`). Eight questions, one a day, and
  thirteen facts in the notebook under Electricity. Facts from SparkFun
  and Wikipedia. Test: `tests26380/circuitparts.js` (outside the repo).
* **A tide clock for your home (v1.370.1)** - after the coast waters
  board, a tide clock in Decorate my home, under Things (`tideclock`, 25
  sparkles, for the wall): a round clock with one hand that goes round
  clockwise once every 12 hours and 25 minutes of her garden's time,
  counted on across the days (`GG.HomeArt.tideClockMinutes()`), the time
  from one high tide to the next on coasts with two tides a day. It
  points to the blue wave at the top at high tide and to the sand at the
  bottom at low tide, and the sea in a little window under the face rises
  and falls with it (`GG.HomeArt.tideClockAt(m)`). The face and the
  window's frame are painted once (`ITEM.tideclock`); the hand and the
  sea are drawn live (`GG.HomeArt.tideClockLive`). What's new keeps only
  the names of 1.368.0 and 1.368.1 (their lines are in `HISTORY.md`).
  Test: `tests26360/tideclock.js` (outside the repo).
* **Delta, estuary, fjord or lagoon? (v1.370)** - a coast waters board,
  `src/game/coastwaters.js` (`GG.CoastWaters`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `coastwaters`, ids
  `qs-`), at the 297th table slot, on the rules of all 14,
  west of the house at -2880,520 in the desert, about 2,930 px away.
  Three cards for each of four places where rivers, ice and the sea shape
  the coast: the delta (named after a triangle-shaped Greek letter; new
  land built from the mud a slowing river drops; the Mississippi's shaped
  like a bird's foot), the estuary (fresh river water mixing with the sea
  into brackish water; calm, safe water for small fish, shellfish and
  migrating birds; big cities grown up around them), the fjord (a deep,
  steep-sided valley a glacier carved and the sea flooded; its name from
  Norwegian, from an old word for water crossed by boat; usually deepest
  far inland) and the lagoon (kept apart from the open sea by a reef or a
  sandbar; the water in the middle of an atoll; from the Italian laguna, a
  pond or lake). The board is four little windows, and the card's one
  lights up in gold and comes to life: water runs down a delta's channels,
  the salt water comes and goes with the tide in an estuary
  (`GG.CoastWaters.tide(t)`), a little boat sails up a fjord, and waves
  break on a reef while the lagoon behind it stays calm. Eight questions,
  one a day, and fourteen facts in the notebook under Rivers and oceans.
  Facts from National Geographic Education, Wikipedia and NOAA's National
  Ocean Service. With so many things to do in the desert now, the map's
  Desert name may go up to 100 px along to find a place clear of their
  dots (`MAP_NAMES` in `src/main.js`), as the Taiga's and the Tundra's
  do. Test: `tests26340/coastwaters.js` (outside the repo).
* **A balance scale for your home (v1.369.1)** - after the weights board,
  a balance scale in Decorate my home, under Things (`balancescale`, 25
  sparkles): a pound weight on the left pan, and on the right, one by one
  every half second, little ounce weights. Until there are sixteen the
  pound is heavier and its side stays down, the beam rising a little with
  each one; with the sixteenth it comes level, because sixteen ounces make
  a pound. Then the ounces are lifted off and it begins again, every 11
  seconds (`GG.HomeArt.balanceScaleAt(t)`). Only the stand is painted once
  (`ITEM.balancescale`); the beam, the pans and the weights are drawn live
  (`GG.HomeArt.balanceScaleLive`). What's new keeps only the names of
  1.367.0 and 1.367.1 (their lines are in `HISTORY.md`). Test:
  `tests26320/balancescale.js` (outside the repo).
* **Ounce, pound, stone or ton? (v1.369)** - a weights board,
  `src/game/weightunits.js` (`GG.WeightUnits`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `weightunits`, ids
  `qr-`), at the 296th table slot, on the rules of all 14,
  west of the house at -2840,680 in the desert, about 2,920 px away.
  Three cards for each of four old units of weight: the ounce (from the
  Latin uncia, a twelfth part, like the inch; oz from the Italian onza;
  sixteen to a pound), the pound (lb from the Latin libra; a name for
  money too; fourteen to a stone), the stone (named after stones used as
  weights; its size once changing with the goods and the place; two to a
  quarter) and the ton (from the same word as the tun, a huge vessel for
  liquids; a long British ton of 2,240 pounds and an American one of
  2,000; twenty hundredweight). The board is four little windows, each a
  scale, and the card's one lights up in gold as its weight lands and the
  needle swings, further the heavier it is (`GG.WeightUnits.landing(k, t)`).
  Eight questions, one a day, and twelve facts in the notebook under
  Shapes and measures. Facts from the University of Nottingham, The
  Saturday Evening Post, Merriam-Webster, Ask Dr. Universe and Wikipedia.
  Test: `tests26300/weightunits.js` (outside the repo).
* **A marble run for your home (v1.368.1)** - after the friction board, a
  marble run in Decorate my home, under Things (`marblerun`, 30
  sparkles): a wooden frame with four sloping ramps, one under the other.
  A glass marble rolls down each ramp in turn, speeding up as it goes,
  drops onto the next and rolls back the other way; at the bottom a
  little lift carries it back up, and it hops onto the top ramp to go
  round again, every 7.4 seconds (`GG.HomeArt.marbleRunAt(t)`). It turns
  as it rolls, without slipping, once round for every length of its own
  edge, and the ramps take it as far right as left, so it is turned just
  as it was each time round. Only the frame and the ramps are painted
  once (`ITEM.marblerun`); the marble and the lift's cup are drawn live
  (`GG.HomeArt.marbleRunLive`). What's new keeps only the names of 1.366.0
  and 1.366.1 (their lines are in `HISTORY.md`). Test:
  `tests26280/marblerun.js` (outside the repo).
* **Static, sliding, rolling or fluid? (v1.368)** - a friction board,
  `src/game/frictionkinds.js` (`GG.FrictionKinds`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen
  `frictionkinds`, ids `qq-`), at the 295th table slot, on the rules of
  all 14, north-west of the house at -2480,-1520 in the taiga, about
  2,910 px away.
  Three cards for each of four kinds of friction: static friction, which
  holds still things still (a heavy chest of drawers; a book on a table;
  the strongest kind), sliding friction, as solid surfaces rub past each
  other (a pencil on paper; a puck on the ice; hands rubbed warm),
  rolling friction, as something rolls (wheels on a road; a bowling
  ball; a toy car; the weakest kind) and fluid friction, as something
  moves through air or water (a swimmer; a skydiver; a submarine). The
  board is four little windows, and the card's one comes to life in gold
  (a push that never moves the chest, a puck that slides and slows to a
  stop, `GG.FrictionKinds.slide(t)`, a wheel that rolls along turning, a
  submarine with the water streaming past). Eight questions, one a day,
  and eleven facts in the notebook under Forces and magnets. Facts from
  ACCESS Virtual Learning, Science Notes, YourDictionary and the Georgia
  Tech Physics Book. Test: `tests26260/frictionkinds.js` (outside the
  repo).
* **A metronome for your home (v1.367.1)** - after the note lengths board,
  a metronome in Decorate my home, under Things (`metronome`, 25
  sparkles): a wooden case like a little pyramid, with a pendulum arm
  that swings from side to side, one swing for each beat, and a brass
  weight on the arm. The weight slowly slides up and down the arm, and as
  on a real metronome the higher it is, the slower the beat: from 120
  beats a minute at the bottom to 60 at the top and back, over 30 seconds
  (`GG.HomeArt.metronomeAt(t)`, its beats counted smoothly so the arm
  never jumps). Only the case is painted once (`ITEM.metronome`); the arm
  and its weight are drawn live (`GG.HomeArt.metronomeLive`). Facts from
  Wikipedia's Metronome page. What's new keeps only the names of 1.365.0
  and 1.365.1 (their lines are in `HISTORY.md`). Test:
  `tests26240/metronome.js` (outside the repo).
* **Semibreve, minim, crotchet or quaver? (v1.367)** - a note lengths
  board, `src/game/notevalues.js` (`GG.NoteValues`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen `notevalues`,
  ids `qp-`), at the 294th table slot, on the rules of all 14,
  north-west of the house at -1840,-2200 out on the tundra, about 2,870 px
  away.
  Three cards for each of four musical notes that show how long a sound
  lasts: the semibreve (an American whole note; the only one with no
  stem; half of an older note, the breve, from the Latin for short), the
  minim (named for the smallest, as it was once the shortest note; an
  open head with a stem; an American half note), the crotchet (from the
  Old French for a little hook; one beat in four-four time; a noire,
  black, in French) and the quaver (from a word meaning to tremble; a
  flag on the right of its stem; joined to others by beams). The board is
  four little windows, each a bar of music in four beats: one semibreve,
  two minims, four crotchets or eight quavers, and the card's one lights
  up in gold and plays, each note turning orange as its beat comes round
  (`GG.NoteValues.playing(k, t)`, one bar every 2.4 seconds). Eight
  questions, one a day, and eleven facts in the notebook under Light and
  sound. Facts from the Open University, musicteachers.co.uk, teoria.com,
  MusicRadar, The Saturday Evening Post, Wikipedia and Classical Music
  magazine. Test: `tests26220/notevalues.js` (outside the repo).
* **Wind chimes for your home (v1.366.1)** - after the named winds board,
  wind chimes to hang on the wall in Decorate my home, under Things
  (`windchimes`, 20 sparkles): five silver tubes of different lengths on
  strings from a wooden ring, with a little wooden sail in the middle.
  Each swings gently like a pendulum, and the longer ones swing more
  slowly, each swing taking a time that grows with the square root of
  its length (`GG.HomeArt.windChimesAt(t)`). Only the hook is painted once
  (`ITEM.windchimes`); the ring, the tubes and the sail are drawn live
  (`GG.HomeArt.windChimesLive`, with the other moving things on the wall
  in `GG.House.drawWallLive`). What's new keeps only the names of 1.364.0
  and 1.364.1 (their lines are in `HISTORY.md`). Test:
  `tests26200/windchimes.js` (outside the repo).
* **Mistral, sirocco, harmattan or monsoon? (v1.366)** - a named winds
  board, `src/game/namedwinds.js` (`GG.NamedWinds`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen `namedwinds`,
  ids `qo-`), at the 293rd table slot, on the rules of all 14,
  north-west of the house at -1960,-2080 out on the tundra, about 2,860 px
  away.
  Three cards for each of four winds with names of their own: the
  mistral, cold and dry from the north (down a river valley in southern
  France to the sea; the leaning trees and open bell towers of Provence;
  a name meaning masterly), the sirocco, hot from the Sahara to southern
  Europe (red sand in its rain; damp after crossing the sea; the jugo and
  the marin), the harmattan, dry over West Africa (its dust far out over
  the Atlantic; late November to mid-March; a haze like fog) and the
  monsoon, which turns with the seasons (from the Arabic mausim; arriving
  in India; land warming faster than the sea). The board is four little
  windows, and the card's one comes to life in gold (trees bend in the
  wind, dust drifts north over the sea, a haze comes and goes over the
  Sun, the wind turns round with the rain). Eight questions, one a day,
  and fourteen facts in the notebook under Weather and ice. Facts from
  Infoplaza, SKYbrary, Wikipedia and the Met Office. Test:
  `tests26180/namedwinds.js` (outside the repo).
* **A rocking camel for your home (v1.365.1)** - after the camel cousins
  board, a wooden rocking camel in Decorate my home, under Things
  (`rockcamel`, 30 sparkles): a toy Bactrian camel, with its two humps and
  a red blanket between them, on two curved rockers that gently rock it to
  and fro, once every 2.4 seconds. The rockers are an arc of a circle with a
  radius of 42 px, and they roll along the floor as they rock, as
  real ones do, so their lowest point always touches it
  (`GG.HomeArt.rockCamelAt(t)`). Only its shadow is painted once
  (`ITEM.rockcamel`); the camel and its rockers are drawn live
  (`GG.HomeArt.rockCamelLive`). What's new keeps only the names of 1.363.0
  and 1.363.1 (their lines are in `HISTORY.md`). Test:
  `tests26160/rockcamel.js` (outside the repo).
* **Dromedary, Bactrian, llama or alpaca? (v1.365)** - a camel cousins
  board, `src/game/camelids.js` (`GG.Camelids`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen `camelids`,
  ids `ql-`), at the 292nd table slot, on the rules of all 14,
  north-east of the house at 2160,-1800 in the taiga, about 2,810 px away.
  Three cards for each of four members of the camel family: the
  dromedary, with one hump (northern Africa and south-western Asia; the
  taller camel, with short, light hair; brought to Australia too), the
  Bactrian camel, with two (its shaggy winter coat; its freezing
  winters; the Gobi Desert), the llama, with ears shaped like bananas
  (the bigger of the Andes cousins; carrying a quarter of its weight; the
  Inca's silver) and the alpaca, with its soft, fine fleece (about 22
  colours; the smallest of the family that people keep; the huacaya and
  the suri). The board is four little windows, and the card's one comes
  to life in gold (a dromedary walks across the dunes, snow falls on a
  Bactrian camel, a llama climbs a mountain path with its packs, an
  alpaca hums). Eight questions, one a day, and twelve facts in the
  notebook under Kinds of animal. Facts from the San Diego Zoo Wildlife
  Alliance Library, National Geographic, Discover Wildlife, DesertUSA,
  PBS and the Smithsonian's National Zoo. Test: `tests26140/camelids.js`
  (outside the repo).
* **An Earth history clock for your home (v1.364.1)** - after the deep
  time board, a round clock to hang on the wall in Decorate my home, under
  Things (`eonclock`, 25 sparkles): its face is split into the four eons,
  each wedge as big as the time it lasted (536, 1,531, 1,961 and 539
  million years, from the Geological Survey of Western Australia's dates),
  so the Proterozoic takes up nearly half of it. The face is painted once
  (`ITEM.eonclock`); its one hand drawn live sweeps through all of Earth's
  history every 24 seconds, as if it were one day, and the eon it is in
  glows (`GG.HomeArt.eonClockLive`, from `eonClockAt(t)`, drawn with the
  other moving things on the wall in `GG.House.drawWallLive`). What's new
  keeps only the names of 1.362.0 and 1.362.1 (their lines are in
  `HISTORY.md`). Test: `tests26120/eonclock.js` (outside the repo).
* **Hadean, Archaean, Proterozoic or Phanerozoic? (v1.364)** - a deep
  time board, `src/game/eartheons.js` (`GG.EarthEons`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen
  `eartheons`, ids `qj-`), at the 291st table slot, on the rules of all
  14, east of the house at 2800,-240 in the rainforest, about 2,810 px
  away.
  Three cards for each of the four eons of Earth's history: the Hadean,
  Earth's first eon (the Earth forming; a zircon crystal from the Jack
  Hills about 4.4 billion years old; liquid water already), the Archaean
  (stromatolites 3.48 billion years old; air with almost no oxygen; a
  name from the Greek for ancient), the Proterozoic (Snowball Earth; the
  soft-bodied living things near its end; nearly 2 billion years long)
  and the Phanerozoic, the eon we live in (its name, visible life; most
  groups of animals turning up as fossils at its start; its three eras).
  The board is four little windows, and the card's one comes to life in
  gold (the Moon rises over a young sea, bubbles rise from layered
  mounds, a soft jelly-like living thing drifts, a butterfly crosses green
  land). Eight questions, one a day, and fourteen facts in the notebook
  under Rocks and the Earth. Facts from the Geological Survey of Western
  Australia, Smithsonian Magazine, Live Science, the University of
  California Museum of Paleontology, the American Society for
  Microbiology, Space.com, Maricopa Open Digital Press and the Digital
  Atlas of Ancient Life. Test: `tests26100/eartheons.js` (outside the
  repo).
* **A mountain height chart for your home (v1.363.1)** - after the high
  peaks board, a mountain height chart to hang on the wall in Decorate my
  home, under Things (`peakchart`, 25 sparkles): a framed picture of
  Kilimanjaro, Aconcagua, Elbrus and Kosciuszko side by side, all drawn to
  the same scale (24 px for 7,000 metres, with a mark for each 1,000), the
  three tall ones with snow on top. The chart is painted once
  (`ITEM.peakchart`); a little red flag drawn live climbs to the top of
  each in turn, 2 seconds on each (`GG.HomeArt.peakChartLive`, from
  `peakChartAt(t)`, drawn with the world winds map's arrows in
  `GG.House.drawWallLive`). What's new keeps only the names of 1.361.0 and
  1.361.1 (their lines are in `HISTORY.md`). Test:
  `tests26080/peakchart.js` (outside the repo).
* **Kilimanjaro, Aconcagua, Elbrus or Kosciuszko? (v1.363)** - a high
  peaks board, `src/game/continentpeaks.js` (`GG.ContinentPeaks`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `continentpeaks`, ids `qi-`), at the 290th table slot, on the
  rules of all 14, west of the house at -2760,320 in the desert, about
  2,780 px away.
  Three cards for each of four of the highest mountains of the
  continents: Kilimanjaro, the top of Africa (its three volcanic peaks;
  the largest free-standing volcanic mountain, alone above the plains; its
  snow and its ring of forest), Aconcagua, the top of the Americas (the
  highest outside Asia; the highest in the Southern and Western
  Hemispheres; first climbed in 1897), Elbrus, usually counted as the top
  of Europe (its two summits; a Land Rover driven to the top in 1997; its
  Balkar name, like a thousand mountains) and Kosciuszko, the top of
  mainland Australia (named in 1840 after a Polish hero; a chair lift and
  a 6-kilometre walk; the lowest of the four). The board is four little
  windows, and the card's one comes to life in gold (a cloud drifts past,
  a bird glides, a cable car climbs, a chair lift runs). Eight questions,
  one a day, and eleven facts in the notebook under Landscapes. Facts from
  UNESCO, Wikipedia, Live Science and National Geographic Education. Test:
  `tests26060/continentpeaks.js` (outside the repo).
* **A toy train set for your home (v1.362.1)** - after the electric
  travel board, a toy train set in Decorate my home, under Things
  (`trainset`, 30 sparkles): an oval of track on the floor, its sleepers
  and two rails painted once (`ITEM.trainset`), with a red electric engine
  and a blue and a green carriage running round it once every 8 seconds,
  drawn live (`GG.HomeArt.trainSetLive`, from `trainSetAt(t)`), each car
  drawn in the floor's own plane, squashed the way the oval is, and
  raised into a little block, the engine with a folding arm on its roof
  like the pantographs on the board. What's new keeps only the names of
  1.360.0 and 1.360.1 (their lines are in `HISTORY.md`). Test:
  `tests26040/trainset.js` (outside the repo).
* **Overhead wire, third rail, battery or maglev? (v1.362)** - an
  electric travel board, `src/game/electransport.js` (`GG.ElecTransport`,
  on `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `electransport`, ids `qh-`), at the 289th table slot, on the
  rules of all 14, north-west of the house at -2480,-1240 in the desert,
  about 2,770 px away.
  Three cards for each of four ways electric trains, buses and cars get
  the power to go: a wire over the track (a pantograph on a train's roof;
  a trolleybus's two poles, as a bus has no rails to send the power back;
  high-speed lines), an extra rail beside the track (shoegear sliding
  along it; Britain's network, the largest in the world; 750 volts), a
  battery carried on board (an electric car plugged in to charge; no
  exhaust; the charger inside it) and floating on magnets (a maglev train
  hovering about 5 inches above its track; rubbing only against the air;
  its extremely cold magnets). The board is four little windows, and the
  card's one comes to life in gold (a train runs under its wire, a shoe
  slides along its rail, a battery fills up, a maglev train floats). Eight
  questions, one a day, and eleven facts in the notebook under
  Electricity. Facts from Network Rail, Railway Technology, the US
  Department of Energy and Wikipedia. Test:
  `tests26020/electransport.js` (outside the repo).
* **A kaleidoscope for your home (v1.361.1)** - after the nature patterns
  board, a kaleidoscope on a little wooden stand in Decorate my home, under
  Things (`kaleidoscope`, 30 sparkles): a red tube with its eyepiece at the
  left end and a turning cell of coloured pieces at the right, and above
  it a round picture of what you would see through it, five pieces copied
  six times round, each with its mirror image, so the pattern has six
  mirrored parts. As the cell turns the pieces move in and out and across
  their part, and the pattern comes back the same every 30 seconds. David
  Brewster invented it in 1816 and named it from the Greek words for
  beautiful image viewer (the Huntington Library). Its shadow, stand, tube
  and the dark round picture are painted once (`ITEM.kaleidoscope`); the
  cell and the pattern are drawn live (`GG.HomeArt.kaleidoscopeLive`, from
  `kaleidoscopeAt(t)` and `kaleidoscopeCopies(t)`). What's new keeps only
  the names of 1.359.0 and 1.359.1 (their lines are in `HISTORY.md`).
  Test: `tests26000/kaleidoscope.js` (outside the repo).
* **Spirals, hexagons, branches or stripes? (v1.361)** - a nature
  patterns board, `src/game/naturepatterns.js` (`GG.NaturePatterns`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `naturepatterns`, ids `qg-`), at the 288th table slot, on the
  rules of all 14, north-west of the house at -1680,-2200 on the tundra,
  about 2,770 px away.
  Three cards for each of four patterns nature makes: spirals (snail
  shells, most coiling to the right; a hurricane's rain bands; the Milky
  Way's arms), hexagons (six-sided snowflakes; bees' wax comb; the jet
  stream round Saturn's north pole), branches (lightning reaching down;
  the air tubes in the lungs; streams joining like a tree's roots) and
  stripes (each zebra's own pattern; ripples in the sand; the rock layers
  of the Grand Canyon). The board is four little windows, and the card's
  one comes to life in gold (a spiral of stars turns, hexagons fill in,
  a branch splits and splits, ripples drift). Eight questions, one a day,
  and eleven facts in the notebook under Shapes and measures. Facts from
  NOAA, PBS NOVA, NASA, the University of Nottingham, the National
  Weather Service, NHLBI, Ohio University, the Smithsonian and the
  National Park Service. Test: `tests25980/naturepatterns.js` (outside
  the repo).
* **Cervical, thoracic, lumbar or sacral? (v1.360)** - a spine board,
  `src/game/spineparts.js` (`GG.SpineParts`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `spineparts`, ids
  `qf-`), at the 287th table slot, on the rules of all 14, west of the house at -2600,840 in the mountains,
  about 2,730 px away.
  Three cards for each of four parts of the spine: the cervical spine (the
  atlas, named after a Titan, holding up the skull; seven neck bones in a
  giraffe too; nodding yes and shaking no), the thoracic spine (the ribs
  joined to it; twelve bones in the middle of the back; its outward
  curve), the lumbar spine (five big bones; most of the body's weight; its
  inward curve) and the sacrum (a triangle bone; five vertebrae joined into
  one; part of the pelvis). The board is four little windows, and the
  card's one comes to life in gold (a head nods and shakes, the ribs rise
  and fall, a child lifts a box, five bones join into one). Eight
  questions, one a day, and ten facts in the notebook under Your body,
  with nothing about anything going wrong with a back. Facts from the
  Cleveland Clinic, the LibreTexts Human Anatomy Laboratory Manual and PBS
  Nature. Test: `tests25940/spineparts.js` (outside the repo).
* **Traction, saltation, suspension or solution? (v1.359)** - a river
  loads board, `src/game/riverloads.js` (`GG.RiverLoads`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `riverloads`, ids `qe-`), at the 286th table slot, on the rules
  of all 14, west of the house at -2720,160 in the desert, about
  2,720 px away.
  Three cards for each of the four ways a river carries its load:
  traction (boulders rolled or pushed along the bed; only when the river
  is high and fast; dragged along by the current), saltation (pebbles
  that hop along the bed; sand and gravel bouncing the way the water
  flows; a name from a Latin word for leaping), suspension (fine silt and
  clay held up in the water; a river brown after heavy rain; the Yellow
  River and its loess) and solution (minerals carried out of sight; chalk
  and limestone; hard water). The board is four little windows, and the
  card's one comes to life in gold (a boulder rolls, a pebble hops, mud
  drifts, specks fade into the water). Eight questions, one a day, and
  ten facts in the notebook under Rivers and oceans. Facts from Internet
  Geography, Oak National Academy, Seneca Learning, Merriam-Webster,
  NASA's Earth Observatory and the US Geological Survey. Test:
  `tests25900/riverloads.js` (outside the repo).
* **A binary clock for your home (v1.358.1)** - after the number bases
  board, a binary clock in Decorate my home, under Things (`binclock`, 30
  sparkles): a little dark panel on a wooden stand with two rows of lights.
  The top row of four shows the garden's hour (1 to 12) and the bottom row
  of six its minutes (0 to 59), in base 2, the lights worth 8, 4, 2 and 1,
  and 32, 16, 8, 4, 2 and 1 from left to right. The panel and its unlit
  lights are painted once (`ITEM.binclock`); the lit ones are drawn live
  (`GG.HomeArt.binClockLive`, from `binClockTime()`, from `GG.Time`).
  What's new keeps only the names of 1.356.0 and 1.356.1 (their lines are
  in `HISTORY.md`). Test: `tests25880/binclock.js` (outside the repo).
* **Base 2, base 10, base 12 or base 60? (v1.358)** - a number bases
  board, `src/game/numberbases.js` (`GG.NumberBases`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen
  `numberbases`, ids `qc-`), at the 285th table slot, on the rules of all
  14, north-east of the house at 1640,-2160 out on the tundra, about
  2,710 px away.
  Three cards for each of four bases people count in: base 2 (only 0 and
  1; how computers keep numbers, each digit a bit; 2 written 10), base 10
  (perhaps from counting on our fingers; the digits 0 to 9; a digit worth
  more by where it stands), base 12 (a dozen and a gross; counting the
  finger joints with the thumb; shared by 2, 3, 4 and 6) and base 60
  (seconds and minutes; degrees and minutes on a map; the smallest number
  that 1 to 6 all go into). The board is four little windows, and the
  card's one comes to life in gold (four lights count in binary, dots
  count to ten, a thumb counts twelve joints, a second hand goes round).
  Eight questions, one a day, and nine facts in the notebook under
  Numbers and data. Facts from Scientific American and Wikipedia. Test:
  `tests25860/numberbases.js` (outside the repo).
* **A world winds map for your home (v1.357.1)** - after the world winds
  board, a world winds map to hang on the cottage wall, in Decorate my
  home, under Things (`windmap`, 25 sparkles): a framed picture of the
  Earth with its latitude lines at 30 and 60 degrees, painted once
  (`ITEM.windmap`). Little gold arrows drawn live (`GG.HomeArt.windMapLive`,
  from `windMapAt(t, dir)`) blow along three belts in both halves of the
  world, each crossing the Earth once every 4 seconds: west at 15 degrees
  (the trade winds), east at 45 (the westerlies) and west at 66 (the polar
  easterlies). What's new keeps only the names of 1.355.0 and 1.355.1
  (their lines are in `HISTORY.md`). Test: `tests25840/windmap.js`
  (outside the repo).
* **Trades, westerlies, polar easterlies or jets? (v1.357)** - a world
  winds board, `src/game/globalwinds.js` (`GG.GlobalWinds`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `globalwinds`, ids `qb-`), at the 284th table slot, on the rules
  of all 14, north-west of the house at -2040,-1760 in the taiga, about
  2,690 px away.
  Three cards for each of four great winds that blow round the whole
  Earth: the trade winds (from the east on both sides of the equator;
  early sailing ships to the Americas; meeting in the doldrums), the
  westerlies (from the south-west between 30 and 60 degrees north; the
  Roaring Forties; harder in winter), the polar easterlies (cold, from
  the north-east beyond 60 degrees; air sinking over the poles; at both
  ends of the world) and a jet stream (five to nine miles up; about 110
  miles per hour on average; a quicker flight from west to east). The
  board is four little windows, and the card's one comes to life in gold
  (a ship sails west, clouds drift east, snow blows from the east, a plane
  rides the jet stream). Eight questions, one a day, and nine facts in the
  notebook under Weather and ice. Facts from NOAA's Ocean Service, SciJinks
  and JetStream school, the University of Hawaii, the University of
  British Columbia and the Met Office. Test: `tests25820/globalwinds.js`
  (outside the repo).
* **A cam toy for your home (v1.356.1)** - after the motion board, a wooden
  cam toy in Decorate my home, under Things (`camtoy`, 30 sparkles): a
  little wooden box with an opening in its front, a handle on its side and
  a wooden bird on a rod on its top. Its box is painted once
  (`ITEM.camtoy`); the rest is drawn live (`GG.HomeArt.camToyLive`, from
  `camToyAt(t)`): the handle goes round once every 3 seconds, turning a
  pear-shaped cam seen through the opening, and the cam's point pushes the
  rod up and lets it down, so the bird rises and drops once each turn.
  What's new keeps only the names of 1.354.0 and 1.354.1 (their lines are
  in `HISTORY.md`). Test: `tests25800/camtoy.js` (outside the repo).
* **Linear, rotary, oscillating or reciprocating? (v1.356)** - a motion
  board, `src/game/motions.js` (`GG.Motions`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `motions`, ids
  `qa-`), at the 283rd table slot, on the rules of all 14, north-west of the house at -1880,-1920 in the
  taiga, about 2,690 px away.
  Three cards for each of four kinds of motion: linear (a train on a
  straight track; a conveyor belt; a straight path one way), rotary (a
  bicycle wheel; a children's roundabout; a wheel on a fixed axle),
  oscillating (a pendulum clock; a playground swing, from the Latin for a
  swing; a lever rocking about its pivot) and reciprocating (a bicycle
  pump's handle; a piston; a cam pushing its follower up and down). The
  board is four little windows, and the card's one comes to life in gold
  (the train runs along, the wheel turns, the pendulum swings, the piston
  goes up and down). Eight questions, one a day, and nine facts in the
  notebook under Forces and magnets. Facts from Oak National Academy, V.
  Ryan's technologystudent.com, Seneca Learning, Wikipedia and
  Merriam-Webster. Test: `tests25780/motions.js` (outside the repo).
* **Frogs that call at dusk (v1.355.1)** - after the animal calls board, in
  the evening and at night the frogs in the garden call: every 3.4 seconds a
  frog's pale throat pouch puffs out under its chin, holds and goes down
  again (`GG.FrogCall.puff(t)` in `animalart.js`, drawn in `S.frog`; each
  frog in its own time, from the t it is drawn with; none for less motion,
  and none by day). What's new keeps only the names of 1.353.0 and 1.353.1
  (their lines are in `HISTORY.md`). Test: `tests25760/frogcall.js` (outside
  the repo).
* **Rubbing, syrinx, vocal sac or drumming? (v1.355)** - an animal calls
  board, `src/game/animalsounds.js` (`GG.AnimalSounds`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen
  `animalsounds`, ids `lh-`), at the 282nd table slot, on the rules of all
  14, north-east of the house at 1720,-2000 out on the tundra, about 2,640
  px away.
  Three cards for each of four ways animals make their calls: rubbing (a
  cricket runs one wing over the other, stridulation; only males chirp; the
  female hears from far off), a syrinx (where a bird's windpipe splits; two
  notes at once; songs learnt in the nest), a vocal sac (air bounced between
  the lungs and the pouch; males call most in the evening; the green frog's
  boink and the spring peeper's peep) and drumming (a woodpecker's beat
  instead of a song; metal for the loudest sound; a hairy woodpecker's 26 a
  second). The board is four little windows, and the card's one comes to
  life in gold (the cricket's wing lifts, notes rise from the bird, the
  frog's pouch puffs, the woodpecker taps). Eight questions, one a day, and
  nine facts in the notebook under Light and sound. Facts from the
  Smithsonian, the Cornell Lab of Ornithology and the US Fish and Wildlife
  Service. Test: `tests25740/animalsounds.js` (outside the repo).
* **A cactus for your home (v1.354.1)** - after the drylands board, a
  Potted cactus in Decorate my home, under Things (20 sparkles, new): a
  little green cactus with two arms, ribbed and dotted with spines, in a
  clay pot (`ITEM.cactus` in `homeart.js`, painted once). On a day it rains
  in her garden, and the day after, a pink flower is open on its top
  (`GG.HomeArt.cactusLive`, from `GG.HomeArt.cactusBloom()`: while it
  rains, or when `Save.data.rainDay`, kept by `GG.Time.noteRain()` when a
  shower of rain starts or a new day begins in the rain, is today or
  yesterday; snow does not count). What's new keeps only the names of
  1.352.0 and 1.352.1 (their lines are in `HISTORY.md`). Test:
  `tests25720/cactus.js` (outside the repo).
* **Playa, alluvial fan, inselberg or arroyo? (v1.354)** - a drylands board,
  `src/game/desertforms.js` (`GG.DesertForms`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `desertforms`, ids
  `zy-`), at the 281st table slot, on the rules of all 14,
  north-west of the house at -1520,-2120 out on the tundra, about 2,610 px
  away.
  Three cards for each of four shapes of the land in deserts: a playa (one
  of the flattest landforms; the sailing stones of the Racetrack, pushed by
  thin ice and a light wind; space shuttles landing on Rogers Lake), an
  alluvial fan (sand and stones spread where a mountain stream reaches flat
  land; fans joined into a bajada; one in Gale Crater on Mars, built by
  about 24 channels), an inselberg (German for island mountain; hard rock
  left standing as the land round it wore away; Uluru) and an arroyo (dry
  most of the time; filling fast after heavy rain; also called a wash or a
  wadi). The board is four little windows, and the card's one comes to
  life in gold (a stone slides and leaves its trail, a stream spreads over
  the fan, the sun crosses the sky over the hill, rain fills the channel and
  it dries again). Eight questions, one a day, and ten facts in the
  notebook under Landscapes. Facts from the National Park Service, the US
  Geological Survey, NASA's Jet Propulsion Laboratory, Merriam-Webster and
  IUGS Geoheritage. Test: `tests25700/desertforms.js` (outside the repo).
* **A wind turbine by the gate (v1.353.1)** - after the power board, a
  little wind turbine on a pole outside the garden fence, just right of the
  gate (`World.turbine`, type `windturbine`, at the house +118,+122, solid,
  set down without rolling the dice, so nothing else on the map moves). Its
  three blades, seen from the front, turn live (`P.windturbine` in
  `propart.js`, turned to `GG.FX.turbineA`): `GG.WindTurbine.spin(t, wet)`
  gives about 0.2 to 0.7 turns a second as the wind gusts, 1.7 times that
  in rain or snow; still for less motion. The first time she stands within
  110 px of it by day, for 1.5 s, a note says how it makes electricity
  (`Save.data.seenTurbine`). What's new keeps only the names of 1.351.0 and
  1.351.1 (their lines are in `HISTORY.md`). Test:
  `tests25680/windturbine.js` (outside the repo).
* **Hydro, wind, solar or geothermal? (v1.353)** - a power board,
  `src/game/powersources.js` (`GG.PowerSources`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `powersources`, ids
  `yz-`), at the 280th table slot, on the rules of all 14, north-east of
  the house at 1880,-1800 in the taiga, about 2,600 px away.
  Three cards for each of four ways to make electricity without burning
  anything: hydropower (water down a penstock turning a turbine; more water
  falling further makes more; pumped storage), wind power (blades shaped
  for lift, like a wing; the biggest as tall as 20-storey buildings, blades
  over 30 m; sailing the Nile 7,000 years ago), solar power (photons
  knocking electrons loose in a photovoltaic cell; a power tower's mirrors,
  up to 1,500 times; satellites by the late 1950s) and geothermal (wells
  up to about 3 km deep, steam or water at about 150 to 370 C; the Ring of
  Fire; the first plant, Italy, 1904). The board is four little windows,
  and the card's one comes to life in gold (the water wheel spins, the
  turbines turn, the panel glints, the steam rises). Eight questions, one a
  day, and ten facts in the notebook under Electricity. Facts from the US
  Energy Information Administration's Energy Kids pages. Test:
  `tests25660/powersources.js` (outside the repo).
* **A meteorite slice for your home (v1.352.1)** - after the meteorites
  board, a meteorite slice in Things (`meteorite`, 35 sparkles, wearing a
  New label): a polished slice of a pallasite standing in a little wooden
  holder, its shiny metal set with olive-green olivine crystals inside a
  dark crust, painted once (`ITEM.meteorite`). A glint of light crosses it
  (`A.meteoriteLive`, `A.meteoriteGlint(t)`): 2.4 s across, once every 6 s,
  and each crystal it passes shines a paler green. What's new keeps only
  the names of 1.350.0 and 1.350.1 (their lines are in `HISTORY.md`).
  Test: `tests25640/meteoriteslice.js` (outside the repo).
* **Chondrite, achondrite, iron or stony-iron? (v1.352)** - a meteorites
  board, `src/game/meteoritekinds.js` (`GG.MeteoriteKinds`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `meteoritekinds`, ids `kv-`), at the 279th table slot, on the
  rules of all 14, north-east of the house at 1480,-2080 out on the
  tundra, about 2,550 px away.
  Three cards for each of four kinds of meteorite: the chondrite (full of
  millimetre chondrules not found in Earth rocks; by far the most common
  stony kind; Allende, 1969, with some of the oldest matter in the Solar
  System), the achondrite (a few from Mars and the Moon; melted into magma
  long ago; some from Vesta), the iron meteorite (iron and nickel, very
  heavy for its size; pieces of the cores of asteroids that melted; the
  criss-cross crystal pattern shown by cutting and etching, grown as it
  cooled about 1 C every million years) and the stony-iron (pallasites'
  olive-green olivine set in metal; mesosiderites mixed from two asteroids
  that collided; metal from the top of a core and olivine from just above
  it). The board is four little polished slices of them, and the card's
  one comes to life in gold. Eight questions, one a day, and ten facts in
  the notebook under Rocks and the Earth. Facts from NASA's Astromaterials
  pages, the Natural History Museum in London, UCLA's Meteorite Gallery,
  the American Museum of Natural History and the Smithsonian's National
  Museum of Natural History. Test: `tests25620/meteoritekinds.js`
  (outside the repo).
* **Cat ears to wear (v1.351.1)** - after the wild cats board, a new
  accessory in My character, Cat ears (`catears` in `GG.LOOKS.ACCS`, after
  Headband): a band over the head, like the headband's, with two pointed
  ears in the accessory's colour, pink inside (pale pink-white inside pink
  ones), drawn from the front, the side (the far ear in the darker shade)
  and behind (no inside showing) by `drawAcc` in
  `src/render/playerart.js`. The ears reach up to 44 px above the feet at
  scale 1, inside the sprite's box. Surprise me can pick them too.
  What's new keeps only the names of 1.349.0 and 1.349.1 (their lines are
  in `HISTORY.md`). Test: `tests25600/catears.js` (outside the repo).
* **Lion, tiger, cheetah or clouded leopard? (v1.351)** - a wild cats
  board, `src/game/bigcats.js` (`GG.BigCats`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `bigcats`, ids
  `vk-`), at the 278th table slot, on the rules of all 14,
  west of the house at -2520,-280 in the desert, about 2,540 px away.
  Three cards for each of four wild cats: the lion (a roar heard more than
  5 miles, 8 km, away on open savanna; a pride of six to twenty females,
  one or two males and their cubs, the most social cats; the male's mane,
  still debated), the tiger (the largest cat, Amur tigers the biggest and
  Sumatran the smallest; an excellent swimmer; cubs with their mothers for
  two or three years), the cheetah (the fastest land mammal, 60 to 70 mph;
  no roar, but purrs, chirps, barks and hisses; spots and tail rings like
  a fingerprint) and the clouded leopard (one of only two cats that climb
  down trees headfirst; a blotchy brown or yellow-grey coat, though it is
  no kind of leopard; the cloud forests of Southeast Asia). The board is
  four windows, and the card's one comes to life in gold (the lion roars,
  the tiger swims, the cheetah runs, the clouded leopard climbs down).
  Eight questions, one a day, and ten facts in the notebook under Kinds of
  animal. Facts from the Smithsonian's National Zoo, with nothing about
  what any of them catch. Test: `tests25580/bigcats.js` (outside the repo).
* **A reed raft on the pond (v1.350.1)** - after the famous lakes board, a
  little raft of totora reeds, like those the Uros people make on Lake
  Titicaca, drifts slowly round the middle of the garden pond
  (`GG.ReedRaft.at(t, calm)`: on an ellipse at 0.42 of the pond's own,
  once every 240 s, facing the way it goes, bobbing a pixel or so; still,
  at its mooring, for less motion). It is drawn on the water, under
  everything that stands up (`GG.FX.drawRaft`, from `drawSea`): two
  bundles of reeds with turned-up ends, tied with bands. The first time she
  sees it by day, for 3 s, a note says what it is (`Save.data.seenReedRaft`).
  What's new keeps only the names of 1.348.0 and 1.348.1 (their lines are
  in `HISTORY.md`). Test: `tests25560/reedraft.js` (outside the repo).
* **Baikal, Superior, Titicaca or Victoria? (v1.350)** - a famous lakes
  board, `src/game/famouslakes.js` (`GG.FamousLakes`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen `famouslakes`,
  ids `xj-`), at the 277th table slot, on the rules of all 14,
  north-west of the house at -1360,-2120 out on the tundra, about 2,520 px
  away.
  Three cards for each of four of the world's great lakes: Lake Baikal
  (about 25 million years old, the oldest lake; a fifth of the world's
  unfrozen fresh water; the Baikal seal, and plants and animals found
  nowhere else), Lake Superior (Gichigami, big water, and Superior because
  it lies furthest north; enough water to cover the Americas about 30 cm
  deep; the coldest Great Lake, about 4 C, and the youngest), Lake Titicaca
  (3,812 m up, the highest large lake; the Uros' islands of totora reeds;
  the centre of the Inca civilisation) and Lake Victoria (in Kenya,
  Tanzania and Uganda, the largest lake in Africa; the White Nile its only
  outlet; huge but shallow). The board is four little maps of the lakes,
  and the card's one comes to life in gold. Eight questions, one a day, and
  nine facts in the notebook under Rivers and oceans. Facts from UNESCO's
  World Heritage page on Lake Baikal, the US National Park Service
  (Pictured Rocks) and EPA on Lake Superior, NASA's Earth Observatory on
  Lake Titicaca and Lake Victoria, and Smithsonian Magazine (2015) on the
  reed islands. Test: `tests25540/famouslakes.js` (outside the repo).
* **A counting frame for your home (v1.349.1)** - after the counting tools
  board, a counting frame in Things (`abacus`, 25 sparkles, wearing a New
  label): a wooden frame on two feet with three wires of ten beads, red,
  blue and yellow, its frame painted once (`ITEM.abacus`). Its beads are
  drawn live (`GG.HomeArt.abacusLive`, from `GG.HomeArt.abacusDigits` and
  `GG.Time.day`), showing the day it is in her garden: hundreds on the top
  wire, tens on the middle one and ones on the bottom one, the counted
  beads pushed to the left and the rest to the right (round again after
  day 999). They move only when the day changes, so it is the same for
  less motion. What's new keeps only the names of 1.347.0 and 1.347.1
  (their lines are in `HISTORY.md`). Test: `tests25520/countingframe.js`
  (outside the repo).
* **Abacus, Napier's rods, slide rule or calculator? (v1.349)** - a counting
  tools board, `src/game/calctools.js` (`GG.CalcTools`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen
  `calctools`, ids `xk-`), at the 276th table slot, on the rules of all 14,
  east of the house at 2440,-480 in the rainforest, about 2,490 px away.
  Three cards for each of four tools people have used to work out sums:
  the abacus (small stones called calculi moved along lines in sand or
  stone; the soroban's one bead above the bar and four below; merchants'
  counters on a table, and the shop counter), Napier's rods (written about
  in 1617, three years after logarithms; a counting number at the top and
  its times table down each; a set with a tide table on its box), the
  slide rule (lining up its scales to multiply or divide; the main tool
  for working out sums from the late 1800s until about 1970; carried on
  students' belts) and the calculator (Texas Instruments' 1967 Cal Tech,
  printing its answers on paper; its seventeen keys and zero bar; the
  Pocketronic, on sale in 1970). The board is four windows, one for each,
  and the card's one comes to life in gold. Eight questions, one a day,
  and nine facts in the notebook under Numbers and data. Facts from the
  Smithsonian's National Museum of American History (the abacus and the
  numeral frame, slide rules, the Cal Tech prototype), Royal Museums
  Greenwich and the Science Museum Group (Napier's bones). Test:
  `tests25500/calctools.js` (outside the repo).
* **A sundial by the gate (v1.348.1)** - after the base units board, a
  sundial just outside the garden gate (`World.sundial`, at -45,120 from
  the house, solid, set down without rolling the dice so nothing else on
  the map moves): a stone dial on a short pillar with its hour lines, 6 in
  the morning to 6 in the evening, and its gnomon on the noon line, tall to
  the north (`GG.Props.sundial`, drawn live). Its shadow
  (`GG.Sundial.shadow(h, wet)`) points away from the Sun at the hour on the
  garden's clock: on a flat dial the shadow's angle from the noon line is
  atan(sin(latitude) x tan(hour angle)), the hour angle being 15 degrees
  for each hour from noon, at a middle latitude of 45 degrees; north at
  noon, west in the morning and east in the evening, fading in after 5.30
  and out before 6.30 in the evening, and none at night or in rain or
  snow. The first time she stands by it while it has a shadow, a note says
  how it works (`Save.data.seenSundial`). What's new keeps only the names
  of 1.346.0 and 1.346.1 (their lines are in `HISTORY.md`). Test:
  `tests25480/sundial.js` (outside the repo).
* **Metre, kilogram, second or candela? (v1.348)** - a base units board,
  `src/game/baseunits.js` (`GG.BaseUnits`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `baseunits`, ids
  `jx-`), at the 275th table slot, on the rules of all 14, north-east of the house at
  1680,-1800 in the taiga, about 2,460 px away.
  Three cards for each of four of the base units that measuring everywhere
  is built on, and how each was first set and is set now: the metre (one
  ten-millionth of the distance from the North Pole to the equator; the
  1792 survey from Dunkirk to Barcelona; light in empty space since 1983),
  the kilogram (the platinum and iridium cylinder in a triple-locked vault
  near Paris, Le Grand K; about the size of a golf ball; the Planck
  constant since the 2018 vote), the second (9,192,631,770 waves from
  caesium atoms; caesium clocks within a three-millionth of a second a
  year; from watching the Earth turn to atoms) and the candela (about as
  bright as a wax candle; green light, as our eyes are most sensitive to
  greenish-yellow light by day; Jules Violle's glowing platinum, 1879). The
  board is four windows, one for each, and the card's one comes to life in
  gold. Eight questions, one a day, and ten facts in the notebook under
  Shapes and measures. Facts from NIST's pages on the metre, the kilogram,
  the second and the candela. The Tundra's name on the map may now go 140
  px along its band, not 100, to keep clear of the teal dots there. What's
  new, `HISTORY.md` and this README now say rightly where the lighthouse
  board (in the rainforest) and the sleep stages board (in the desert)
  stand. Test: `tests25460/baseunits.js` (outside the repo).
* **A model lighthouse for your home (v1.347.1)** - after the lighthouse
  board, a model lighthouse in Things (`lighthouse`, 30 sparkles, wearing a
  New label): Bodie Island's, on a little rock, with its daymark of broad
  black and white bands and a red cap, painted once (`ITEM.lighthouse`).
  Its lamp is drawn live (`GG.HomeArt.lighthouseLive`, from
  `GG.HomeArt.lighthouseOn(t)`), keeping Bodie Island's own flash pattern:
  5 seconds on, 5 off, 5 on, then 22.5 off, round and round, a warm yellow
  with a soft glow when on and dark glass when off; on and off only, so it
  is the same for less motion. What's new keeps only the names of 1.345.0
  and 1.345.1 (their lines are in `HISTORY.md`). Test:
  `tests25440/modellighthouse.js` (outside the repo).
* **Lens, flash pattern, daymark or fog signal? (v1.347)** - a lighthouse
  board, `src/game/lighthouses.js` (`GG.Lighthouses`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen
  `lighthouses`, ids `kx-`), at the 274th table slot, on the rules of all
  14, east of the house at 2400,80 in the rainforest, about 2,400 px away.
  Three cards for each of four ways a lighthouse helps sailors,
  with light and with sound: its Fresnel lens (glass prisms sending out one
  strong beam; big enough to stand inside; seen 18 miles away), its flash
  pattern (how sailors know it at night; Bodie Island's 5 on, 5 off, 5 on,
  22.5 off; Cape Hatteras's beacon turning every 15 seconds), its daymark
  (how sailors know it by day; Cape Hatteras's spiral stripes; Bodie
  Island's bands) and its fog signal (a sound when fog hides the light;
  South Manitou Island's 1,000-pound bell; each with its own blasts and
  silences). The board is four windows, one for each, and the card's one
  comes to life in gold. Eight questions, one a day, and ten facts in the
  notebook under Light and sound. Facts from the US National Park
  Service's lighthouse activity guide and its page on the South Manitou
  Island steam whistle. Test: `tests25420/lighthouses.js` (outside the
  repo).
* **The breeze on the beach (v1.346.1)** - after the breezes board, on the
  beach (`GG.FX.breezeDir`: within 40 cells of the sea on the water mask,
  not in the water) pale wavy wisps drift across (`GG.FX.breezeUpdate`,
  `drawBreeze`): in from the sea by day, inland along the slope of the
  distance to the sea (the sea breeze, up to 7 at once), and out to sea at
  night, fewer and slower (the land breeze, often much weaker, up to 3),
  none in rain or snow, none for less motion. Each has a soft blue-grey
  edge under the white, so it shows on sand and grass. After 6 s by the sea
  a note says why, once by day (`Save.data.seenSeaBreeze`) and once at
  night (`Save.data.seenLandBreeze`), never over another note. What's new
  keeps only the names of 1.344.0 and 1.344.1 (their lines are in
  `HISTORY.md`). Test: `tests25400/seabreeze.js` (outside the repo).
* **Sea, land, valley or mountain breeze? (v1.346)** - a breezes board,
  `src/game/breezes.js` (`GG.Breezes`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `breezes`, ids `qy-`), at
  the 273rd table slot, on the rules of all 14, north-west of the house at -1200,-2080 out on the
  tundra, about 2,400 px away. Three cards for each of four breezes that come and go with the day and the night: the sea
  breeze (cool air blowing in on a sunny day as the land warms faster; the
  air 15 to 20 F cooler as its front passes; two meeting head on at the
  northern tip of New Zealand), the land breeze (out over the water at
  night; much weaker; most common in autumn and winter), the valley breeze
  (up the warm slopes; up the sunny side of a hill; also called an
  anabatic wind) and the mountain breeze (cold air down into the valley at
  night; frost in the dips; valley fog). The board is four windows, two
  little coasts and two little valleys, by day and by night, and the
  card's breeze blows in gold. Eight questions, one a day, and ten facts in
  the notebook under Weather and ice. Facts from NOAA JetStream's The Sea
  Breeze, the US National Weather Service's training pages on winds, and
  the Met Office's fact sheet on microclimates. Test:
  `tests25380/breezes.js` (outside the repo).
* **Sweet dreams (v1.345.1)** - after the sleep stages board, on a night's
  sleep in her bed (not a nap: dreams come mostly in REM sleep, about 90
  minutes after falling asleep), once she has caught a bug she dreams of
  one of them, picked at random from `Save.data.caught`: while the room is
  dark a dream bubble rises over her pillow with that bug in it
  (`GG.BugArt`, drifting a little, still for less motion), the night lasts
  4.2 s rather than 2.6 s so it can be seen, and the good morning note says
  what she dreamt of. The first time, once that note has been read, a note
  says that most dreams come in REM sleep, when your eyes dart about behind
  your closed eyelids, and that it first comes about 90 minutes after you
  fall asleep (`Save.data.seenDream`). A night before she has caught
  anything, and every nap, stays as 1.336.1 made it. The frost note now
  waits for any note still up. What's new keeps only the names of 1.343.0
  and 1.343.1 (their lines are in `HISTORY.md`). Test:
  `tests25360/dreams.js` (outside the repo).
* **Stage 1, stage 2, deep sleep or REM? (v1.345)** - a sleep stages board,
  `src/game/sleepstages.js` (`GG.SleepStages`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `sleepstages`, ids
  `zw-`), at the 272nd table slot, on the rules of all 14, west of the house at -2320,-600 in the desert, about
  2,400 px away. Three
  cards for each stage of a night's sleep: stage 1 (the changeover from
  awake to asleep; muscles relaxing with now and then a twitch; lasting
  several minutes), stage 2 (body temperature dropping and the eyes still;
  slower brain waves with brief bursts of activity; more of the night than
  any other stage), deep sleep, or stage 3 (what you need to feel
  refreshed; longer spells in the first half of the night; heartbeat and
  breathing at their slowest) and REM sleep (the eyes moving from side to
  side behind closed lids; most dreams; arm and leg muscles still, so you
  do not act out your dreams). The board is four windows, each a little
  sleeper in bed, and the card's one comes to life in gold. Eight
  questions, one a day, and twelve facts in the notebook under Your body.
  Facts from the US National Institute of Neurological Disorders and
  Stroke's Brain Basics: Understanding Sleep. Test:
  `tests25340/sleepstages.js` (outside the repo).
* **How to play: sleep and storms (v1.344.1)** - How to play (`#screen-help`)
  gains two notes under its rows: how to sleep (at home, walk up to the bed
  and tap SLEEP; in the evening she sleeps the night through, as 1.336.1
  made it) and how to tell how far away a thunderstorm is (count the
  seconds from the flash to the thunder, every 5 seconds about a mile, and
  the US National Weather Service's saying, When thunder roars, go
  indoors). Its eleven rows stay as they were. What's new keeps only the
  names of 1.342.0 and 1.342.1 (their lines are in `HISTORY.md`). Test:
  `tests25320/howto6.js` (outside the repo).
* **Lift, weight, thrust or drag? (v1.344)** - a flight forces board,
  `src/game/flightforces.js` (`GG.FlightForces`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen
  `flightforces`, ids `zj-`), at the 271st table slot, on the rules of all
  14, north-west of the house at -2040,-1240 in the mountains, about
  2,390 px away. Three cards for each of the four forces on a plane in
  flight: lift (most made by the wings; holding the plane up against
  gravity; a glider's wings make it with no engine), weight (always
  towards the centre of the Earth; growing with fuel, passengers and bags;
  what a rocket's engines must beat), thrust (made by the engines; gas
  pushed out of the back; the Space Shuttle's rockets, only to launch it)
  and drag (the air pushing back; partly from the plane's shape; what the
  engines must beat or the plane slows). The board is four windows, each
  a little plane in the sky, and the card's arrow grows in gold. Eight
  questions, one a day, and ten facts in the notebook under Forces and
  magnets. Facts from NASA Glenn Research Center's Beginner's Guide to
  Aeronautics. Test: `tests25300/flightforces.js` (outside the repo).
* **Lightning at your window (v1.343.1)** - after the penguin board, a
  thunderstorm goes on while she is in the cottage (`GG.Thunder.update`
  takes a third argument, `windowed`): its flashes light up the cottage
  window, and only the window (`GG.House.drawWindowWeather`, a pale wash
  over the glass that fades with the flash, none for less motion), and the
  thunder follows as it does outdoors. In the cave nothing flashes, and
  thunder already on its way is still heard there. What's new keeps only
  the names of 1.341.0 and 1.341.1 (their lines are in `HISTORY.md`).
  Test: `tests25280/windowflash.js` (outside the repo).
* **King, gentoo, chinstrap or macaroni? (v1.343)** - a penguin board,
  `src/game/penguins.js` (`GG.Penguins`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `penguins`, ids `jz-`),
  at the 270th table slot, on the rules of all 14, north-west
  of the house at -1360,-1960 on the tundra, about 2,390 px away. Three cards for
  each of four penguins from the far south (the flightless birds board
  has the emperor): the king (the second largest, about 94 cm, with
  orange-gold on its neck; chicks in woolly coats once thought to be a
  different animal; 10 to 13 months to raise a chick, so two chicks in
  three years), the gentoo (a tail that sweeps from side to side; a nest
  of pebbles, fiercely guarded; a red-orange beak, and over 450 dives in
  15 hours), the chinstrap (a black band from ear to ear under its chin;
  diving at night; the same nest site and partner each year) and the
  macaroni (orange, tufty plumes for eyebrows; over six million breeding
  pairs, the most numerous; a small first egg and a bigger second one).
  The board is four windows, one for each, and the card's penguin
  waddles and flaps. Nothing on it is about what penguins catch. Eight
  questions, one a day, and twelve facts in the notebook under Kinds of
  animal. Facts from the British Antarctic Survey's penguin leaflet (2017)
  and the Australian Antarctic Division. Test: `tests25260/penguins.js`
  (outside the repo).
* **The weather at your window (v1.342.1)** - after the ice age board, the
  cottage window (`GG.House.drawWindowWeather`, every frame over the
  cached room, and in the decorating preview) shows the garden's weather:
  while it rains, clouds cover the sky and streaks run down the glass;
  while it snows, flakes drift past; by day, snow lying outside
  (`GG.Snow.level`) turns the ground in the window white; and on a winter
  morning (`GG.Snow.season()`) frost grows in from the corners of the four
  panes, full until 8 and gone by 10 (`GG.House.frostAt`). All of it is
  kept off her curtains (`GG.HomeArt.curtainPath`, the curtain panels'
  outline, clipped even-odd) and drawn under the glazing bars. The first
  frosty morning she is at home, a note says how frost forms on glass, in
  patterns that branch like tiny trees (`Save.data.seenWindowFrost`), as
  the fog and frost board says. What's new keeps only the names of 1.340.0
  and 1.340.1 (their lines are in `HISTORY.md`). Test:
  `tests25240/windowweather.js` (outside the repo).
* **Drumlin, esker, kettle or erratic? (v1.342)** - an ice age board,
  `src/game/iceage.js` (`GG.IceAge`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `iceage`, ids `qw-`), at
  the 269th table slot, on the rules of all 14, north-east of the
  house at 1760,-1560 in the taiga, about 2,350 px away. Three cards for
  each of four things the great ice sheets left behind when they melted:
  the drumlin (an oblong hill like an upside-down teaspoon; Boston
  Harbor's partly drowned drumlin field, one of three in the world; its
  long side pointing the way the ice moved), the esker (sand and gravel
  laid down by meltwater in a tunnel under the ice; up to 100 miles long
  in Maine; climbing hillsides and through gaps), the kettle (a hollow
  where a buried block of ice melted; Walden Pond, where Thoreau lived
  from 1845 to 1847; perhaps 100 to 200 years to melt) and the erratic
  (Bubble Rock in Acadia National Park, the size of a minivan; its granite
  from about 30 miles away; Daggett Rock, about 8,000 tons). The board is
  four windows, one for each, and in the card's one the ice melts back
  to show it. Eight questions, one a day, and twelve facts in the
  notebook under Landscapes. Facts from the US National Park Service
  (Boston Harbor Islands and Acadia), the Maine Geological Survey and the
  US Geological Survey (Walden Pond). Test: `tests25220/iceage.js`
  (outside the repo).
* **Thunder and lightning (v1.341.1)** - after the lightning board, some
  showers are thunderstorms (`GG.Thunder`, `src/game/thunder.js`): the first
  shower after this version is one, and after that about two in five are.
  While one is on and she is out in the garden, the sky flashes once (a soft
  wash of light, stronger at night, gone in under half a second, and none at
  all for less motion), the first 6 to 12 seconds in, then 16 to 34 seconds
  after each roll of thunder. The thunder (`GG.Sfx.thunder`) follows 3 to 15
  seconds behind its flash, louder with a crack in front when it is 5 seconds
  or less, softer when further. Thunder already on its way is still heard
  indoors, but nothing flashes there. The first time, a note counts the
  seconds, says that every 5 seconds is about a mile and so how far away the
  storm is, to the nearest half mile, and ends with the US National Weather
  Service's own saying, When thunder roars, go indoors
  (`Save.data.seenThunder`). What's new keeps only the names of 1.339.0 and
  1.339.1 (their lines are in `HISTORY.md`). Test: `tests25200/thunder.js`
  (outside the repo).
* **Ground strike, sprite, blue jet or elf? (v1.341)** - a lightning board,
  `src/game/lightning.js` (`GG.Lightning`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `lightning`, ids
  `vz-`), at the 268th table slot, on the rules of all 14, north of the
  house at -800,-2160 on the tundra, about 2,300 px away. Three
  cards for each: the ground strike (a stepped leader in steps of about 50
  yards; a return stroke at about 60,000 miles a second; up to 20 strokes,
  so it flickers), the sprite (red shapes like jellyfish, carrots or
  columns; up to 60 miles above the cloud top; faint, so seen only at
  night), the blue jet (narrow cones fanning out upwards; seen by pilots;
  gone by 25 to 35 miles up) and the elf (a disk of glow spreading fast; up
  to 300 miles across; found in 1992 by a camera on the Space Shuttle). The
  board is four windows, each a storm cloud at night, and the card's one
  lights up in gold and flashes. Nothing on it is about harm lightning
  does. Eight questions, one a day, and thirteen facts in the notebook
  under Electricity. Facts from NOAA's National Severe Storms Laboratory.
  Test: `tests25180/lightning.js` (outside the repo).
* **A tall ship at sea (v1.340.1)** - after the ocean explorers board, by
  day in spring, summer and autumn, where she can see the open sea
  (`GG.FX.seaSpot`), a tall ship with three masts now and then sails slowly
  across (`GG.FX.shipUpdate`, `GG.FX.drawShip`): further out than the seals
  (70 px further from the shore, or 40 px nearer it where that would be out
  of sight), the first after 20 seconds of looking at the sea, then one
  every 120 seconds, each in sight for 26 seconds at 12 px a second, its
  whole path on the open sea. It never sets off while a seal is up, and the
  winter sea stays the grey whales'. The first time, a note says that HMS
  Challenger, a ship like it, sailed round the world for 1,000 days in the
  1870s to learn about the sea (`Save.data.seenTallShip`). What's new keeps
  only the names of 1.338.0 and 1.338.1 (their lines are in `HISTORY.md`).
  Test: `tests25160/tallship.js` (outside the repo).
* **Challenger, Trieste, Alvin or Argo? (v1.340)** - an ocean explorers
  board, `src/game/seaexplorers.js` (`GG.SeaExplorers`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen
  `seaexplorers`, ids `wq-`), at the 267th table slot, on the rules of all
  14, west of the house at -2280,-320 in the mountains, about 2,300 px
  away. Three cards for each: HMS Challenger (a voyage of 1,000 days
  and more than 68,000 nautical miles; 15 of its 17 guns taken out for
  laboratories; a report of 50 volumes that took 23 years), Trieste (the
  deepest place in the ocean on 23 January 1960; a hull holding 22,000
  gallons of petrol; about 20 minutes at the bottom), Alvin (named after
  Allyn Vine; a pilot, two scientists, five windows and two robot arms;
  tubeworms by hot vents in 1977) and the Argo floats (10 days drifting
  deep, then up to send by satellite; oil pumped into a bladder to rise;
  about 4,000 of them from 28 countries). The board is four windows, one
  for each, and the card's one lights up in gold and comes to life. Eight
  questions, one a day, and thirteen facts in the notebook under Rivers
  and oceans. Facts from NOAA Ocean Exploration, the Naval History and
  Heritage Command, the Woods Hole Oceanographic Institution, NOAA AOML
  and the Argo programme. Test: `tests25140/seaexplorers.js` (outside the
  repo).
* **A sand timer for her cottage (v1.339.1)** - after the sand colours
  board, Things in Decorate my home has a sand timer (`sandtimer`, 25
  sparkles, with a New label), its sand pink like Bermuda's. Only its
  shadow is painted once; the whole timer is drawn live
  (`GG.HomeArt.sandTimerLive`, its glass `GG.HomeArt.sandGlass`, where it
  is in its turn `GG.HomeArt.sandTimerAt`), because it turns over: for a
  minute the sand runs from the top bulb into the bottom one in a thin
  stream, and then it turns slowly over, end over end, in 2.5 seconds, and
  starts again. No sand is ever drawn outside the glass. What's new keeps
  only the names of 1.337.0 and 1.337.1 (their lines are in `HISTORY.md`).
  Test: `tests25120/sandtimer.js` (outside the repo).
* **Black, green, pink or white sand? (v1.339)** - a sand colours board,
  `src/game/sands.js` (`GG.Sands`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `sands`, ids `yq-`), at
  the 266th table slot, on the rules of all 14, south-west of the house at
  -2080,920 in the mountains, about 2,270 px away. Three cards for
  each: black sand (hot lava that cools fast in the sea and shatters; a
  beach in Hawaii Volcanoes National Park on some of the newest land on
  Earth; magnetite, which a magnet pulls), green sand (shiny olivine; the
  famous beach near South Point below an old cone of Mauna Loa; dense
  grains that the waves leave behind), pink sand (the tiny red foram
  Homotrema rubrum under coral ledges; Bermuda's beaches; forams mostly
  under 1 mm) and white sand (tough quartz; Gulf Islands National
  Seashore; the gypsum dunes of White Sands, which would dissolve in
  water). The board is four windows, each a little beach of that sand, and
  the card's one lights up in gold as its waves roll in. Eight questions,
  one a day, and thirteen facts in the notebook under Rocks and the Earth.
  Facts from the National Park Service, the USGS and the Bermuda Institute
  of Ocean Sciences. Test: `tests25100/sands.js` (outside the repo).
* **A smaller copy in Claude (v1.338.1)** - the copy of the garden that
  opens in Claude had passed 6 MB, nearly all of it the one big script.
  `tests/pack.js` (`node tests/pack.js [dist/artifact.html] out`) now packs
  that script with deflate (zlib level 9) and writes it in base64 inside a
  `<script type="text/plain" id="ggz">` that the browser does not run,
  followed by a short script that unpacks it at once (its own plain
  inflate, RFC 1951, using only `atob`, typed arrays and `TextDecoder`) and
  puts it in a script of its own in the same place, so the same program runs
  at the same moment, before the page goes on (should a page ever refuse
  a script made by a script, the same text goes in as a `blob:` script
  instead). 6.31 MB to 2.77 MB, and about
  a tenth of a second to unpack. If the packed text were ever damaged, the
  page says so instead of running half a program. The style sheet, the
  fonts and the markup stay as they are; the site, `dist/index.html` and
  `dist/artifact.html` are not changed (the packed copy is made from
  `dist/artifact.html` only when the copy in Claude is updated, so nothing
  new goes into the repository with each version). What's new keeps only
  the names of 1.336.0 and 1.336.1 (their lines are in `HISTORY.md`).
  Test: `tests25080/packed.js` (outside the repo).
* **Triangular, cube, Fibonacci or doubling? (v1.338)** - a number lists
  board, `src/game/sequences.js` (`GG.Sequences`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen `sequences`,
  ids `zv-`), at the 265th table slot, on the rules of all 14, north of the
  house at -640,-2160 on the tundra, about 2,250 px away.
  Three cards for each: the triangular numbers (ten bowling pins in a
  triangle, 12 inches apart; snooker's 15 reds; adding on the next counting
  number), the cube numbers (8, 27 and 1,000 little blocks building bigger
  blocks), the Fibonacci numbers (the rabbit puzzle of 1202; sunflower seed
  spirals in the 2016 Turing's Sunflowers study; each the two before added
  together) and the doubling numbers (five folds of paper make 32 layers;
  1, 2, 4, 8, 16, 32, 64; ten 2s make 1,024). The board is four windows,
  one for each, and the card's one lights up in gold. Eight questions, one
  a day, and thirteen facts in the notebook under Numbers and data. Facts
  from MacTutor (St Andrews), the University of Manchester, the United
  States Bowling Congress and the snooker rules; the rest is arithmetic.
  Test: `tests25060/sequences.js` (outside the repo).
* **A weather house for your home (v1.334.1)** - a new thing for her
  cottage in `GG.HOME_DECOR.item`: `weatherhouse`, Weather house, 30
  sparkles, standing on the floor (fw 30, fd 12, ht 44), marked `fresh` so
  that it wears a New label in Things. `ITEM.weatherhouse` paints the
  little wooden house once (its roof and heart, two arched doorways, a
  thermometer and a balcony rail; the doorways' places in
  `GG.HomeArt.WEATHER_HOUSE`); the girl and the boy are drawn live over it
  (`GG.HomeArt.weatherHouseLive`, from `A.drawItem` and `House.drawEntry`,
  each figure by `GG.HomeArt.whFigure`). When the garden is dry the girl
  stands out in front of her door and the boy waits inside his, smaller and
  in shadow; when it rains or snows (`GG.Time.rain` or `GG.Time.snow`, read
  by `GG.HomeArt.weatherHouseWet`) they swap over slowly, in about two
  seconds, and the boy comes out with his red umbrella. What's new keeps
  only the names of 1.332.0 and 1.332.1 (their lines are in `HISTORY.md`).
  Test: `tests24920/weatherhouse.js` (outside the repo).
* **Hottest, coldest, wettest or windiest? (v1.334)** - a weather records
  board, `src/game/weatherrecords.js` (`GG.WeatherRecords`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `weatherrecords`, ids `jq-`), at the 261st table slot, on the
  rules of all 14, north-west of the house at -1640,-1480 in the mountains,
  about 2,210 px away. Three cards for each: the hottest (56.7 C at
  Furnace Creek in Death Valley on 10 July 1913; the ground at 201 F in
  1972; 154 days in a row at 100 F or more in 2001), the coldest (-89.2 C
  at Vostok on 21 July 1983; Vostok 3,420 m up in the polar winter's dark;
  satellites finding hollows at -98 C), the wettest (Mawsynram's 11,872 mm
  in an average year; the Khasi living root bridges near Cherrapunji;
  1,825 mm in 24 hours at Foc-Foc in 1966) and the windiest (a 408 km/h
  gust on Barrow Island in 1996; Mount Washington's 372 km/h in 1934, the
  record for almost 62 years; Mawson's 97 mph for six hours at Cape
  Denison in 1913). The board is four windows, one for each, and the
  card's one lights up in gold. Eight questions, one a day, and fourteen
  facts in the notebook under Weather and ice, the records dated 2025.
  Nothing about harm the weather did. Facts from the World Meteorological
  Organization's World Weather and Climate Extremes Archive, the US
  National Park Service, the American Geophysical Union, UNESCO, NOAA's
  National Weather Service Heritage pages and the Australian Antarctic
  Division. Test: `tests24900/weatherrecords.js` (outside the repo).
* **A lava lamp (v1.333.1)** - a new thing for her cottage in
  `GG.HOME_DECOR.item`: `lavalamp`, Lava lamp, 30 sparkles, standing on
  the floor (fw 18, fd 10, ht 42), marked `glow` so that it glows at
  night like the other lamps, and `fresh` so that it wears a New label in
  Things. `ITEM.lavalamp` paints the metal base, the cap and the glass
  with its warm liquid once (the glass's shape in `GG.HomeArt.lavaGlass`);
  the blobs of wax are drawn live over them (`GG.HomeArt.lavaLampLive`,
  from `A.drawItem` and `House.drawEntry`), rising slowly up the glass,
  stretching a little as they go, and sinking back to the pool at the
  bottom, never outside the glass. What's new keeps only the names of
  1.331.0 and 1.331.1 (their lines are in `HISTORY.md`). Test:
  `tests24880/lavalamp.js` (outside the repo).
* **Caldera, lava tube, volcanic neck or columns? (v1.333)** - a lava
  landscapes board, `src/game/lavalands.js` (`GG.LavaLands`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `lavalands`, ids `vq-`), at the 260th table slot, on the rules of
  all 14, north of the house at -160,-2160 on the tundra, about 2,170 px
  away. Three cards for each: the caldera (ground falling into an
  emptied magma chamber, more than 1 km across; Crater Lake, filled with
  rainwater after Mount Mazama fell in about 7,700 years ago; Kilauea's
  top sinking more than 500 m in 2018), the lava tube (lava draining from
  under a hard crust; lavacicles, and the lava tube on the garden's own
  Cloudtop Ridge; Kazumura Cave, 40.7 miles long and 3,614 feet deep), the
  volcanic neck (Shiprock, Tse Bitai, the winged rock; a volcano's feeder
  pipe left standing about 30 million years on; its six dikes) and basalt
  columns (the Giant's Causeway's more than 40,000; a lava lake about 90 m
  deep cracking as it cooled; Finn McCool, and Northern Ireland's only
  World Heritage Site). The board is four windows, one for each, and the
  card's one lights up in gold. Eight questions, one a day, and fourteen
  facts in the notebook under Landscapes. Facts from the US Geological
  Survey, the US National Park Service, the New Mexico Bureau of Geology
  and Mineral Resources and the British Geological Survey. Test:
  `tests24860/lavalands.js` (outside the repo).
* **A ship in a bottle (v1.332.1)** - a new thing for her cottage in
  `GG.HOME_DECOR.item`: `shipbottle`, Ship in a bottle, 25 sparkles,
  standing on the floor (fw 40, fd 12, ht 24), marked `fresh` so that it
  wears a New label in Things. `ITEM.shipbottle` paints the little
  wooden stand, the bottle lying on its side (its shape in
  `GG.HomeArt.SHIP_BOTTLE`), its cork and the sea inside once; the sailing
  ship and the ripples are drawn live over them
  (`GG.HomeArt.shipBottleLive`, from `A.drawItem` and `House.drawEntry`),
  the ship rocking gently on the waves, never outside the glass. What's
  new keeps only the names of 1.330.0 and 1.330.1 (their lines are in
  `HISTORY.md`). Test: `tests24840/shipbottle.js` (outside the repo).
* **Sargasso, Mediterranean, Red or Black Sea? (v1.332)** - a four seas
  board, `src/game/fourseas.js` (`GG.FourSeas`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `fourseas`, ids
  `rm-`), at the 259th table slot, on the rules of all 14, north of the
  house at 0,-2160 on the tundra, about 2,160 px away. Three
  cards for each: the Sargasso Sea (no land at its edges, ocean currents
  all round it; named after sargassum, a floating brown seaweed; young sea
  turtles sheltering in it), the Mediterranean (the Strait of Gibraltar
  its only link to the Atlantic; nearly dried up about six million years
  ago, scientists think; its name from the Latin medius and terra), the
  Red Sea (opened as Arabia split from Africa about 30 million years ago;
  no rivers flowing in; up to 14 in every 100 kinds of its corals, fish
  and molluscs found nowhere else) and the Black Sea (hardly any oxygen
  from about 200 m down; a Greek trading ship of about 400 BC lying whole
  more than 2 km down, told of in 2018; the Danube flowing in). The board
  is four windows, one for each, and the card's one lights up in gold.
  Eight questions, one a day, and fourteen facts in the notebook under
  Rivers and oceans. Facts from NOAA's National Ocean Service, the Online
  Etymology Dictionary, National Geographic, the Florida Museum of
  Natural History, the University of Southampton and the International
  Commission for the Protection of the Danube River. Test:
  `tests24820/fourseas.js` (outside the repo).
* **Your globe turns (v1.331.1)** - the globe for her cottage (`globe`,
  30 sparkles, since 1.20) now turns. `ITEM.globe` paints its stand, its
  brass ring and the sea once, and `GG.HomeArt.globeLive` (from
  `A.drawItem` and `House.drawEntry`) draws the land, the ice at each
  pole and the glint over them, the continents going slowly round from
  left to right (`A.GLOBE_SPIN`, 0.4 radians a second), as the Earth
  turns towards the east. Each piece of land in `A.GLOBE_LAND` (North
  America, Greenland, South America, Europe, Africa, Asia and Australia)
  sits at about its own longitude and latitude, and only the half facing
  her is drawn, squeezed as it turns away, so the Americas come round,
  then Asia and Australia, then Europe and Africa. A globe already in her
  room turns too. What's new keeps only the names of 1.329.0 and 1.329.1
  (their lines are in `HISTORY.md`). Test: `tests24800/globeturns.js`
  (outside the repo).
* **Wegener, Anning, Hutton or Lehmann? (v1.331)** - an Earth scientists
  board, `src/game/earthscientists.js` (`GG.EarthScientists`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `earthscientists`, ids `fy-`), at the 258th table slot, on the
  rules of all 14, north-west of the house at -1000,-1800 in the northern
  woods (taiga), about 2,060 px away. Three cards for each: Alfred Wegener (South
  America's east coast fitting Africa's west, in a letter of 1910;
  Mesosaurus fossils on continents far apart; more than 52 hours in a
  balloon with his brother Kurt in 1906), Mary Anning (the ichthyosaur
  her brother found when she was 12, five metres long; the first
  complete Plesiosaurus, 1823; her statue in Lyme Regis in 2022, after a
  campaign by Evie Swire, aged 11), James Hutton (Siccar Point, upright
  grey rock under flat red sandstone; "no vestige of a beginning, no
  prospect of an end", 1788; fourteen years running two farms) and Inge
  Lehmann (the New Zealand earthquake of 1929; her records on cards in
  cardboard boxes; the solid inner core, 1936). The board is four
  windows, one for each, and the card's one lights up in gold. Eight
  questions, one a day, and fourteen facts in the notebook under Rocks
  and the Earth. Facts from NASA's Earth Observatory, the Natural History
  Museum in London, the American Museum of Natural History, the Linda
  Hall Library and the American Physical Society. Test:
  `tests24780/earthscientists.js` (outside the repo).
* **New things show in your shop (v1.330.1)** - in Decorate my home
  (`GG.HomeDecor.buildGrid`), the things in Things that she has not
  looked at yet wear a red New label (`.hd-tile .newtag`) while the
  panel is open, and count as seen from then on: the save keeps their
  ids in `home.seenThings`. While any are unseen, the Things tab wears a
  red dot (`.hd-tab.hasnew`, from `GG.HomeDecor.unseenThings`). The
  first time, every thing but the freshest (marked `fresh` in
  `GG.HOME_DECOR.item`: the telegraph key, the landmark postcards and
  the snow globe) counts as seen; any thing added after that is new to
  her until she has looked. A thing she has bought wears no label.
  What's new keeps only the names of 1.328.0 and 1.328.1 (their lines
  are in `HISTORY.md`). Test: `tests24760/newthings.js` (outside the
  repo).
* **Franklin, Volta, Faraday or Edison? (v1.330)** - an electricity
  pioneers board, `src/game/elecpioneers.js` (`GG.ElecPioneers`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `elecpioneers`, ids `wz-`), at the 257th table slot, on the rules
  of all 14, north of the house at -400,-1960 on the tundra, about 2,000
  px away. Three cards for each: Franklin (a key on a kite string
  in June 1752; the kite never struck, a spark from the key; lightning is
  electricity, and the lightning rod), Volta (the pile of zinc and copper
  discs, 1800; the volt named after him in 1881; a pile given to Faraday
  in Milan in 1814), Faraday (a blacksmith's son and a bookbinder at 14;
  electricity into movement in 1821; the Christmas Lectures, 19 series)
  and Edison (the phonograph and Mary Had a Little Lamb, 1877; a bulb that
  glowed for more than thirteen hours, 1879; Pearl Street, 1882). The
  board is four windows, one for each, and the card's one lights up in
  gold. Eight questions, one a day, and thirteen facts in the notebook
  under Electricity. Facts from the Franklin Institute, the National
  MagLab, the Linda Hall Library, the Royal Institution, MacTutor and the
  US National Park Service. Test: `tests24740/elecpioneers.js` (outside
  the repo).
* **Egyptian, Babylonian, Maya or Hindu-Arabic? (v1.329)** - a numerals
  board, `src/game/numerals.js` (`GG.Numerals`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen `numerals`,
  ids `dz-`), at the 256th table slot, on the rules of all 14, north of
  the house at 760,-1840 on the tundra, about 1,990 px away.
  Three cards for each: Egyptian (a lotus flower for 1,000, a coil of
  rope for 100; a tadpole for 100,000 and the god Heh for a million; no
  place value, so 300 is the rope three times), Babylonian (groups of 60,
  still in the minutes of an hour; pressed into clay with a reed; just two
  signs, a unit and a ten), Maya (a dot for one and a bar for five; a
  shell for zero; counting in twenties, and the Dresden Codex) and
  Hindu-Arabic (nine signs from India, written of in 662; the Codex
  Vigilanus, copied by a monk in Spain in 976; Fibonacci's Liber abaci,
  1202). The board is four windows, each writing seven its own way, and
  the card's one lights up in gold and counts from one to nine. Eight
  questions, one a day, and thirteen facts in the notebook under Numbers
  and data. Facts from MacTutor (University of St Andrews), the
  Mathematical Association of America's Convergence and New York
  University's Institute for the Study of the Ancient World. Test:
  `tests24700/numerals.js` (outside the repo).
* **Polar bear, panda, brown bear or sun bear? (v1.328)** - a bears
  board, `src/game/bears.js` (`GG.Bears`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `bears`, ids
  `bz-`), at the 255th table slot, on the rules of all 14, north-west of the house at -1040,-1560 in the
  northern woods (taiga), about 1,870 px away. Three
  cards for each: the polar bear (hollow hairs over black skin; counted
  as a marine mammal; slightly webbed front paws), the giant panda (a
  pink, blind cub about 1/900th the size of its mother; the pseudo thumb,
  a wrist bone; chirps, honks, bleats and barks), the brown bear (all
  grizzlies are brown bears; the shoulder hump, a mass of muscle; about
  171 days in the den for a mother with cubs in Yellowstone) and the sun
  bear (named for the golden mark on its chest; a tongue about 30 cm
  long; lowland rainforests, no hibernation). Nothing on it is about
  what bears find to live on. The board is four windows, one for each,
  and the card's one lights up in gold. Eight questions, one a day, and
  thirteen facts in the notebook under Kinds of animal. Facts from the
  World Wildlife Fund, the US Fish and Wildlife Service, the
  Smithsonian's National Zoo, the US National Park Service (Katmai and
  Yellowstone) and the Saint Louis Zoo. Test: `tests24660/bears.js`
  (outside the repo).
* **Grand Canyon, Uluru, Ha Long Bay or Mount Fuji? (v1.327)** - a
  landmarks board, `src/game/landmarks.js` (`GG.Landmarks`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `landmarks`, ids `qn-`), at the 254th table slot, on the rules
  of all 14, north-west of the house at -1520,-960 in the mountains,
  about 1,800 px away. Three cards for each: the Grand Canyon (nearly
  1,500 m deep, carved by the Colorado River; rocks about 1.7 billion
  years old at the bottom; fossils of a warm, shallow sea), Uluru (about
  348 m above a red, sandy plain; the Anangu, its traditional owners;
  the domes of Kata Tjuta to the west), Ha Long Bay (some 1,600 islands
  and islets; floating villages, one 7,000 years old; tower karst flooded
  by the sea) and Mount Fuji (a lone volcano 3,776 m high, about 100 km
  from Tokyo; Hokusai's Thirty-Six Views; the Fuji Five Lakes and the
  pilgrims who climbed it). The board is four windows, one for each, and
  the card's one lights up in gold. Eight questions, one a day, and
  twelve facts in the notebook under Landscapes. Facts from UNESCO's
  World Heritage Centre, the US Geological Survey and the IUCN World
  Heritage Outlook. Test: `tests24620/landmarks.js` (outside the repo).
* **A telegraph key for your home (v1.326.1)** - a new thing for her
  cottage in `GG.HOME_DECOR.item`: `telegraph`, Telegraph key, 35
  sparkles, standing on the floor (fw 30, fd 16, ht 34). `ITEM.telegraph`
  paints the little desk, the key's base and its lamp once; its brass
  lever and the lamp's light are drawn live over them
  (`GG.HomeArt.telegraphLive`, from `A.drawItem` and `House.drawEntry`),
  tapping out GUIN in International Morse code over and over
  (`A.MORSE`, `A.morseTaps`, `A.morseDown`, a dot 0.16 s): G dash dash
  dot, U dot dot dash, I dot dot, N dash dot, a dash three dots long, one
  dot between the signals of a letter, three between letters and seven
  before it starts again, as the ITU's Recommendation M.1677 sets out.
  What's new keeps only the names of 1.324.0 and 1.324.1 (their lines
  are in `HISTORY.md`). Test: `tests24600/telegraphkey.js` (outside the
  repo).
* **Telegraph, telephone, radio or television? (v1.326)** - a messages
  board, `src/game/signals.js` (`GG.Signals`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `signals`, ids
  `zq-`), at the 253rd table slot, on the rules of all 14, north-west of
  the house at -840,-1560 among the pines of the northern woods, about 1,770 px away.
  Three cards for each: the telegraph (Annie Ellsworth chose the words of
  the first message in 1844; Morse code's dots and dashes; the line
  across America that ended the Pony Express in 1861), the telephone
  (Bell's notebook, 10 March 1876; speech and music sent to a Boston hall
  in 1877; Watson a week away in 1915), the radio (three dots across the
  Atlantic, 12 December 1901; the kite at Signal Hill; KDKA's election
  night, 2 November 1920) and the television (Baird's dummy head, Stookie
  Bill; the spinning disc with 30 holes, 26 January 1926; Farnsworth's
  single line, 7 September 1927). The board is four windows, one for
  each, and the card's one lights up in gold. Eight questions, one a day,
  and twelve facts in the notebook under Electricity. Facts from the
  Library of Congress, the Museum of the History of Science in Oxford,
  the US Federal Communications Commission, the Science Museum Group and
  the US Census Bureau. Test: `tests24580/signals.js` (outside the repo).
* **Quicker looks for the newest tables (v1.325.1)** - the fog and frost
  board, the first table on `all` 14, took about 23 ms over its look, more
  than twice any other table: about 9 ms making `GG.fineRing` (17,400
  spots sorted as lists of three numbers) and the rest answering about
  2,700 of its spots. `GG.fineRing` now writes each spot as one number,
  `(i*i + j*j) * 2^20 + (j + 512) * 1024 + (i + 512)` for a spot `i` and
  `j` steps of 40 px from the house, and sorts a `Float64Array` of those
  (the same spots in the same order; the old way is kept for a house off
  whole pixels or a garden 20,000 px across). And `fine14` is the last of
  `WARM_JOBS`, worked out only by `GG.warmLate` (`LATE[1]`, `LATE_ONLY`)
  once `GG.spotAll` is 14: the ring made in a moment of its own, then each
  spot's ground first and the whole answer after, a few ms at a time after
  the other tables' quick looks, with the very rules the table's own look
  uses (`wide` 2). By its turn every spot is answered, so its look takes
  about 1 ms. Every place is unchanged (spotdump2's hash is the same).
  What's new keeps only the names of 1.323.0 and 1.323.1 (their lines are
  in `HISTORY.md`). Test: `tests24560/finewarm.js` (outside the repo).
* **Fog, dew, frost or rime? (v1.325)** - a fog and frost board,
  `src/game/fogfrost.js` (`GG.FogFrost`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `fogfrost`, ids `dx-`),
  at the 252nd table slot, the first on the rules of all 14, east of
  the house at 1480,480 in the cherry grove, about 1,560 px away. Three cards for each: fog (you
  see less than 1,000 metres; thinner, it is mist; from the sea it is
  haar), dew (drops on leaves in the morning or evening; most easily on
  grass and car roofs; up to half a millimetre in a night), frost (when
  the ground is colder than freezing; ice in patterns that branch like
  tiny trees; an air frost measured at least a metre up) and rime (thickest
  on the side the wind blows against; supercooled drops freezing on
  touch; on aeroplanes too). The board is four windows, one for each, and
  the card's one lights up in gold. Eight questions, one a day, and ten
  facts in the notebook under Weather and ice. Facts from the Met Office,
  the US National Weather Service and the World Meteorological
  Organization's International Cloud Atlas. Test: `tests24540/fogfrost.js`
  (outside the repo).
* **Room for more tables (v1.324.1)** - `GG.tableSpot` gets a pass for
  `all` 14, which the next new tables will use. By the 271st table every
  pass would be full (the capacity probe fell back there), and the newest
  already stood 3,500 to 4,600 px from the house. Nearly every spot left
  was ruled out only by low plants in the wider box round a table
  (bunchgrass, reindeer lichen, cotton grass, moss hummocks, soil crust,
  heather, dryas and wood sorrel), so for all 14 those may be round a table
  and, hidden, under it (`TB_LOW14`, `TB_UNDER14`, `TB_LOWOK14`, passed to
  `GG.spotStillFn` as its new `und` and `low`), and the cherry grove, the
  bamboo grove and the swamp are allowed ground (`TB_OKB14`). The pass looks
  first, before pass 13, at every spot of the garden 40 px apart, nearest
  the house first (`GG.fineRing`, worked out once), with the whole room
  the others keep, then 75, 50 and 45 hundredths of it, its answers kept in
  `fine14`. Seventy probe tables found room 1,550 to 3,450 px from the
  house, the first look taking about 60 ms once. Tables on all 13 or less
  never look there, so every table's place is unchanged (spotdump2's
  hash is the same). The size checks now allow 7 MB (the one-file copy
  passed 6 MB at 1.321.1). What's new keeps only the names of 1.322.0 and
  1.322.1 (their lines are in `HISTORY.md`). Test: `tests24520/room14.js`
  (outside the repo).
* **Angel, Victoria, Iguazu or Niagara Falls? (v1.324)** - a waterfalls
  board, `src/game/waterfalls.js` (`GG.Waterfalls`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen `waterfalls`,
  ids `wf-`), at the 251st table slot (pass 13), west of the house at
  -3540,-280, about 3,550 px away. Three cards for each waterfall: Angel Falls
  (the tallest in the world, 979 metres; it pours off Auyan-tepui, a
  mountain with a flat top; named after a pilot who flew over it in
  1933), Victoria Falls (1,708 metres wide; a mist seen more than 20 km
  away; between Zambia and Zimbabwe, with a rainforest in its spray),
  Iguazu Falls (a river named for great water; cascades in a half circle
  about 2,700 metres across; jaguars and tapirs in the forest round it)
  and Niagara Falls (three falls side by side; worn 11 km back in about
  14,000 years; up to three quarters of its river sent off for power at
  night and in winter). The board is four windows, one for each waterfall,
  and the card's one lights up in gold while its water pours. Eight
  questions, one a day, and ten facts in the notebook under Rivers and
  oceans. Facts from Guinness World Records, the IUCN World Heritage
  Outlook, New York State Parks and the Canadian Encyclopedia. Test:
  `tests24500/waterfalls.js` (outside the repo).
* **Take a picture (v1.323.1)** - a button in the Garden Menu
  (`#menu-photo`) that keeps what she can see just now, in the garden or
  in her cottage, as a PNG file named for the day and time
  (`guins-garden-picture-YYYY-MM-DD-HHMM.png`). `GG.Photo.make` copies
  the game's canvas (so the buttons and boards over it are left out) and
  writes the game's name and the day on a pale strip in the bottom right
  corner; `GG.Photo.blob` turns it into a file by the canvas's own
  `toBlob`, or from `toDataURL` where there is none; `GG.Photo.keep`
  offers it the same three ways as Keep a copy of my garden (Claude's own
  save inside the Claude app, whose downloads capability takes a `png`;
  the share sheet on a phone or tablet; a download anywhere else) and
  counts the pictures kept (`Save.data.pictures`). A white flash fades
  over the screen (`.snapflash`) unless her device asks for less motion.
  How to play says where it is. What's new keeps only the names of 1.321.0
  and 1.321.1 (their lines are in `HISTORY.md`). Test:
  `tests24480/photo.js` (outside the repo).
* **Normal, reverse or strike-slip fault? (v1.323)** - a faults board,
  `src/game/faults.js` (`GG.Faults`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `faults`, ids `fu-`), at
  the 250th table slot (pass 13), west
  of the house at -3540,-20, about 3,540 px away. Four cards for each kind of fault: normal (the Teton fault,
  which has moved over 25,000 feet; the Basin and Range; land stretched
  until it cracked; the Teton fault's last big earthquake about 5,900
  years ago), reverse or thrust (where one plate goes down under another,
  as near Japan; the 1964 Alaska earthquake; the buried fault under
  Northridge in 1994 that lifted the Santa Susana Mountains; the
  Himalaya) and strike-slip (the San Andreas Fault: more than 800 miles
  long, up to 2 inches a year, a road at Tomales Bay moved almost 21 feet
  in 1906, and streams that bend to the right). The board is three
  windows, one for each kind, and the card's one lights up in gold while
  its blocks of rock move. Eight questions, one a day, and ten facts in
  the notebook under Rocks and the Earth. Facts from the US Geological
  Survey and the National Park Service. Test: `tests24460/faults.js`
  (outside the repo).
* **A model solar system for your home (v1.322.1)** - one more thing in
  the cottage's Things tab: a model of the solar system on a little stand
  (`orrery`, 45 sparkles, solid). Its stand, brass rings and Sun are
  painted once like every other thing (`ITEM.orrery`,
  `src/render/homeart.js`), and the eight planets and Pluto are drawn
  live over it (`GG.HomeArt.orreryLive`, called from
  `GG.House.drawEntry` and `GG.HomeArt.drawItem`, as the clock's hands
  are), in their order from the Sun, each going round its ring at its
  own pace, the nearer the quicker (`GG.HomeArt.orreryAngles`), Pluto
  slowest on the outside ring. What's new keeps only the names of 1.320.0
  and 1.320.1 (their lines are in `HISTORY.md`). Test:
  `tests24440/orrery.js` (outside the repo).
* **Pluto, Ceres, Eris or Haumea? (v1.322)** - a dwarf planets board,
  `src/game/dwarfplanets.js` (`GG.DwarfPlanets`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen
  `dwarfplanets`, ids `dw-`), at the 249th table slot (pass 13), north-east
  of the house at 3020,-1800, about 3,520 px away. Three cards for each world: Pluto (named by an 11-year-old
  girl; New Horizons flew past in 2015; mountains of water ice), Ceres
  (spotted by Giuseppe Piazzi in 1801; the first dwarf planet a
  spacecraft visited, Dawn in 2015; perhaps a quarter water), Eris (found
  in 2005; 557 Earth years round the Sun; its air falls as snow far from
  the Sun) and Haumea (a day of 4 hours; the first Kuiper Belt object
  found with a ring; named after a Hawaiian goddess, its moons after her
  daughters). The board is four windows, one for each world, and the
  card's one lights up in gold (Charon goes round Pluto, rocks drift past
  Ceres, the far Sun twinkles beside Eris and Haumea spins). Eight
  questions, one a day, and ten facts in the notebook under Space. Facts
  from NASA Science's pages on each. Test: `tests24420/dwarfplanets.js`
  (outside the repo).
* **Your garden in numbers (v1.321.1)** - at the end of the science
  notebook, after the pages (`#nb-numbers`, `GG.Notebook.fillNumbers`):
  her bugs and fish caught, fruit picked, days in the garden, notebook
  pages and sparkles to spend, each she has more than none of, written
  with commas and in words (`GG.Notebook.digits`, `GG.Notebook.words`,
  the British way: 1,234 is one thousand, two hundred and thirty-four,
  1,005 is one thousand and five, up to the trillions), and, once one
  passes a thousand, which size her biggest number is, as on the big
  numbers board. Hidden while she looks for a page or shows only her
  favourites. What's new keeps only the names of 1.319.0 and 1.319.1
  (their lines are in `HISTORY.md`). Test: `tests24400/numbers.js`
  (outside the repo).
* **Thousand, million, billion or trillion? (v1.321)** - a big numbers
  board, `src/game/bignumbers.js` (`GG.BigNumbers`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen
  `bignumbers`, ids `bq-`), at the 248th table slot (pass 13), west of
  the house. Each card is a real number written out in digits, and she
  says how big it is: in the thousands (86,400 seconds in a day, about
  100,000 heartbeats a day, light's 186,000 miles a second), millions
  (93,000,000 miles to the Sun, 1,300,000 Earths to fill it, 31,536,000
  seconds in a year), billions (100,000,000,000 stars in the Milky Way,
  8,000,000,000 people in November 2022, Earth formed 4,500,000,000
  years ago) or trillions (30,000,000,000,000 cells in a body,
  3,000,000,000,000 trees counted in 2015, 6,000,000,000,000 miles in a
  light-year). The key shows how many zeros each has (3, 6, 9, 12), and
  the board is four windows, each a 1 and its groups of 000, where the
  card's one lights up in gold, a group at a time. Eight questions, one a
  day, and ten facts in the notebook under Numbers and data. Facts from
  NASA, the United Nations, the Cleveland Clinic, Sender, Fuchs and Milo
  (2016, in the US National Library of Medicine) and Yale. Test:
  `tests24380/bignumbers.js` (outside the repo).
* **A grey whale out at sea (v1.320.1)** - in winter (`GG.Snow.season()`,
  December to February), by day, where she can see the open sea well out
  from the shore (`GG.FX.seaSpot`: at least three of twenty points across
  the view are sea, with sea 90 px further out and to each side), now and
  then a grey whale passes far out (`GG.FX.seaUpdate`, `GG.FX.drawSea`,
  `src/render/fx.js`, drawn over the water and under everything that
  stands up). The first comes after 12 s of looking at the sea, then one
  every 75 s; each stays 16 s and swims slowly along: up with a V-shaped
  spout, under, up with a spout again, then down with its tail. The first
  time, a note says that in winter many grey whales swim to warm lagoons
  off Mexico, where their calves are born (NOAA Fisheries, as on the
  migration board); `Save.data.seenGreyWhale` keeps it to once. What's
  new keeps only the names of 1.318.0 and 1.318.1 (their lines are in
  `HISTORY.md`). Test: `tests24360/seawhale.js` (outside the repo).
* **Arctic tern, monarch, grey whale or caribou? (v1.320)** - a
  migration board, `src/game/migrations.js` (`GG.Migrations`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `migrations`, ids `my-`), at the 247th table slot (pass 13),
  west of the house at -4280,20, about 4,280 px away (the room near the
  house is nearly full). Three cards for each traveller: the Arctic tern
  (the longest migration of all birds; near the North Pole to the seas
  off Antarctica; about 25,000 miles in less than four months), the
  monarch butterfly (as far as 3,000 miles; winters in fir forests high
  in Mexico's mountains; the generation that flies south living up to
  eight months), the grey whale (about 10,000 miles there and back;
  calves born off Mexico; about 49 feet long) and the caribou (2,000
  miles a year in Alaska's Western Arctic Herd; a calf two days old
  travelling 10 miles a day; hollow hair for swimming). The board is
  four windows, each traveller on its way, and the card's one lights up
  in gold (the tern flaps over the sea, the monarch flutters between the
  firs, the whale swims and spouts and the caribou walks across the
  snow). Eight questions, one a day, and ten facts in the notebook under
  Animals. Facts from the Smithsonian, the USDA Forest Service, the US
  Fish and Wildlife Service, NOAA Fisheries and the National Park
  Service; grey is spelt the British way. Test:
  `tests24340/migrations.js` (outside the repo).
* **A clock for your home (v1.319.1)** - one more thing in the cottage's
  Things tab: a tall pendulum clock (`grandclock`, 50 sparkles, solid).
  Its case is painted once like every other thing (`ITEM.grandclock`,
  `src/render/homeart.js`), and its hands and pendulum are drawn live
  over it (`GG.HomeArt.clockLive`, called from `GG.House.drawEntry` and
  `GG.HomeArt.drawItem`, as the goldfish is): the hands show the time in
  the garden (`GG.HomeArt.clockHands(GG.Time.minutes)`), and the
  pendulum swings there and back in two seconds (`clockSwing`). The
  older check of the seven science things now counts 31 things or more.
  What's new keeps only the names of 1.317.0 and 1.317.1 (their lines are
  in `HISTORY.md`). Test: `tests24320/grandclock.js` (outside the repo).
* **Sundial, water clock, hourglass or pendulum? (v1.319)** - an old
  clocks board, `src/game/oldclocks.js` (`GG.OldClocks`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `oldclocks`, ids `ok-`), at the 246th table slot (pass 13),
  west of the house at -4180,-280, about 4,190 px away (the room near the
  house is nearly full). Three cards for each: the sundial (obelisks as
  early as 3500 BCE; a shadow clock of about 1500 BCE splitting the day
  into 10 parts; 13 styles described by Vitruvius by 30 BCE), the water
  clock (one of the oldest in the tomb of Amenhotep I; the Greek name,
  clepsydra, water thief; some that rang bells and gongs), the hourglass
  (a four-hour glass for a watch at sea; a ship's glass made to hang from
  a beam; two bulbs bound with twine and sealed with wax) and the
  pendulum clock (the first, by Christiaan Huygens in the 1650s; out by
  less than a minute a day; Galileo studying pendulums by 1582). The
  board is four windows, each clock at work, and the card's one lights
  up in gold (the shadow turns, the water drips, the sand runs and the
  pendulum swings). Eight questions, one a day, and eleven facts in the
  notebook under Shapes and measures. Facts from NIST's A Walk Through
  Time and Royal Museums Greenwich (NIST gives 1656 for the first
  pendulum clock and the pendulum table's source 1657, so both tables
  say the 1650s). Test: `tests24300/oldclocks.js` (outside the repo).
* **Fireflies for less motion (v1.318.1)** - the fireflies of 1.317.1
  never flash all together for anyone whose device asks for less motion
  (`prefers-reduced-motion`, read through `GG.FxUI.reduced()`): there
  each firefly keeps blinking on its own, no more of them come out than
  on other nights, and no note is shown; asking for less motion part way
  through a spell stops it at once. Go there still finds its way from
  the front door to every table, the newest about 4,000 px out included.
  What's new keeps only the names of 1.316.0 and 1.316.1 (their lines are
  in `HISTORY.md`). Test: `tests24280/calmflies.js` (outside the repo).
* **Beaver, weaver, caddisfly or termite? (v1.318)** - an animal
  builders board, `src/game/animalbuilders.js` (`GG.AnimalBuilders`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `animalbuilders`, ids `ak-`), at the 245th table slot (pass 13),
  north-west of the house at -3780,-1780, about 4,180 px away (the room
  near the house is nearly full). Three cards for each builder: the
  beaver (dams up to 1,000 feet long; a pond kept too deep to freeze to
  the bottom; a lodge with two underwater tunnels), the sociable weaver
  (one nest home to up to 400 birds; nests lived in for over 100 years;
  a chamber that stayed at 61 degrees F or warmer on a freezing night),
  the caddisfly (a young one's case of pebbles or twigs; held with silk
  from glands near its mouth; a grown-up like a moth with hairy wings)
  and the termite (a mound that breathes once a day, like a lung; air
  down its outer tunnels and up its middle at night; built of soil and
  saliva). The board is four windows, each builder at its work, and the
  card's one lights up in gold (the beaver swims past its lodge, the
  weavers fly round their nest, the caddisfly's case crawls along the
  stream bed and air moves through the mound). Eight questions, one a
  day, and eleven facts in the notebook under Animals. Facts from the
  National Park Service, the San Diego Zoo Wildlife Alliance, the
  National Wildlife Federation, the Cornell Lab of Ornithology, the
  University of Kentucky and Harvard. Test:
  `tests24260/animalbuilders.js` (outside the repo).
* **Fireflies all together (v1.317.1)** - in the woods (`forest` and
  `glade`) at night, when it is not raining or snowy, the fireflies of
  `src/render/fx.js` now and then flash all together, in unison, like
  one kind of firefly in the Great Smoky Mountains (the living light
  board's card). After 20 s in the woods at night, for 30 s in every
  80 (`GG.FX.syncT`, `GG.FX.sync` fading in over 3 s and out over 2 s):
  up to 18 fireflies instead of 9, and every one as bright as the rest
  (`GG.FX.flash`), three quick flashes and then dark, every 6 s (slow
  and small, about one flash a second at most). The first time she sees
  it, a note says so (`Save.data.seenUnison`). What's new keeps only the
  names of 1.315.0 and 1.315.1 (their lines are in `HISTORY.md`). Test:
  `tests24240/unison.js` (outside the repo).
* **Firefly, plankton, mushroom or jellyfish? (v1.317)** - a living
  light board, `src/game/livinglight.js` (`GG.LivingLight`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `livinglight`, ids `ll-`), at the 244th table slot (pass 13),
  west of the house at -3920,-480, about 3,950 px away (the room near the
  house is nearly full). Three cards for each: the firefly (males of one
  kind flashing in unison in the Great Smoky Mountains; 19 kinds in that
  park; the dimmer females answering from the forest floor), glowing
  plankton (Noctiluca, a single cell; the sea glowing blue where it is
  stirred; the blooms called blue tears, seen by satellites), glowing
  mushrooms (lit 24 hours a day; a glow that may draw night animals to
  spread spores; a yellowish-green light) and the jellyfish Aequorea
  victoria (its protein, GFP, glowing green under ultraviolet light; a
  tag for watching parts of cells; the Nobel Prize in Chemistry, 2008).
  The board is four windows at night, and the card's one lights up in
  gold and glows (the fireflies flash, the wave shines and fades, the
  mushrooms pulse and the jellyfish drifts). Eight questions, one a day,
  and ten facts in the notebook under Light and sound. Facts from the
  National Park Service, NASA's Earth Observatory, the US National
  Science Foundation and the Nobel Prize press release of 2008. Test:
  `tests24220/livinglight.js` (outside the repo).
* **How to play, with your room (v1.316.1)** - How to play's Sparkles
  row now says that the things to do near the house earn sparkles too,
  and that they buy things for her room as well as for her tanks: at
  home, by the paint pots at the door, **Decorate my home** (the seven
  new things of 1.315.1 among them). What's new keeps only the names of
  1.314.0 and 1.314.1 (their lines are in `HISTORY.md`). Test:
  `tests24200/howto5.js` (outside the repo).
* **Electric eel, shark, platypus or bumblebee? (v1.316)** - an electric
  senses board, `src/game/elecsense.js` (`GG.ElecSense`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `elecsense`, ids `ez-`), at the 243rd table slot (pass 13), west
  of the house at -3380,-200, about 3,390 px away, beside the crustacean
  board (the room near the house is nearly full). Three cards for each
  animal: the electric eel (860 volts from one kind; really a knifefish;
  electric organs filling 80 percent of its body), the shark (canals of
  jelly behind pores on its snout; feeling very small changes in electric
  fields; the same sense in the skates), the platypus (about 40,000
  sensors in stripes on its bill; eyes, nose and ears shut when it dives;
  its head swinging from side to side) and the bumblebee (hairs that bend
  in a flower's electric field; a positive charge from flying; a flower's
  field changed for minutes after a landing). The board is four windows,
  and the card's animal lights up in gold with its electric field (the
  eel sparks, the shark's and the flower's fields pulse and the platypus
  swings its head). Eight questions, one a day, and ten facts in the
  notebook under Electricity. Facts from the Smithsonian, the National
  Institutes of Health, the American Museum of Natural History and the
  University of Bristol. Test: `tests24180/elecsense.js` (outside the
  repo).
* **Seven new things for your home (v1.315.1)** - seven more things in
  the cottage's Things tab (`GG.HOME_DECOR.item`, drawn in
  `src/render/homeart.js`): a telescope (40), a microscope (35), a rock
  and gem shelf (45, solid), a moon lamp that glows at night (35), a crab
  cushion (20), and for the wall a star map (25) and a fossil shell, an
  ammonite (30). They are bought, put down, moved and put away like the
  rest. The list of old versions on the What's new card calls 1.301.1
  "Every page in a topic, told", as here, so it is no longer the same as
  1.296.1. What's new keeps only the names of 1.313.0 and 1.313.1 (their
  lines are in `HISTORY.md`). Test: `tests24160/scienceitems.js` (outside
  the repo).
* **Crab, lobster, krill or barnacle? (v1.315)** - a crustacean board,
  `src/game/crustaceans.js` (`GG.Crustaceans`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `crustaceans`, ids
  `cu-`), at the 242nd table slot (pass 13), west of the house at
  -3380,-120, about 3,380 px away. Three cards for each animal: the crab
  (most walk sideways, a way of walking traced back about 200 million
  years; the Japanese spider crab's 13-foot leg span; Christmas Island's
  red crabs marching to the sea), the lobster (live American lobsters
  are olive-green or greenish-brown; up to 44 pounds; eggs carried under
  the tail for 9 to 11 months), krill (swarms seen from space; shrinking
  in the dark winter; about 500 million tonnes in the Southern Ocean) and
  the barnacle (glued head first; one of the most powerful natural glues;
  six plates and a door of four). The board is four windows into the
  sea, and the card's animal lights up in gold (the crab scuttles, the
  lobster's feelers wave, the krill swirl and the barnacles open and
  shut). Eight questions, one a day, and eleven facts in the notebook
  under Kinds of animal. Facts from NOAA Fisheries, NOAA's National Ocean
  Service, Woods Hole Oceanographic Institution, the Australian Antarctic
  Division, the Smithsonian and Christmas Island National Park. Test:
  `tests24140/crustaceans.js` (outside the repo).
* **Your quiz days (v1.314.1)** - the quiz of the day in the notebook
  (`#nb-quiz`) now has a line (`.tally`, from `GG.Quiz.tallyText()`) with
  how many days she has finished the quiz (`Save.data.quiz.days`), on how
  many of them all three were right first time (`.right`), and how many
  questions she has answered right at the things to do (the quiz's pool);
  it shows once the quiz is open to her. Finishing a day's quiz now ends
  with which quiz day that was ("That was your 12th quiz day."). Nothing
  new is saved. What's new keeps only the names of 1.312.0 and 1.312.1
  (their lines are in `HISTORY.md`). Test: `tests24120/quizdays.js`
  (outside the repo).
* **Arch, hoodoo, natural bridge or slot canyon? (v1.314)** - a red rock
  board, `src/game/redrocks.js` (`GG.RedRocks`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `redrocks`, ids
  `rw-`), at the 241st table slot (pass 13), north-east of the house at
  2520,-1920, about 3,170 px away. Three cards for each shape: the arch
  (over 2,000 in Arches National Park; Landscape Arch's 306-foot opening;
  an opening of at least 3 feet to be counted), the hoodoo (the most on
  Earth at Bryce Canyon; ice wedging on over 170 freezing nights a year;
  walls, then windows, then spires), the natural bridge (cut by a stream
  through the wall between its bends; thick when young, like Kachina;
  thin when old, like Owachomo) and the slot canyon (sunlight on the floor
  only around midday; flash floods under a clear blue sky; formed along
  joints). The board is four windows onto red rock country, and the
  card's shape lights up in gold (the bridge's stream flows); the key uses
  the short names (Bridge). Eight questions, one a day, and ten facts in
  the notebook under Landscapes. Facts from the National Park Service
  (Arches, Bryce Canyon, Natural Bridges). Test: `tests24100/redrocks.js`
  (outside the repo).
* **How to play, with Quiz me (v1.313.1)** - How to play's Find things
  out row says that Quiz me, in the science notebook, asks again the
  questions she got right on a page (v1.310.1), a topic (v1.311.1) or her
  favourites (v1.312.1). What's new keeps only the names of 1.311.0 and
  1.311.1; their words are in `HISTORY.md`. Test: `tests24080/howto4.js`
  (outside the repo).
* **Kelp, seagrass, mangrove or coral reef? (v1.313)** - a sea habitat
  board, `src/game/seahabitats.js` (`GG.SeaHabitats`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen
  `seahabitats`, ids `hb-`), at the 240th table slot (pass 13), east of
  the house at 3000,-100, about 3,000 px away. Three cards for each place:
  the kelp forest (giant kelp grows up to 2 feet in a day; gas-filled
  floats hold its blades up; holdfasts grip the rocks in cold water), the
  seagrass meadow (flowering plants under the sea; pollen carried by
  currents; rhizomes in the sand), the mangrove forest (trees on prop
  roots, like stilts; flooded at least twice a day; roots that protect
  the coast) and the coral reef (built by polyps; algae inside them give
  their colours; a quarter of all sea life needs reefs). The board is
  four windows into the sea, and the card's place lights up in gold and
  sways; the key uses the short names (Seagrass, Mangroves) so they fit.
  Eight questions, one a day, and eleven facts in the notebook under
  Rivers and oceans. Facts from NOAA (National Marine Sanctuaries and the
  National Ocean Service), the Smithsonian, the National Park Service and
  the US EPA. Test: `tests24060/seahabitats.js` (outside the repo).
* **Quiz me on my favourites (v1.312.1)** - in the science notebook,
  beside Only my favourites, a Quiz me on my favourites button
  (`#nb-favquiz`, shown once she has answered questions right at two or
  more of the pages she keeps among her favourites, and checked again
  whenever the favourites button is, so each time the notebook opens and
  each time she adds or takes off a favourite there) asks up to three of
  those questions on the quiz card, each from a different page where it
  can, just for fun, as Quiz me on a topic does (`GG.Notebook.favKeys()`,
  `favQuiz()`; `GG.Quiz.openTopic('your favourites', ks, true)`, which
  sets `v.fun.fav`). Back to the notebook opens it showing only her
  favourites. What's new keeps only the names of 1.310.0 and 1.310.1;
  their words are in `HISTORY.md`. Test: `tests24040/favquiz.js` (outside
  the repo).
* **Sea ice, iceberg or ice shelf? (v1.312)** - a floating ice board,
  `src/game/floatice.js` (`GG.FloatIce`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `floatice`, ids `fi-`),
  at the 239th table slot (pass 13), north-west of the house at
  -2220,-1980, about 2,980 px away. Three kinds and four cards for each:
  sea ice (frozen seawater; frazil, its first tiny crystals; the most in
  the Arctic each March and the least each September; 3 or 4 metres
  thick, then ridges), the iceberg (a piece of a glacier, made of fresh
  water; nine tenths below the waterline; the Titanic on 14 April 1912;
  growlers, the size of a lorry or a grand piano) and the ice shelf
  (partly on land, partly afloat; the biggest as big as France; up to
  600 metres thick; most round Antarctica, with 15 major areas). The
  board is a polar coast cut through at the waterline, with an ice shelf
  reaching out from the land, an iceberg and a thin sheet of sea ice, and
  the card's ice lights up in gold. Eight questions, one a day, and ten
  facts in the notebook under Weather and ice. Facts from NASA's Earth
  Observatory, NOAA (the National Ocean Service and JetStream), the U.S.
  Coast Guard's International Ice Patrol, the USGS and the National Snow
  and Ice Data Center. Test: `tests24020/floatice.js` (outside the repo).
* **Quiz me on a topic (v1.311.1)** - in the science notebook, beside
  each topic's name, a Quiz me button (`.nbtquiz`, shown once she has
  answered questions right at two or more of that topic's pages, and
  checked again each time the notebook opens) asks up to three of those
  questions on the quiz card, each from a different page where it can,
  in a shuffled order, just for fun: why after each answer, no sparkles
  and nothing saved (`GG.Quiz.topicPages(ks)`, `openTopic(name, ks)`,
  `v.fun.topic`). Back to the notebook opens the notebook and brings that
  topic's heading into view, shining for a moment
  (`GG.Notebook.openTopic(name)`; a word in the find box, or Only my
  favourites, is cleared first if it hides the topic). What's new keeps
  only the names of 1.309.0 and 1.309.1; their words are in `HISTORY.md`.
  Test: `tests24000/topicquiz.js` (outside the repo).
* **Diamond, ruby, sapphire or emerald? (v1.311)** - a gem board,
  `src/game/gems.js` (`GG.Gems`, on `GG.pickTable` with its usual answers
  and buttons, save key, card and screen `gems`, ids `gj-`), at the 238th
  table slot (pass 13), north-west of the house at -2760,-1580, about
  3,180 px away. Three cards for each gem: diamond (the only gem made of
  one element, carbon; the hardest material in nature, 10 on the Mohs
  scale; the blue Hope Diamond's red glow after ultraviolet light), ruby
  (red from a trace of chromium; the birthstone for July; the finest glow
  red in sunlight), sapphire (corundum of every colour but red; the
  needles inside called silk; the birthstone for September) and emerald
  (green beryl, kin to aquamarine; its jardin, or garden; the first known
  mines in Egypt). The board is a dark velvet tray with the four, and the
  card's gem lights up and sparkles, with what it is made of. Eight
  questions, one a day, and nine facts in the notebook under Rocks and
  the Earth. Facts from the Gemological Institute of America and the
  Smithsonian. Test: `tests23980/gems.js` (outside the repo).
* **Quiz me (v1.310.1)** - in the science notebook, under each page's
  facts, a Quiz me button (`.nbquiz`, shown once she has answered one of
  that thing to do's questions right, and checked again each time the
  notebook opens) asks up to three of those questions again, in a
  shuffled order, on the quiz card, just for fun: why after each answer,
  no sparkles and nothing saved (`GG.Quiz.pageQs(k)`, `openPage(k)`,
  `v.fun.page`). Back to the notebook opens the notebook at that page.
  Test: `tests23940/quizme.js` (outside the repo). And inside the Claude
  app, whose frame lets no page download a file or open the share sheet
  by itself, Keep a copy of my garden hands the file to Claude's own save
  (`window.claude.use('downloads')`, asked for once at the start; the
  one-file copy in Claude declares the `downloads` capability), which
  asks first: declined says nothing, other refusals say what to do, and
  with no `window.claude` (the website) or no capability it works as
  before. Test: `tests23960/claudesave.js` (outside the repo).
* **Blue whale, humpback, orca or beluga? (v1.310)** - a whale board,
  `src/game/whales.js` (`GG.Whales`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `whales`, ids `wh-`), at
  the 237th table slot (pass 13), west of the house at -2920,940,
  about 3,070 px away. Three cards for each whale: the
  blue whale (the largest animal ever, up to 110 feet; the loudest sound
  ever recorded from an animal; named for its colour under water), the
  humpback (the singing whale, whose songs change from year to year;
  Megaptera, big-winged; the pattern under its tail, used like a
  fingerprint), the orca (the largest member of the dolphin family;
  family calls that work like a badge; its white eye patches) and the
  beluga (the canary of the sea; a neck that can nod; a ridge, not a fin,
  for swimming under the Arctic ice). The board is a dark sea with the
  four drawn to the same scale (1.5 px a foot) over a ruler, and the
  card's whale lights up in gold, with how long it can grow. Eight
  questions, one a day, and eleven facts in the notebook under Kinds of
  animal. Facts from NOAA Fisheries. Test: `tests23920/whales.js`
  (outside the repo).
* **Only my favourites (v1.309.1)** - in the science notebook, under the
  find box, once she keeps a favourite among her pages, an Only my
  favourites button (`#nb-favonly`, `aria-pressed`) shows only those pages
  and the topics that hold them, and hides Still to find; tapped again it
  reads Show every page. The find box still narrows them, with its own
  note when none of her favourites has the word (`#nb-nofav`). Every page
  shows again each time the notebook opens; the button appears or goes as
  she adds or takes off a favourite in the notebook, and Open this page
  shows every page first if the page it opens is not a favourite
  (`GG.Notebook.favOnly(on)`, `favButton()`). How to play's Find things
  out row says the notebook has a fact to remember each day. Test:
  `tests23900/favonly.js` (outside the repo).
* **Filament, fluorescent, neon or LED? (v1.309)** - a lamp board,
  `src/game/lamps.js` (`GG.Lamps`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `lamps`, ids `qx-`), at
  the 236th table slot (pass 13), north-west of the house at
  -2840,-1360, about 3,150 px away. Three cards for each lamp: the
  filament bulb (a thin wire heated until it glows, Edison's bulbs at
  Menlo Park on New Year's Eve 1879, about 90% of its energy given off
  as heat), the fluorescent lamp (ultraviolet light making the phosphor
  coating glow, the first compact fluorescent spiral in 1976, the 1939
  New York World's Fair), the neon sign (the crimson glow Ramsay and
  Travers saw in 1898, Georges Claude's tubes at the Paris Motor Show in
  1910, the first neon signs in the USA, in Los Angeles in 1923, which
  caused traffic jams) and the LED (the blue LED that made white LED
  lamps possible, up to 100,000 hours, cheap solar power far from any
  grid). The board is a shelf with the four lamps switched off, and the
  card's lamp lights up and glows. Eight questions, one a day, and ten
  facts in the notebook under Electricity. Facts from the U.S.
  Department of Energy, the Smithsonian, ENERGY STAR, Los Alamos National
  Laboratory, the Science History Institute, the American Physical
  Society and the Nobel Prize press release of 2014. Test:
  `tests23880/lamps.js` (outside the repo).
* **Open this page (v1.308.1)** - in the science notebook, under A fact
  to remember today (and under each Another fact), an Open this page
  button (`.nbopen`, in a row with Another fact, `.nbfactbtns`) opens the
  page that fact comes from, with all its facts, scrolls it into view and
  makes it shine for a moment (`.shine`, not for anyone who asks for less
  motion), clearing the find box first if a word there is hiding it
  (`GG.Notebook.openPage(k)`; each fact now knows its page, `k`). Test:
  `tests23860/openpage.js` (outside the repo). And the power grid board's
  turbine question offers Electricity meters, not Meters, which the
  British spelling check took for the American spelling of metres.
* **Nile, Amazon, Yangtze or Mississippi? (v1.308)** - a great rivers
  board, `src/game/bigrivers.js` (`GG.BigRivers`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen `bigrivers`,
  ids `wr-`), at the 235th table slot (pass 13), west of the house at
  -2620,1080, about 2,830 px away. Three cards for each river: the Nile
  (the White and Blue Niles meeting at Khartoum, the flower of lights
  seen from space at night, the world's longest river), the Amazon (the
  Meeting of the Waters near Manaus, a dozen Niagaras, the pink boto),
  the Yangtze (the Three Gorges Dam, its mouth near Shanghai, the smiling
  finless porpoise) and the Mississippi (only 6 to 9 m wide at Lake
  Itasca, a watershed of 31 states, the flyway for six in ten North
  American birds). The board is a map of the world (128 W to 128 E, 52 N
  to 36 S) with the four rivers in blue, and the card's river lights up
  in gold. Eight questions, one a day, and ten facts in the notebook under
  Rivers and oceans. Facts from NASA's Earth Observatory and Scientific
  Visualization Studio, WWF, the USGS and the National Park Service.
  Test: `tests23840/bigrivers.js` (outside the repo).
* **Another fact (v1.307.1)** - in the science notebook, under A fact to
  remember today, an Another fact button (`.nbmore`) shows another fact
  from the pages she has found (`GG.Notebook.facts`), from a shuffled
  deck kept until the game is closed (`_deck`), so none comes round again
  until she has seen them all; the heading becomes Another
  fact from your notebook. Today's fact stays today's fact. Test:
  `tests23820/morefact.js` (outside the repo).
* **Beach, spit, barrier island or tombolo? (v1.307)** - a sandy coast
  board, `src/game/sandcoast.js` (`GG.SandCoast`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen `sandcoast`,
  ids `zc-`), at the 234th table slot (pass 13), north-east of the house
  at 1460,-1920, about 2,410 px away. Three cards for each shape: the
  beach (sand on the move, a pocket beach between headlands, California's
  pocket beaches whose sand swings with the seasons), the spit (Sandy
  Hook's lighthouse left behind as it grew, Cape Cod's tip at
  Provincetown, a spit closing off a bay into a lagoon), the barrier
  island (Padre Island's 70 wild miles, Assateague's wild horses, storms
  washing over from ocean to bay) and the tombolo (waves bending round an
  island, Presque Isle on Stockton Island in Lake Superior, St Ninian's
  golden shell sand in Shetland). The board is a sandy coast seen from
  above, with all four, and the card's shape lights up in gold. Eight
  questions, one a day, and ten facts in the notebook under Landscapes.
  Facts from the National Park Service (sandy coast landforms, the
  Apostle Islands, Padre Island and Assateague Island), the USGS, NASA's
  Earth Observatory and the Scottish Geology Trust. Test:
  `tests23800/sandcoast.js` (outside the repo).
* **How to play, with favourites (v1.306.1)** - How to play's Find
  things out row now says to tap the ✦ on a table's card to make it one
  of her favourites (v1.302.1), and its Find your way row says that Walk
  me home, in the Garden Menu (v1.299.1), takes her back to the door when
  she is far away. Test: `tests23780/howto3.js` (outside the repo).
* **Permian, Triassic, Jurassic or Cretaceous? (v1.306)** - a dinosaur
  timeline, `src/game/dinotimes.js` (`GG.DinoTimes`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen
  `dinotimes`, ids `jm-`), at the 233rd table slot (pass 13), north-east
  of the house at 1040,-1800, about 2,080 px away. Three cards for each
  period: the Permian (Dimetrodon's sail, the first conifers, the Great
  Dying), the Triassic (early mammal relatives, the first small
  dinosaurs, the first pterosaurs), the Jurassic (Stegosaurus,
  Archaeopteryx, Pangaea splitting into Laurasia and Gondwana) and the
  Cretaceous (T. rex, Triceratops, the asteroid off Mexico). The board is
  a timeline from 299 to 66 million years ago in four bands drawn to
  scale, with a small animal of each period over its band; the card's
  band lights up in gold, with its animal bigger above it. Eight
  questions, one a day, and ten facts in the notebook under Rocks and the
  Earth. Facts from the Natural History Museum, London (its Triassic,
  Jurassic and Cretaceous pages and its Dino Directory), the University
  of California Museum of Paleontology (the Permian) and the Harvard
  Museum of Natural History (Dimetrodon). Test:
  `tests23760/dinotimes.js` (outside the repo).
* **Your favourites, marked (v1.305.1)** - after the notebook's gold ✦,
  the map's gold rings and the star on every card: in Things to do today
  a favourite's row has a gold ✦ after its name (`#td-list .tdfav`), and
  standing at a favourite table, the action button's small words end in
  ✦ ("primate board ✦"). Test: `tests23740/favmarks.js` (outside the
  repo).
* **Motor, generator, electromagnet or solar cell? (v1.305)** - an
  electric machine board, `src/game/elecmachines.js` (`GG.ElecMachines`,
  on `GG.pickTable` with its usual answers and buttons, save key, card
  and screen `elecmachines`, ids `qm-`), at the 232nd table slot (pass
  13), north-west of the house at -2220,-1280, about 2,560 px away. Three
  cards for each machine: the motor (an electric car's wheels, spun by
  batteries, a coil between magnets), the generator (Faraday in 1831,
  blades in the wind, water through a dam), the electromagnet (lifting
  scrap iron, a magnet only while current flows, wire round an iron rod)
  and the solar cell (a calculator's strip, satellites in space, panels
  on a roof). The board has four little windows, and the card's machine
  lights up in gold and works: a fan spins on its battery, a wind turbine
  turns and lights a bulb, paper clips jump to a coil on an iron rod, or
  sunlight reaches a panel and lights a bulb. Eight questions, one a day,
  and nine facts in the notebook under Electricity. Facts from the U.S.
  Energy Information Administration, the National MagLab, the U.S.
  Department of Energy's Alternative Fuels Data Center and
  TeachEngineering. Test: `tests23720/elecmachines.js` (outside the
  repo).
* **When you last kept a copy (v1.304.1)** - Settings, under Keep a copy
  of my garden, says when she last kept one ("You last kept a copy on 27
  December 2026."), and how long ago once it is 30 days or more, or that
  she has not kept one yet. The time is kept in the save as `copied`
  (ms, 0 if never), set only once the download starts or the share
  sheet says the file was shared, so closing the share sheet does not
  count. How to play gets a line under the keys saying where to keep a
  copy. Test: `tests23700/copywhen.js` (outside the repo).
* **Ostrich, emu, penguin or kiwi? (v1.304)** - a flightless bird board,
  `src/game/flightless.js` (`GG.Flightless`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `flightless`, ids
  `nf-`), at the 231st table slot (pass 13), north-east of the house at
  1980,-1580, about 2,530 px away. Three cards for each bird: the ostrich
  (the tallest bird, just two toes, a 43 mph sprint), the emu (on a coat
  of arms, the father keeping the eggs warm, the second biggest bird),
  the emperor penguin (breeding in winter, an egg on his feet, huddled in
  a storm) and the kiwi (out at night, feathers like hair, an egg a fifth
  of the mother's weight). The board shows the four side by side, drawn
  to the same scale against a ruler in metres, and lights the card's
  bird in gold with how tall the tallest of its kind stands. Eight
  questions, one a day, and nine facts in the notebook under Kinds of
  animal. Facts from Smithsonian's National Zoo, PBS Nature, the
  Australian Museum, the Australian Government's page on the
  Commonwealth Coat of Arms, the Australian Antarctic Division, Woods
  Hole Oceanographic Institution and Te Ara, the Encyclopedia of New
  Zealand. Test: `tests23680/flightless.js` (outside the repo).
* **Keep a copy of your garden (v1.303.1)** - Settings, under Your garden,
  gets Keep a copy of my garden: `GG.Save.copyText()` wraps the whole save
  in `{ game: 'guins-garden', kind: 'garden copy', made, version, save }`,
  named by the local day (`GG.Save.copyName()`, like
  `guins-garden-2026-12-27.json`). On a touch screen it goes to the share
  sheet when `navigator.canShare` takes files (Save to Files and the like),
  and anywhere else, or if sharing fails, it downloads. Bring back a copy…
  reads a picked file (`GG.Save.readCopy`, which takes only a garden copy
  of a main garden, never a guest's), then asks with both gardens' counts
  of bugs and fish; only Yes, bring it back puts it in place
  (`GG.Save.bringBack`), after keeping the garden that was there under
  `guins-garden-save-before-copy`, and reloads the page. Put back the
  garden from before the copy… shows while that key exists and puts it
  back the same way. Nothing changes if there is no room to keep the
  garden first. A friend's visit has none of these. Test:
  `tests23660/keepcopy.js` (outside the repo).
* **Sinkhole, cave, spring or limestone pavement? (v1.303)** - a karst
  model, `src/game/karst.js` (`GG.Karst`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `karst`, ids
  `ks-`), at the 230th table slot (pass 13), north-west of the house at
  -1640,-1880, about 2,490 px away. Three cards for each part of a
  limestone landscape: sinkholes (rain drains down, suddenly fell in,
  common in Florida), caves (cracks made wider, slightly acidic rain,
  room under the hill), springs (spilling out, drinking water, from a
  cave mouth) and limestone pavement (scraped flat by ice, clints and
  grykes, ferns in the cracks). The board is a slice through a limestone
  hill, with a sinkhole, a cave, a spring on its side and a pavement on
  top, and lights the card's part in gold. Eight questions, one a day,
  and nine facts in the notebook under Landscapes. Facts from the
  National Park Service ("Karst landscapes" and "Caves and aquifers"),
  the USGS ("What is a sinkhole?" and the Water Science School's
  "Springs and the water cycle") and the Wildlife Trusts ("Limestone
  pavement"). Test: `tests23640/karst.js` (outside the repo).
* **A favourite star on every card (v1.302.1)** - every table's card has
  a round star button (`.favx`) in its top corner, just before its close
  button, put there the first time the card comes to the top
  (`GG.favTop`, called each frame from main.js beside `GG.nextGoTop`;
  `GG.favKeyOf` finds the thing to do from the card's id, with the pill
  bug box's `screen-pillbox` as the one card not named for its key). A
  tap adds that table to her favourites (v1.298.1) or takes it off, with
  a short note; a favourite's star is gold. Her notebook's Add to
  favourites buttons and gold stars now catch up, when it opens, with a
  change made on a card. New test `tests23620/favcard.js`. What's new
  keeps only the names of 1.300.0 and 1.300.1; their words are in
  `HISTORY.md`.
* **Ape, monkey, lemur or tarsier? (v1.302)** - a primate board,
  `src/game/primates.js` (`GG.Primates`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `primates`, ids `gb-`),
  at the 229th table slot (pass 13), north-east of the house at
  1100,-1840, about 2,140 px away. Three cards for each group: apes (arm
  over arm, upright on two feet, calls that echo), monkeys (a tail that
  grips, along the branches, three hundred kinds), lemurs (one island
  only, tail up like a flag, sunbathing together) and tarsiers (enormous
  eyes, looking behind, a giant leap). The board shows the four on a
  branch and lights the card's group in gold, with what marks it out:
  the ape with no tail, the monkey's tail, the lemur's striped tail and
  the tarsier's eyes. Eight questions, one a day, and nine facts in the
  notebook under Kinds of animal. Facts from Perth Zoo ("Is it a monkey
  or an ape?"), Smithsonian's National Zoo (gibbon facts), National
  Geographic Kids (spider monkey), the Duke Lemur Center (Madagascar
  programmes and the ring-tailed lemur) and Animal Diversity Web
  ("Tarsiidae"). Test: `tests23600/primates.js` (outside the repo).
* **Every page in a topic, told (v1.301.1)** - the note that tells her a
  new page has come into her science notebook (`GG.Notebook.tick`) now
  says so too when that page is the last one of its topic ("That is every
  page in Electricity: all 11 ✦."), shown a little longer (7 s), with the
  `GG.Sfx.unlocked` chime. `GG.Notebook.topicDone(t, P)` gives how many
  pages topic `t` has when she has them all, and 0 otherwise (and for the
  last, catch-all group). The notebook already shows a full topic in gold
  (v1.296.1). New test `tests23580/topicdone.js`. What's new keeps only
  the names of 1.299.0 and 1.299.1; their words are in `HISTORY.md`.
* **Add, subtract, multiply or divide? (v1.301)** - a number story
  board, `src/game/fourops.js` (`GG.FourOps`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `fourops`, ids
  `ca-`), at the 228th table slot (pass 13), east of the house at
  1860,760, about 2,010 px away. Three little stories for each way of
  working: adding (shells in two pails, five more beetles, two days of
  reading), subtracting (blown off the path, a snail race, saving for a
  hat), multiplying (rows of seedlings, three spiders' legs, five times as
  tall) and dividing (conkers shared out, bags of five, three equal
  teams). Each card's numbers (`n`) are counted out in gold on a counting
  tray: the second number joining the first, dots taken away from the
  end, rows of the same size lighting up, or a heap moving into equal
  groups, with the story's answer (`eq`) written underneath. The game's
  fonts have no division sign, so division is said in words everywhere.
  Eight questions, one a day, and nine facts in the notebook under
  Numbers and data. Facts from OpenStax Prealgebra 2e (chapter 1 "Key
  concepts", 1.4 "Multiply whole numbers" and 1.5 "Divide whole
  numbers"). Test: `tests23560/fourops.js` (outside the repo).
* **Favourites on the map (v1.300.1)** - on the map in the Garden Menu,
  a teal dot where one of her favourites (v1.298.1) is waiting today has
  a gold ring round its white one (`favRing` in `drawMinimap`, main.js,
  using `GG.Today.isFav`); a dot shared by things to do close together
  has it if any one of the waiting ones is a favourite. The words under
  the map say what the gold ring means. Nothing in the save changes. New
  test `tests23540/favmap.js`. What's new keeps only the names of
  1.298.0 and 1.298.1; their words are in `HISTORY.md`.
* **Lustre, streak, cleavage or hardness? (v1.300)** - a mineral test
  bench, `src/game/mineralprops.js` (`GG.MineralProps`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen
  `mineralprops`, ids `mi-`), at the 227th table slot (pass 13), east of
  the house at 1900,440, about 1,950 px away. Three cards for each test a
  geologist uses to tell minerals apart: lustre (shiny like chrome,
  glassy and bright, dull and earthy), streak (an unglazed tile, always
  reddish-brown, fool's gold), cleavage (thin sheets, little cubes, two
  flat faces) and hardness (a copper coin, a steel knife blade, ten from
  talc up). The board is a dark bench with a lump of mineral, a white
  streak tile and Mohs scale, and does the card's test in gold: the lump
  gleams, a line is drawn across the tile, the lump splits along a flat
  plane, or the scale fills from 1 to 10. Eight questions, one a day, and
  nine facts in the notebook under Rocks and the Earth. Facts from Steven
  Earle's Physical Geology, 2nd edition (2.6 "Mineral Properties"),
  Johnson, Affolter, Inkenbrandt and Mosher's An Introduction to Geology
  (3.6 "Identifying Minerals") and the Open University's OpenLearn ("An
  introduction to minerals and rocks under the microscope", 1.3.6
  "Hardness"). Test: `tests23520/mineralprops.js` (outside the repo).
* **Walk me home (v1.299.1)** - the Garden Menu has a Walk me home
  button (`#menu-home`, with the house picture), after Things to do
  today. It shows each time the menu opens, but only out in the garden
  and more than `GG.Today.HOME_FAR` (600) px from the front door
  (`GG.Today.homeFar`). A tap closes the menu and `GG.Today.guideHome`
  walks her along the same kind of route as Go there to just in front
  of the door, so she hurries (v1.297.1) and moving or tapping stops it,
  as for Go there; while it walks her, `GG.Today.going()` is `'home'`.
  The newest tables stand 2,000 px and more out, so the walk back is a
  long one. New test `tests23500/walkhome.js`. What's new keeps only the
  names of 1.297.0 and 1.297.1; their words are in `HISTORY.md`.
* **Splash, high, middle or low zone? (v1.299)** - a rocky shore board,
  `src/game/shorezones.js` (`GG.ShoreZones`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `shorezones`, ids
  `tz-`), at the 226th table slot (pass 13), west of the house at
  -2340,-880, about 2,500 px away. Three cards for each zone: the splash
  zone (grey and yellow lichens, damp with spray, sun, rain and frost),
  the high zone (acorn barnacles, rockweed, dry for hours), the middle
  zone (gooseneck barnacles, aggregating anemones, in and out twice) and
  the low zone (purple sea urchins, bat stars, the lowest tides). The
  board draws a rocky shore from the side, with dashed high tide and low
  tide lines and the sea rising and falling between them, and lights the
  card's band of the shore in gold. Eight questions, one a day, and nine
  facts in the notebook under Rivers and oceans. Facts from NOAA ("What
  is the intertidal zone?"), the National Park Service ("Intertidal", and
  its Pacific Coast Science and Learning Center's "Intertidal
  ecosystems"), Stanford SeaNet ("Rocky shores") and Smithsonian Ocean
  ("Seaside lichens"). Test: `tests23480/shorezones.js` (outside the repo).
* **Your favourite tables (v1.298.1)** - each notebook page with a Go
  there button now has, before it, a button that keeps that thing to do
  among her favourites (`.nbfav`, "Add to favourites", or "A favourite ✦"
  with `aria-pressed` once it is one; tapped again, it takes it off),
  just above Go there, and shown indoors too. A favourite page has a gold ✦ after its name (`.favmark`). Kept in
  `Save.data.favs` (a key for each, made the first time she adds one;
  older saves have none) through `GG.Today.isFav` and `GG.Today.setFav`.
  Things to do today's topic menu then has My favourites ✦, after Every
  topic and before the topics, with how many of them are waiting; picked,
  the list, its heading ("... things to do in your favourites ..."),
  its count and Surprise me keep to them, as for a topic. The menu shows
  once she has a favourite, even with one topic. New test
  `tests23460/favs.js`. What's new keeps only the names of 1.296.0 and
  1.296.1; their words are in `HISTORY.md`.
* **Volts, amps, watts or ohms? (v1.298)** - an electric units board,
  `src/game/elecunits.js` (`GG.ElecUnits`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `elecunits`, ids `eu-`),
  at the 225th table slot (pass 13), east of the house at 2220,700, about
  2,300 px away. Three cards for each unit: volts (an AA battery, the
  first battery, electrical pressure), amps (a plug fuse, a meter in line,
  flow past a point), watts (an old bulb's box, the steam engine name,
  fewest for the light) and ohms (a long, thin wire, named after Georg, a
  resistor). The board is a little circuit, a cell, a bulb and a resistor
  joined in a loop, where the card's part lights up in gold: the cell
  with an arrow (volts), dots running round the wire (amps), the bulb
  lit (watts) or the resistor (ohms). Eight questions, one a day, and
  nine facts in the notebook under Electricity. Facts from the National
  MagLab (Volta, Watt, Ohm), a Duracell MN1500 data sheet, the EIA
  ("Measuring electricity", "Batteries, circuits, and transformers", and
  Energy Kids on Ohm), NIST (the ampere), OpenStax College Physics (21.4
  and 2e 20.3), Electrical Safety First (plugs and fuses) and ENERGY STAR
  (brightness). Test: `tests23440/elecunits.js` (outside the repo).
* **Quicker trips to far tables (v1.297.1)** - while Go there walks her
  somewhere (`GG.Today.guideTo`, which Go there, Surprise me, Next thing
  to do and the notebook's Go there all use), she hurries:
  `GG.Player.HURRY` (1.5) times her walking pace, 252 px a second, unless
  she is on a horse or seeing stars. `GG.Today.hurrying()` is true only
  while the trip was looked at this frame or the one before, so she slows
  at once indoors. The newest tables stand 2,000 px and more from the
  house (the ring round it has no more room), so a trip there takes about
  two thirds of the time. In the longest frame (0.05 s) she moves 12.6 px,
  well under the 22 px across she is, so nothing solid can be stepped
  through. A friend following her keeps up: its pace is capped at
  1.25 times hers when that is more than its old 210. New test
  `tests23420/hurry.js`. What's new keeps only the names of 1.295.0 and
  1.295.1; their words are in `HISTORY.md`.
* **Quadrant I, II, III or IV? (v1.297)** - a coordinate board,
  `src/game/quadrants.js` (`GG.Quadrants`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `quadrants`, ids `qu-`),
  at the 224th table slot (pass 13), north-east of the house at
  1340,-1760, about 2,200 px away, as the ring round the house has no
  more room. Each card carries its point (`p`, [x, y]); three for each
  quadrant (a kite at (2, 5), right 7 and up 1, a nest at (3, 3); left 4
  and up 2, a boat at (-1, 6), first number below 0; both numbers below 0,
  a cave at (-6, -1), left 3 and down 5; mind the order (2, -6), right 6
  and down 3, a crab at (4, -2)). The pictures put the point on a grid of
  their own (`grid`, `steps` for the cards given as steps, and a kite,
  nest, boat, cave or crab); the board draws a grid from -7 to 7 with the
  quadrants numbered, plots the point in gold, across first and then up
  or down, and lights its quadrant. Eight questions, one a day, and eight
  facts in the notebook under Numbers and data. Facts from OpenStax
  Prealgebra 2e, 11.1 ("Use the Rectangular Coordinate System"). Test:
  `tests23400/quadrants.js` (outside the repo).
* **Every page in a topic (v1.296.1)** - in the science notebook, a topic
  whose pages are all found says "All N pages ✦" in its head, in dark gold
  (`.count.full`, #8a5400, dark enough to read on the notebook's cream),
  in place of "N of N pages"; topics with one page are left as they were.
  How to play's two rows from v1.190.1 now name what came since: Find
  things out says the notebook has a quiz each day, and Find your way says
  to pick a topic, tap Go, or tap Surprise me. Still eleven rows, so
  `tests20670/howto.js` holds. New test `tests23380/howto2.js`: the two
  rows' words, and that the list really has a topic menu, Go buttons and
  Surprise me and the notebook a quiz; a topic with every page tried says
  so in gold, and one with a page still to find counts as before; all
  good on this version, and it fails on 1.296.0. What's new keeps only
  the names of 1.294.0 and 1.294.1; their words are in `HISTORY.md`.
* **Sea star, urchin, sea cucumber or brittle star? (v1.296)** - an
  echinoderm board, `src/game/echinoderms.js` (`GG.Echinoderms`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `echinoderms`, ids `ek-`), at the 223rd table slot (pass 13),
  south-west of the house at -440,940, about 1,040 px away. Four kinds: a
  sea star (five arms or more, not a fish at all, tiny tube feet), a sea
  urchin (like a pincushion, swivelling spines, a shell on the beach), a sea
  cucumber (soft then stiff, sticky white threads, breathes from behind)
  and a brittle star (a round middle disc, wriggling arms, an arm left
  behind). The board draws one of that kind from above (`seastar`,
  `urchin`, `cucumber`, `brittle`) and picks out its body's five parts in
  gold (`five`): the sea star's arms, the parts of the sea urchin's shell,
  rows along the sea cucumber and the tips of the brittle star's arms,
  with five gold dots below. Eight questions, one a day, and ten facts in
  the notebook under Kinds of animal. Facts from the Australian Museum and
  the Western Australian Museum (echinoderms), NOAA's National Ocean
  Service ("Are starfish really fish?"), the Monterey Bay Aquarium
  ("Purple sea urchin") and the University of Texas Marine Science
  Institute ("Slippery characters", "Juggling five jobs from behind").
  Test: `tests23360/echinoderms.js` (outside the repo).
* **Three more, just for fun (v1.295.1)** - once today's quiz of the day
  is done, the quiz card (`src/ui/quiz.js`) and the notebook's quiz box
  offer Three more, just for fun: three more of the questions she has
  already got right at the tables (`GG.Quiz.funPool`, never today's
  three), picked at random (`funPick`) from three different tables and
  three different notebook topics where it can, and none she had before
  since the quiz was opened while others are left. They work like the
  day's three, with why after each answer (`answerFun`), but earn no
  sparkles and change nothing in the save; she can go on round after
  round. New test `tests23340/quizfun.js`: nothing more offered with only
  today's three, today's quiz first, then three more that are none of
  today's, from different tables and topics, no sparkles and the save
  untouched, sixty rounds with no question asked twice, and the
  notebook's button opening straight on three more; all good on this
  version, and it fails on 1.295.0. What's new keeps only the names of
  1.293.0 and 1.293.1; their words are in `HISTORY.md`.
* **Power station, pylons, substation or poles? (v1.295)** - a power grid
  board, `src/game/powergrid.js` (`GG.PowerGrid`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen `powergrid`, ids
  `pw-`), at the 222nd table slot (pass 13), west of the house at
  -1000,-40, about 1,000 px away. Four kinds, the parts of electricity's
  journey to a home: the power station (spinning turbines, a magnet in a
  coil, water through a dam), the pylons (tall metal towers, across the
  country, very high voltage), the substation (voltage stepped down,
  behind a tall fence, a yellow danger sign) and the poles (made of wood, a
  metal bucket, along your street). The board draws the whole journey from
  left to right (`stages`: `station`, `pylon`, `substation`, `pole` and
  `house`, joined by one sagging line), and lights the line in gold
  (`goldPath`) from the power station as far as the card's part, which is
  ringed. Eight questions, one a day, and eleven facts in the notebook
  under Electricity. Facts from the U.S. Energy Information Administration
  ("Delivery to consumers", "How electricity is generated"), Penn State
  Extension ("From power plant to plug"), UK Power Networks ("What is an
  electrical substation?") and National Grid ("Where does electricity come
  from?"). Test: `tests23320/powergrid.js` (outside the repo).
* **A smaller one-file copy (v1.294.1)** - after `bare()`, `tests/build.js`
  gives the one-file pages' scripts to terser's mangler (`mangled`), with
  compress off, so only the names used inside each script's own functions
  (local variables, the names of its own functions and their arguments)
  get short ones; no property, global or name in `GG` is touched, and
  nothing is moved, joined or dropped. About 390 KB less (5.91 MB to
  5.52 MB). The site's own scripts keep their names. terser is looked for
  with `require('terser')`; where it cannot be found, or fails, the scripts
  go in as `bare()` left them, with a warning. New test
  `tests23300/mangled.js`: the page's script parses and is at least 300 KB
  smaller than with its own names, the same names in `GG`, and every table
  opening the same card with the same words from the one-file page as on
  the site; all good on this version, and it fails on 1.294.0.
  `tests19151/distsame.js` still plays the one-file pages picture for
  picture like the site. What's new keeps only the names of 1.292.0 and
  1.292.1; their words are in `HISTORY.md`.
* **Reflex, baby reflex or on purpose? (v1.294)** - a reflex board,
  `src/game/reflexes.js` (`GG.Reflexes`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `reflexes`, ids `ry-`), at
  the 221st table slot (pass 13), west of the house at -880,-140, about
  890 px away. Three kinds: a reflex (a tap below the knee, too hot to
  touch, into bright sunshine, dust in your throat), a baby reflex (a tiny
  tight grip, arms flung out, steps on a table, like a fencer) and
  something done on purpose (blowing bubbles, a cheeky wink, a goal kick,
  under the water). The board draws a child in outline with the brain and
  spinal cord (`figure`), and lights the message's path in gold (`part`):
  for a reflex, in from the hand to the spinal cord and straight back out,
  with the brain lit only at the end; for a baby reflex the same on a baby,
  with a bar of months fading away; for something done on purpose, from the
  brain down the cord and out to the arm, which waves. Eight questions, one
  a day, and ten facts in the notebook under Your body. Facts from
  Cleveland Clinic ("Reflexes", "Blinking"), HealthyChildren.org ("Newborn
  reflexes"), OpenStax Anatomy and Physiology 2e ("The process of
  breathing") and the American Lung Association ("Learn about cough").
  Test: `tests23280/reflexes.js` (outside the repo).
* **Pick a topic (v1.293.1)** - Things to do today has a menu above its
  list (`#td-topic` in `#td-topicrow`), to show just one of the notebook's
  topics (`GG.Notebook.topicOf`). Its first choice, Every topic, is the
  whole list as before; each topic after it, in the notebook's order, says
  how many things are waiting in it. With a topic picked, the list, its
  count at the top, Show all and Surprise me keep to that topic, while the
  badges still count every thing. The pick lasts until the game is closed
  (`GG.Today._topic`), and is not saved. New test
  `tests23260/topicpick.js`: the menu above the list, the topics in order
  with their waiting counts, one topic's things and count, Surprise me
  keeping to it, the pick kept when the list opens again, and Every topic
  just as before; all good on this version, and it fails on 1.293.0.
  What's new keeps only the names of 1.291.0 and 1.291.1; their words are
  in `HISTORY.md`.
* **Spider, scorpion, harvestman or mite? (v1.293)** - an arachnid board,
  `src/game/arachnids.js` (`GG.Arachnids`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `arachnids`, ids `ah-`),
  at the 220th table slot (pass 13), south of the house at 260,1020, about
  1,050 px away. Four kinds: a spider (a slim waist, spinnerets, flying on
  a thread), a scorpion (pincers in front, a sting on the tail, glows in
  UV light), a harvestman (two eyes on a bump, no venom at all, legs bent
  up high) and a mite (six legs when young, red velvet on a tree, many in
  the soil). The board draws one of that kind from above (`arach`, with
  its legs from `LEGS`), and picks out in gold a spider's waist and
  spinnerets, a scorpion's pincers and sting, a harvestman's eyes on their
  bump, or a mite's round body beside a speck its real size. The
  harvestman with its legs bent up high is drawn from the side
  (`harvSide`). Eight questions, one a day, and eleven facts in the
  notebook under Kinds of animal. Facts from the Australian Museum ("What
  are spiders?", "What do scorpions look like?"), the Science Learning Hub
  ("Spiderling ballooning"), Ask A Biologist ("Ultraviolet scorpion"), the
  British Arachnological Society (harvestmen) and the University of
  Kentucky (mites). Test: `tests23240/arachnids.js` (outside the repo).
* **Surprise me (v1.292.1)** - Things to do today has a second footer
  button, Surprise me (`#td-surprise`), after Back to the garden. It shows
  out in the garden when at least two things are still waiting today away
  from where she stands (80 px or more), and a tap closes the list and
  walks her to one of them picked at random (`GG.Today._pool`, made each
  time the list opens), by `GG.Today.guideTo` as each row's Go button does.
  New test `tests23220/surprise.js`: the button after Back to the garden,
  shown with things waiting, a different waiting thing for a different
  roll, a walk all the way there, hidden with only one waiting and in the
  house, and the list itself unchanged; all good on this version, and it
  fails on 1.292.0. What's new keeps only the names of 1.290.0 and 1.290.1;
  their words are in `HISTORY.md`.
* **Convex lens, concave lens or flat glass? (v1.292)** - a lens board,
  `src/game/lenses.js` (`GG.Lenses`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `lenses`, ids `lz-`), at
  the 219th table slot (pass 13), east of the house at 980,380, about
  1,050 px away. Three kinds: a convex lens (over a ladybird, for long
  sight, rays meet at a point, thick in the middle), a concave lens (for
  short sight, thin in the middle, rays fan out, things look smaller) and
  flat glass (a window pane, a glass block, in front of a photo, both
  sides alike). The board sends three beams of light in from the left; the
  card's lens slides in (`lens`, `lensPath`) and its beams come out
  meeting at a focal point, spreading or going straight on, in gold
  (`outPath`). Eight questions, one a day, and eight facts in the notebook
  under Light and sound. Facts from OpenStax Physics ("Lenses") and the
  University of Colorado Boulder ("Blackboard optics: refraction at flat
  surfaces"). Test: `tests23200/lenses.js` (outside the repo).
* **Labels that fit (v1.291.1)** - the words in the dark pill under each
  card's picture (16 px, centred at 110 under the 184 px picture, the pill
  18 px wider than its words), and the same words in gold under the board
  beside it (15 px, centred on the 188 px board), come from each table's
  `SAY`. On the 143 tables that have such a pill, four were wide enough
  (184 to 195 px) to run the pill off the card's left edge, and twelve more
  reached well past the picture's sides; all sixteen are said in fewer
  words (InsectOrders, Venn, Mushrooms, Nets, Fractions, Circles,
  MammalBabies, CaveDrips, WaterShapes, LeafColours, ColourMix, SkyOptics,
  StarLife, LandShapes, Spacecraft, ElementFamilies), so the widest is now
  174 px. New test `tests23180/labelfit.js` reads every pill's words as the
  card draws them: each at most 175 px, every pill at least 10 px inside the
  card, and each board line at most 172 px; all good on this version, and
  it finds the sixteen on 1.291.0. What's new keeps only the names of
  1.289.0 and 1.289.1; their words are in `HISTORY.md`.
* **Blade, vein, stalk or stoma? (v1.291)** - a leaf board,
  `src/game/leafparts.js` (`GG.LeafParts`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `leafparts`, ids
  `lb-`), at the 218th table slot (pass 13), west of the house at
  -940,-100, about 945 px away. Four kinds, the parts of a leaf: the blade
  (the widest part, broad for sunlight, flat on the pond), a vein (down
  the middle, water to every part, straight on a tulip), the stalk (joins
  it to the twig, aspen leaves flutter, where it lets go) and a stoma (tiny
  gaps beneath, two guard cells, shut to save water). The board draws a
  leaf on its twig with a round lens beside it showing one stoma close up,
  and lights the card's part in gold (`part`, `stoma`); the signs and key
  are the same little leaf with its part pale, and two guard cells for a
  stoma. Eight questions, one a day, and ten facts in the notebook under
  Plants and fungi. Facts from OpenStax Biology for AP Courses 2e
  ("Leaves"), the Science Learning Hub ("Stoma open and closed"), Radboud
  University ("The leaf: floating plants"), the Woodland Trust ("Aspen")
  and the USDA Forest Service ("Why leaves change color"). Test:
  `tests23160/leafparts.js` (outside the repo).
* **Next thing to do on every card (v1.290.1)** - the seventeen oldest
  tables (Ice Suncatchers to the Blubber Glove, each with a card of its
  own in `index.html`, so not built with `GG.tableBase`) get the Next thing
  to do button too. `GG.nextGoTop()`, called once a frame from the main
  loop, looks only at the card on top of `GG.UI.openPanels`: when that is
  one of these tables' cards it adds the button after Back to the garden
  the first time, and shows it while the table's `busy()` is false (as
  Things to do today counts a table done for now), for `GG.nextTodo(T)`,
  worked out again only when that changes or another card comes on top. A
  tap clicks the card's own Back to the garden button, so the table closes
  just as it always has, then walks her there by `GG.Today.goWhenReady`.
  With no card open it is one look at an empty list. New test
  `tests23140/nextgoold.js`: all seventeen get the button, shown when done
  for the nearest waiting table and hidden while busy, a tap that closes
  the ice card through its own button and walks her there, worked out
  afresh when reopened elsewhere, hidden with nothing else waiting, kept
  under a card on top, and the shared tables unchanged; all good on this
  version, and it fails on 1.290.0. What's new keeps only the names of
  1.288.0 and 1.288.1; their words are in `HISTORY.md`.
* **Cap, gills, stem or mycelium? (v1.290)** - a mushroom board,
  `src/game/mushrooms.js` (`GG.Mushrooms`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `mushrooms`, ids
  `mu-`), at the 217th table slot (pass 13), west of the house at -940,0,
  about 940 px away. Four kinds, the parts of a mushroom and its fungus:
  the cap (red with white spots, like an umbrella, up to 20 cm across), the
  gills (where spores form, thin flaps, a print on card), the stem (a skirt
  round it, a cup at the bottom, lifts it up) and the mycelium (threads in
  the soil, a fairy ring, round tree roots). The board draws a mushroom
  from the side, cut through the ground so its threads show, and lights
  the card's part in gold (`part`); the signs and key are the same little
  mushroom with its part pale. Eight questions, one a day, and nine facts
  in the notebook under Plants and fungi. Facts from Kew ("The hidden
  world of fungi"), the Woodland Trust ("Fly agaric"), the Royal
  Horticultural Society ("Fairy rings") and Wytham Woods ("How to make a
  spore print"). Test: `tests23120/mushrooms.js` (outside the repo).
* **Next thing to do (v1.289.1)** - every table built with
  `GG.tableBase` (199 of them) has a second footer button, Next thing to
  do (`.nextgo`), after Back to the garden. It shows once the table's turn
  is done for today and something else is still waiting today:
  `GG.nextTodo(T)` takes the first waiting row of Things to do today
  (`GG.Today.rows()`, nearest first) that is not this table, none in the
  house. `GG.nextGo(T)` works this out only when the card opens or its
  turn ends (from `pickTable`'s render and the card's frame loop, which
  check whether `doneToday()` changed), and a tap closes the card and
  walks her there by `GG.Today.goWhenReady`, as Go there does. New test
  `tests23100/nextgo.js`: the button on every shared-way table, hidden
  before the three cards, shown after them for the nearest waiting table,
  a tap that walks her all the way there, shown at once when the card is
  reopened, hidden with nothing else waiting and in the house, and the
  prime number board too; all good on this version, and it fails on
  1.289.0. What's new keeps only the names of 1.287.0 and 1.287.1; their
  words are in `HISTORY.md`.
* **Even, multiple of 3, both or neither? (v1.289)** - a Venn diagram
  board, `src/game/venn.js` (`GG.Venn`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `venn`, ids `vn-`), at
  the 216th table slot (pass 13), east of the house at 740,80, about 740
  px away. Four kinds, the four parts of a Venn diagram whose left circle
  is for even numbers and right circle for multiples of 3: the left circle
  only (bicycle wheels, butterfly wings, toes on two feet), the right
  circle only (tricycle wheels, a quarter of an hour, every dot on a die),
  where they overlap (legs on a beetle, numbers on a clock, hours in a
  day) and outside both (a unicycle, toes on one foot, ladybird spots).
  Each card keeps its number (`n`); the board lights its part of the
  diagram in gold (`part`, by clipping) and the number drops into it on a
  gold counter. The signs and key are little Venn diagrams with their
  part filled in. Eight questions, one a day, and nine facts in the
  notebook under Numbers and data. Facts from MacTutor (John Venn, from
  the Oxford Dictionary of National Biography), OpenStax Prealgebra 2e
  ("Find multiples and factors"), the Online Etymology Dictionary
  ("tricycle"), Merriam-Webster ("unicycle") and InformedHealth.org ("How
  do our feet work?"). Test: `tests23080/venn.js` (outside the repo).
* **New tables nearer the house (v1.288.1)** - `GG.tableSpot` has a
  thirteenth way of looking (all 13, from the unit of length board on):
  by the 215th table every ring from 1100 px out is full but far out (the
  unit of length board stood at 1340,-1760, about 2,200 px from the house),
  but the ring round the house itself, 300 to 1100 px, had only ever been
  looked at with the whole room the others keep. So before the far rings,
  a table with all 13 looks at it once more, nearest first, standing 75,
  then 65, 55, 50 and 45 hundredths of the room from the tables before it
  (the same rooms as the far rings' passes, down to 72 px as in pass 12),
  on the same ground and the same lists of spots as the first look, with
  its own place in `tsMemo` for each room (`in13` and 0 to 4). The unit of
  length board now stands in the Sunny Meadow at -620,80, about 625 px west
  of the house, and eight more would find room within 1,100 px. Every older
  table stays just where it was. New test `tests23060/room13.js`: the board
  within 1,100 px, it and 15 pretend tables after it all placed, at least
  72 px from every other table, 9 of them within 1,100 px, none in water or
  in front of the door, no other table near any new table's front, every
  older table unchanged, and the pretend ones placed in well under a
  second; all good on this version, and it fails on 1.288.0. What's new
  keeps only the names of 1.286.0 and 1.286.1; their words are in
  `HISTORY.md`.
* **mm, cm, m or km? (v1.288)** - a unit of length board,
  `src/game/lengthunits.js` (`GG.LengthUnits`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `lengthunits`, ids
  `lu-`), at the 215th table slot (pass 12), north-east of the house at
  1340,-1760, about 2,200 px away (the nearer rings are full now). Four
  kinds, the everyday units of length: millimetres for very small things
  (a ladybird on a leaf, rain in the gauge, a grain of sand), centimetres for small
  things (a new pencil, a school ruler, snow on the lawn), metres for big
  things (a swimming pool, a tall oak, the garden fence) and kilometres
  for long distances (a marathon race, off to the Moon, over the hills).
  The board is a ladder of the four units, kilometres at the top, each
  with a bar of its own length; the card's unit lights up in gold and the
  board says how it goes with the next (`SAY`). The signs are the units'
  short names; the key gives their full names. Eight questions, one a
  day, and nine facts in the notebook under Shapes and measures. Facts
  from NIST ("Metric (SI) Prefixes"), the Woodland Trust ("7-spot
  ladybird" and "English oak"), the Met Office ("How we measure
  rainfall"), the Bureau of Meteorology ("Observation of rainfall"),
  Colorado State University Extension (GardenNotes #214), the Government
  of Western Australia's sports dimensions guide (swimming), World
  Athletics ("Marathon") and NASA ("Moon facts"). Test:
  `tests23040/lengthunits.js` (outside the repo).
* **The nearest one still to find (v1.287.1)** - the notebook's Still
  to find part (`#nb-find`) has a Go to the nearest one button
  (`.nbnear`) above its list: `Notebook.nearest(left)` picks, of the
  things to do she has not tried, the one whose front is nearest to her
  (of those whose place is worked out; the first on the list if none is),
  and the tap walks her there by `GG.Today.goWhenReady`, as Go there does.
  It hides in the house, like Go there, and while the find box holds a
  word. New test `tests23020/nearest.js`: the button and where it sits,
  the pick checked against every table's distance, hiding with the find
  box, a tap that walks her from the front door all the way to the
  nearest (about 490 px), another place, a missing table and the house;
  all good on this version, and it fails on 1.287.0. What's new keeps
  only the names of 1.285.0 and 1.285.1; their words are in `HISTORY.md`.
* **No parallel sides, one pair or two? (v1.287)** - a four-sided shape
  board, `src/game/foursides.js` (`GG.FourSides`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen `foursides`,
  ids `qd-`), at the 214th table slot (pass 12), north of the house at
  -340,-1660, about 1,700 px away. Three kinds, by the number of pairs of
  parallel sides, so that no card can be two of them: none (a kite in the
  sky, an arrowhead, a crooked garden bed), one pair, a trapezium (a
  lampshade, a plant pot, a ditch cut through, half a hexagon) and two
  pairs, a parallelogram (a front door, a red diamond on a playing card, a
  window's sunny patch leaning across the floor, a square tile, a slanted
  car space). Each card keeps its own four corners (`Q`), and the board
  draws that shape, then picks out each pair of parallel sides in gold
  with arrow marks, one arrow for the first pair and two for the second
  (`marks`). The signs and key are three little shapes, as on the
  temperature scale board's three-kind key. Eight questions, one a day,
  and nine facts in the notebook under Shapes and measures. Facts from
  OpenStax Contemporary Mathematics ("Polygons, Perimeter, and
  Circumference") and Wolfram MathWorld ("Parallelogram", "Trapezoid",
  "Trapezium" and "Kite"). Test: `tests23000/foursides.js` (outside the
  repo).
* **Esc and Tab on a computer (v1.286.1)** - the garden's keydown
  handler (`src/core/input.js`) also leaves alone a key pressed on a
  button, link or `summary` inside an open panel (`onCard`), the title
  screen included: the space bar and Enter took a button's own press
  there, though the garden's actions wait while a panel is open
  (`UI.anyOpen()` clears them each frame), so a button reached with Tab
  could not be pressed from the keyboard, nor a notebook page opened. In
  the garden nothing changes, even when a hidden button kept the focus.
  Esc calls `GG.UI.escape()`, which presses the `.x` of the panel on top
  of `openPanels` (or, for the three panels with none, Not now on the
  question card, Done on the Decoration Box, Hooray! on the rank card),
  so whatever the tap does is done too; never the title screen. How to
  play's keyboard line says so. New test `tests22980/keyesc.js`: the title
  screen, the garden's keys as before, a notebook page heading and a
  button, Esc on the notebook, a table's card, the menu with Settings on
  top, a question card and the night sky; all good on this version, and
  it fails on 1.286.0. What's new keeps only the names of 1.284.0 and
  1.284.1; their words are in `HISTORY.md`.
* **10%, 25%, 50% or 75%? (v1.286)** - a percentage board,
  `src/game/percents.js` (`GG.Percents`, on `GG.pickTable` with its usual
  answers and buttons, save key, card and screen `percents`, ids `pc-`), at
  the 213th table slot (pass 12), north of the house at -540,-1460, about
  1,550 px away. Twelve cards, three for each per cent: 10% (one gold
  flower in ten, ten centimetres of a metre stick, five glowing sparkles
  in a jar of fifty), 25% (an arrow turned 90 degrees, winter on a wheel of
  four seasons, 25 squares of a hundred square), 50% (heads or tails, a
  one-litre jug filled to 500 millilitres, the black squares of a
  chessboard) and 75% (three of a battery's four bars, 45 minutes of an
  hour, 15 out of 20 on a quiz). The board is a hundred square that fills
  in its part in gold, square by square: one column of ten, the top left
  block of 25, the left half, or all but the bottom right block, then
  outlines it and says what it means out of a hundred. The signs and key
  are little pies. Eight questions, one a day, and nine facts in the
  notebook under Numbers and data. Facts from OpenStax Prealgebra
  ("Understand Percent"), Newcastle University's Academic Skills Kit
  ("Percentages"), Oak National Academy (finding 50%, 10% and 1% of a
  number) and the Online Etymology Dictionary ("percent"); the rest is
  counting. Test: `tests22960/percents.js` (outside the repo).
* **Find a page in your notebook (v1.285.1)** - with 213 pages, the
  notebook (`src/ui/notebook.js`) has a find box, `#nb-search` with the
  search input `#nb-q`, just under its heading once she has three pages.
  Each page keeps its name and facts as one string in small letters, with
  curly apostrophes made straight (`fold`), and
  `Notebook.find(q)` shows only the pages that hold every word typed (part
  of a word will do), hides topics left empty, and opens the pages found
  when there are three or fewer. The things still to find (`#nb-find`) are
  found by name and topic, their list opened and their count set to the
  rows found. The quiz and the fact of the day hide while she looks, so
  what she finds is just under the box; a word on no page shows `#nb-none`.
  The box is emptied each time the notebook opens, and Enter puts the phone
  keyboard away. Typing on a keyboard found a real slip: the garden's own
  keydown handler (`src/core/input.js`) took e, f, the space bar, Enter
  and the arrows on every key press, even in a text box, so on a computer
  the name boxes (her own, a friend's, a tank's) could not take those
  keys (typing "Fe Mae" in the friend's name box of the live game gave
  "Ma"). Keys pressed in a text box, a select or a slider are now left to
  it, and do not walk her. New test `tests22940/nbfind.js`: the box and
  where it sits, part words, words found only in facts, capitals, two
  words, apostrophes, things still to find, the note when nothing is
  found, clearing, a new open, Enter, keys in the three boxes and on a
  slider, and keys out in the garden working as before; all good on this
  version, and it fails on 1.285.0. What's new keeps only the names of
  1.283.0 and 1.283.1; their words are in `HISTORY.md`.
* **Beetle, butterfly, fly or bee? (v1.285)** - an insect group board,
  `src/game/insectorders.js` (`GG.InsectOrders`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `insectorders`, ids
  `io-`), at the 212th table slot (pass 12), north-west of the house at
  -700,-1380, about 1,550 px away. Twelve cards, three for each group:
  beetles (the stag beetle's antlers, hard wing cases over the thin wings,
  the largest group of insects), butterflies and moths (scale wings,
  clubbed feelers, feathery feelers and night flying), true flies (the
  halteres, the daddy-long-legs, the hoverfly) and bees, wasps and ants (a
  thin waist, wings held together by tiny hooks, the summer swarm of
  winged queens and males). The board draws an insect of the group from
  above (`insect()`, which also draws the pictures) and picks out in gold
  what marks out its group: a beetle's cases swing open, a few of a
  butterfly's scales, a fly's two halteres, a wasp's waist and wing hooks.
  Eight questions, one a day, and twelve facts in the notebook under Kinds
  of animal. Facts from the Amateur Entomologists' Society's fact files
  (beetles, butterflies and moths, flies, and bees, wasps and ants), the
  Royal Entomological Society ("True flies") and the Natural History
  Museum ("When and why do winged ants swarm?"). `GG.tableSpot` now also
  keeps a new table (from the 213th, `n` 212, on) 140 px clear of each
  winter nest spot (`GG.Nests.all()`): at its first place, 1280,360, the
  button at the board's front was the nest's in winter. The tables before
  keep their places (the spot hash of the older tables is the same). Test:
  `tests22920/insectorders.js` (outside the repo).
* **Still to find (v1.284.1)** - once she has a page, the notebook
  (`src/ui/notebook.js`) lists the things to do she has not tried yet in
  `#nb-find`, just after the topics in `#nb-list` (so the topic list itself
  is as it was): a Still to find heading with the count, and a shut
  `details` whose rows are made the first time it opens, sorted by topic in
  the notebook's order and then in the order they came to the garden. Each
  row has the name, its topic and a Go there button (`.nbgo`, the same
  `GG.Today.goWhenReady` walk as the pages' own), hidden when she is not
  out in the garden. Their facts stay closed until she tries them. New
  test `tests22900/tofind.js`: the list and its count, its order, a tap
  that walks her all the way to the newest table, the table leaving the
  list once tried, hidden in the house and with every page tried; all
  good on this version, and it fails on 1.284.0. What's new keeps only the
  names of 1.282.0 and 1.282.1; their words are in `HISTORY.md`.
* **Rainbow, halo, sun dog or sun pillar? (v1.284)** - a rainbow and halo
  board, `src/game/skyoptics.js` (`GG.SkyOptics`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen `skyoptics`,
  ids `ha-`), at the 211th table slot (pass 12), north-west of the house
  at -1000,-820, about 1,300 px away. Twelve cards, three for each light:
  rainbows (the Sun at your back, red along the top, a fainter second bow
  with its colours reversed), halos (a ring round the Moon, a thin veil of
  cirrostratus, the sharp reddish inside edge), sun dogs (two bright spots,
  red nearest the Sun, the mock sun about 22 degrees out) and sun pillars
  (a shaft at sunset, pillars over street lamps on a freezing night, plate
  crystals fluttering down like little mirrors). The board has a window of
  sky, painted once for each card: the rainbow's bands sweep across from
  the left, the halo's ring and the sun dogs fade in with a gold line marked
  22 degrees, and the pillar rises. Eight questions, one a day, and twelve
  facts in the notebook under Weather and ice. Facts from the Met Office
  ("Rainbows", "Optical effects", "Haloes and coronas", "Parhelion"), NOAA
  SciJinks ("What Causes a Rainbow?"), HyperPhysics ("The 22 degree halo"),
  the National Weather Service at La Crosse ("Why halos, sundogs and
  pillars") and the University of Alaska Fairbanks Geophysical Institute
  ("Sun pillars", "Sun dogs and light shafts"). Test:
  `tests22880/skyoptics.js` (outside the repo).
* **Go there from your notebook (v1.283.1)** - each page of the notebook
  (`src/ui/notebook.js`) has a Go there button (`.nbgo`) under its facts,
  for every thing to do with a `front()` and `spotReady()`; a tap closes
  the notebook and calls `GG.Today.goWhenReady`, the same walk as the
  What's new card's Go there (it waits for a place still being worked
  out, and walking or tapping calls it off). The list keeps its pages
  between openings, so each opening marks it `nogo` when she is not out
  in the garden (the house or the lava tube), and the style hides the
  buttons then. New test `tests22860/nbgo.js`: a button on every one of
  the 211 pages, a tap that walks her all the way to the newest table,
  hidden in the house and shown again outside; all good on this version,
  and it fails on 1.283.0. What's new keeps only the names of 1.281.0 and
  1.281.1; their words are in `HISTORY.md`.
* **Alkali metal, halogen or noble gas? (v1.283)** - an element family
  board, `src/game/elementfamilies.js` (`GG.ElementFamilies`, on
  `GG.pickTable` with its usual answers and buttons, save key, card and
  screen `elementfamilies`, ids `ef-`), at the 210th table slot, the first
  table placed by pass 12. Twelve cards, four for each family: alkali
  metals (soft enough to cut with a knife, kept under oil, lithium floating
  on water, potassium's hydrogen catching fire with a lilac flame),
  halogens (chlorine in swimming pools, iodine's purple vapour, fluorine
  the most reactive element, bromine a dark red liquid) and noble gases
  (helium balloons, neon signs glowing reddish orange, argon a little less
  than 1% of the air, single atoms with no colour or smell). The board has
  a little periodic table; the family's column lights up, its elements come
  out below as tiles (the halogens in their own colours, neon glowing), and
  the card's own element, or the whole family, is outlined in gold. Eight
  questions, one a day, and eleven facts in the notebook under Materials.
  Facts from OpenStax Chemistry 2e (2.5, "The periodic table"), the Open
  University (OpenLearn, "Alkali metals"), Chemguide ("Group 7: the
  halogens", "Group 0: the noble gases"), Los Alamos National Laboratory's
  periodic table (fluorine, helium, neon), the UCAR Center for Science
  Education ("Argon") and the US Geological Survey ("How does our swimming
  pool stay so clean?"). Test: `tests22840/elementfamilies.js` (outside
  the repo).
* **New tables nearer the house (v1.282.1)** - by the 209th table pass
  11 of `GG.tableSpot` (util.js) found room only 2,300 to 3,200 px from
  the house. Pass 12 (`all` 12, in the same loop as passes 8 to 11) looks
  at the six rings from 1,100 px once more with the tables before keeping
  45 hundredths of their room, 72 px: still more than 12 px between two
  tables' fronts, and her place at a table's front is nearer that table
  than any other (within the 50 px `near` reaches of no other table).
  The net board (`nets.js`, spot `all` 12) stands at -500,980, in the
  Flower Garden about 1,100 px from the house instead of 1340,-1760, and
  the next seven find room 1,300 to 1,700 px away. The tables before
  pass 11 and never look here, so every older table stays where it was
  (the spot hash of the older tables is the same). New test
  `tests22820/room12.js`: all good on this version, and it finds the long
  walk on 1.282.0; `tests22800/nets.js` takes the 72 px room and the new
  place when pass 12 is there. What's new keeps only the names of 1.280.0
  and 1.280.1; their words are in `HISTORY.md`.
* **Cube, prism, pyramid or cylinder? (v1.282)** - a net board,
  `src/game/nets.js` (`GG.Nets`, on `GG.pickTable` with its usual answers
  and buttons, save key, card and screen `nets`, ids `ne-`), at the 209th
  table slot. Twelve cards, three for each solid: cube (six squares in a
  cross, six squares in a staircase, a dice laid flat with its opposite
  faces adding up to 7), triangular prism (three rectangles with a
  triangle above and below the middle one, the triangles on different
  rectangles, three of its nine nets), square-based pyramid (a square
  with a triangle on each side, four triangles fanned round one point,
  a net half folded) and cylinder (a rectangle with a circle above and
  below, a paint tin's label with its lid and base, a rectangle as long
  as the distance round its circles). The board lays the card's own net
  flat, seen from straight above, then folds it up face by face (each
  face turns about the edge it shares with the face before it, the
  cylinder's side curling up in 15 strips) while tipping it over to be
  seen from the side, and outlines the solid in gold (once it stands
  still it is painted once and copied). The pictures and
  the signs in the key use the same nets. It uses the four-row key.
  Eight questions, one a day, and eleven facts in the notebook under
  Shapes and measures. Facts from Wolfram MathWorld ("Net", "Cube",
  "Triangular prism", "Pyramid", "Square pyramid", "Octahedron",
  "Tetrahedron" and "Dice") and OpenStax Contemporary Mathematics (10.7,
  "Volume and surface area"). Test: `tests22800/nets.js` (outside the
  repo).
* **A tidier notebook, part seven (v1.281.1)** - the notebook's Rocks
  and the land topic had 22 pages, the most of any topic, so it is two
  (`TOPICS`, notebook.js): Rocks and the Earth (Fossil, RockTypes,
  Volcano, EarthLayers, SoilLayers, PlateEdges, Hardness, QuakeWaves,
  VolcanoTypes, HotWater, EarthSpheres) and, just after it, Landscapes
  (Erosion, Continents, Deserts, Mountains, Weathering, Biomes,
  LandShapes, CaveDrips, DuneShapes, IceCarved, FlatTops), each in the
  order the tables came. The notebook's own topic test
  (`tests19221/topics.js`, 15 topics) and the 34 older tables' tests that
  look for their topic accept either name. New test
  `tests22780/landtopic.js`: all good on this version, and it finds the
  old topic on 1.281.0. What's new keeps only the names of 1.279.0 and
  1.279.1; their words are in `HISTORY.md`.
* **Crest, trough, wavelength or amplitude? (v1.281)** - a wave board,
  `src/game/waveparts.js` (`GG.WaveParts`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `waveparts`, ids
  `wa-`), at the 208th table slot. Twelve cards, three for each part:
  crest (the highest point, the part sometimes called the peak, the top
  of each wave on a shaken toy spring), trough (the lowest point, the dip
  between two tops, the bottom of each wave on the spring), wavelength
  (top to top, trough to trough, shorter in storms) and amplitude (how
  far a wave rises from its resting line, a louder sound, a big
  earthquake). The board draws a wave from left to right and marks that
  part in gold: the crests, the trough, an arrow from crest to crest, or
  an arrow up from the dashed middle line. It uses the four-row key.
  Eight questions, one a day, and ten facts in the notebook under Light
  and sound. Facts from NOAA's National Data Buoy Center ("How are ocean
  waves described?") and OpenStax Physics (13.2, "Wave properties:
  speed, amplitude, frequency and period"). Test:
  `tests22760/waveparts.js` (outside the repo).
* **Quicker moon and machine cards (v1.280.1)** - timing every
  table's card as it draws (`/tmp/drawtime.js`, outside the repo) put
  MoonPhases far ahead of the rest (its whole sky scene was drawn again
  under the view from above every frame) and then Machines (drawn the
  whole time its card is open). MoonPhases now paints its sky
  (`skyScene`) and the still parts of the view from above (`aboveBase`)
  once for each card with `GG.dr.still`, and skips the sky once the view
  covers it; only the Moon on its way round and the phase's name are
  drawn each frame. Machines paints each card's sky and grass (`back`)
  and its shelf with the five machines that stay still once (the one
  that moves is drawn over it). Both look the same once their pictures
  have faded in (the fade itself is now of the whole picture at once).
  About a quarter and a fifth of the time a frame they took. Five key
  clues over 160 px, which the key squeezed to fit, are shorter:
  Eclipses ("Moon hides the Sun", "In Earth's shadow"), MetalKinds
  ("Shiny and conducts"; its card of that name is now "Carries heat
  well"), TempScales ("From absolute zero") and
  ForceBalance ("Its motion changes"). New test
  `tests22740/quickcards.js`: no gradient made again once a moon phase
  or machine card has started, and every key heading and clue fits in
  160 px; all good on this version, and it finds all three on 1.280.0.
  What's new keeps only the names of 1.278.0 and 1.278.1; their words
  are in `HISTORY.md`.
* **Mixing light or mixing paint? (v1.280)** - a colour mixing board,
  `src/game/colourmix.js` (`GG.ColourMix`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `colourmix`, ids
  `cm-`), at the 207th table slot. Twelve cards, six of each: mixing
  light (red and green make yellow, green and blue make cyan, red and
  blue make magenta, all three make white, a TV screen, a phone screen
  under a magnifier) and mixing paint (cyan and yellow make green, yellow
  and magenta make red, cyan and magenta make blue, all three make nearly
  black, a colour printer's four inks, a mix that gets darker with every
  colour). Each card's `mix` names the primaries that go in. The board
  slides them together: spotlights on black, drawn with the canvas's
  `lighter` blend so they grow brighter where they overlap, or blobs of
  paint on white paper, drawn with `multiply` so they grow darker. Eight
  questions, one a day, and ten facts in the notebook under Light and
  sound. Facts from the Science Learning Hub ("Colours of light") and
  UNSW Physclips ("Colour mixing and colour vision"). Test:
  `tests22720/colourmix.js` (outside the repo).
* **A tidier notebook, part six (v1.279.1)** - the notebook's Shapes
  and numbers topic had 22 pages, as many as any topic (with Rocks and
  the land), so it is two (`TOPICS`, notebook.js): Shapes and measures
  (Triangles, Angles, Solids, LinePairs, Measures, Transforms, Polygons,
  Areas, Circles, ShapeParts, TimeUnits, MapParts) and, just after it,
  Numbers and data (Fractions, Charts, Chances, Primes, Integers,
  PlaceValue, Patterns, Averages, Decimals, RomanNumerals), each in the
  order the tables came. The notebook's own topic test
  (`tests19221/topics.js`, 14 topics) and those 22 tables' tests accept
  either name. New test `tests22700/numtopic.js`: all good on this
  version, and it finds the old topic on 1.279.0. What's new keeps only
  the names of 1.277.0 and 1.277.1; their words are in `HISTORY.md`.
* **Balanced or unbalanced? (v1.279)** - a force arrow board,
  `src/game/forcebalance.js` (`GG.ForceBalance`, on `GG.pickTable` with
  its usual answers and buttons, save key, card and screen
  `forcebalance`, ids `fb-`), at the 206th table slot. Twelve cards, six
  of each: balanced (a steady cyclist, a boat at rest, a tug of war that
  nobody wins, a skydiver falling at one speed, a vase on a shelf, a jet
  flying level at one speed) and unbalanced (a plane racing for take-off,
  squeezing a bike's brakes, a sliding ice hockey puck, a golf ball blown
  off course, a parachute opening, a tug of war that one team wins). The
  board shows a little cart on a track: for balanced, two equal gold
  arrows push on it from either side and it rolls on steadily, dropping
  dots at even gaps; for unbalanced, one arrow is bigger and it speeds
  up, its dots spreading further apart. Eight questions, one a day, and
  ten facts in the notebook under Forces and magnets. Facts from Oak
  National Academy ("Balanced and unbalanced forces") and NASA's
  Beginner's Guide to Aeronautics ("Newton's laws of motion", "Aircraft
  motion: Newton's first law" and "Falling object with air resistance").
  Test: `tests22680/forcebalance.js` (outside the repo).
* **Every card its own name (v1.278.1)** - 20 card names were shared
  by 21 cards at 15 tables (one of each pair, or two of the three sea
  stars, renamed): EarParts.balance (the inner ear, also "Keeping
  balance" at Organs for the brain, in the same notebook topic),
  SkinLayers.germs, HeatMove.sun, Solids.drum and battery,
  SkyLayers.meteor, VolcanoTypes.biggest, BloodCells.small,
  HotWater.common and circle, Transforms.lake, SeaLife.jelly and star,
  Primes.seastar, Fractions.window, Integers.warm, PlaceValue.week,
  century, spider and months, and Patterns.pages. Ids, questions,
  answers and sayings are unchanged, so saves are the same. Only six
  real places and stars (Mount Everest, the Sahara, the Alps, Titan,
  Proxima Centauri, Old Faithful) are still the name of a card at two or
  three boards. New test `tests22660/onename.js`: all good on this
  version, and it finds the 20 on 1.278.0. What's new keeps only the
  names of 1.276.0 and 1.276.1; their words are in `HISTORY.md`.
* **Celsius, Fahrenheit or Kelvin? (v1.278)** - a thermometer board,
  `src/game/tempscales.js` (`GG.TempScales`, on `GG.pickTable` with its
  usual answers and buttons, save key, card and screen `tempscales`, ids
  `ts-`), at the 205th table slot. Twelve cards, each a temperature given
  as a bare number, four for each scale: Celsius (a kettle boiling at
  100, a healthy person at 37, a comfy room at 20, a sweltering day at
  40), Fahrenheit (ice on the pond at 32, a bubbling flask at 212, a hot
  day out at 86, a weather report in the United States) and Kelvin (the
  coldest possible at 0, melting ice at 273, a light bulb's glow at
  3,000, no degree sign at 294). The board has three thermometers side
  by side with water's freezing and boiling points marked at the same
  heights on all three; the card's scale lights up gold, fills to the
  reading and shows its own numbers for freezing and boiling. Eight
  questions, one a day, and eleven facts in the notebook under Weather
  and ice. Facts from NIST ("SI units: temperature", "Redefining the
  kelvin") and APS News ("May 24, 1686: Birth of Daniel Gabriel
  Fahrenheit"). Test: `tests22640/tempscales.js` (outside the repo).
* **Card names that make you think (v1.277.1)** - 40 cards at 26
  older tables (OceanZones, Organs, EarthWater, SkyLayers, Oceans, Storms,
  RainLayers, Wetlands, Reefs, Deserts, Fronts, SoilLayers, MoonPhases,
  Pollinate, Galaxies, Precip, StarColours, SunLayers, SkinLayers,
  EyeParts, EarParts, Fingerprints, Microbes, Circles, Amphibians and
  Reptiles) had a name that was, or sat inside, the clue beside its
  answer on the key (like "The warmest ocean" next to "Indian: The warmest
  ocean"), so a card could be matched without reading it. Each has a new
  name (like "Warmest of all", "Round the South Pole", "Ancestors had
  legs"), 20 letters or fewer and on no other card; ids, questions,
  answers and sayings are unchanged, so saves are the same. New test
  `tests22620/nameclue.js` reads every card at every table with a key:
  all good on this version, and it finds the 40 on 1.277.0. What's new
  keeps only the names of 1.275.0 and 1.275.1; their words are in
  `HISTORY.md`.
* **Chlorophyll, carotenoid or anthocyanin? (v1.277)** - a leaf colour
  board, `src/game/leafcolours.js` (`GG.LeafColours`, on `GG.pickTable`
  with its usual answers and buttons, save key, card and screen
  `leafcolours`, ids `au-`), at the 204th table slot, in the snowy pine
  woods north of the house. Twelve cards, four for each pigment:
  chlorophyll (a summer maple leaf, catching sunlight, needles in winter,
  the first to fade), carotenoids (hidden all summer, quaking aspen,
  witch hazel, in the shade) and anthocyanins (red maple, cool, crisp
  nights, scarlet oak, purple all summer). The board shows a big maple
  leaf: the sun pours gold light into it, its green fades to show the
  yellow underneath, or red spreads through it under the moon of a cool
  night. Eight questions, one a day, and eleven facts in the notebook
  under Plants and fungi. Facts from the USDA Forest Service ("Why leaves
  change color"), Clemson Cooperative Extension ("Color changes in
  autumn leaves", HGIC 1029) and a USDA leaflet of the same name as
  published by the Massachusetts government. Test:
  `tests22600/leafcolours.js` (outside the repo).
* **A tidier notebook, part five (v1.276.1)** - `src/ui/notebook.js`:
  the Animals topic had 25 pages again, the most of any topic, so BugKey,
  AnimalGroups, BugParts, MammalBabies, Molluscs, FishGroups, Amphibians
  and Reptiles (the pages that sort animals into their groups) are a new
  topic, Kinds of animal, just after Animals (which keeps 17). The older
  table tests for those eight, and `tests19221/topics.js`, accept either
  topic name. New test `tests22580/kindtopic.js`: the eight are under
  Kinds of animal, the rest of Animals is where it was, every page with
  facts is in a named topic, and her notebook opens with the new topic
  when she has one of its pages. Checked too, with nothing to change:
  no words on any card's picture or board are drawn on top of other
  words, except where meant (the climate board's stacked calendar pages,
  and the transformation board's word with its mirror image). What's new
  keeps only the names of 1.274.0 and 1.274.1; their words are in
  `HISTORY.md`.
* **Rock, water, air or life? (v1.276)** - an Earth spheres board
  (`src/game/earthspheres.js`, `GG.EarthSpheres`, key `earthspheres`,
  letters `eh`), in the Rocks and the land topic of the notebook; it
  stands at 160,-1820, in the taiga north of the house, placed by pass
  11. The first card table with four kinds since the desert and glacier
  boards, so it uses their key layout (four rows, smaller signs). Twelve
  cards, three of each: towering mountains, grains on a beach and deep
  and hot (the partly melted rock under the crust) for the geosphere;
  salty seas, deep in the ground and an iceberg (ice is part of the
  hydrosphere, also called the cryosphere) for the hydrosphere; what we
  breathe, mostly nitrogen and a shield of ozone for the atmosphere; a
  great rainforest (the Great Bear Rainforest), on a log (a mushroom)
  and far out at sea (a blue whale, alive though it lives in the water)
  for the biosphere. The board: a little Earth whose rock, sea, ring of
  air or tiny trees light up gold. Daily questions also ask how much of
  the surface is water, which gas is most of the air, where most fresh
  water is and how rain and rock work together. Facts from National
  Geographic Education ("Earth's systems"), the US Geological Survey
  ("How much water is there on Earth?") and the UCAR Center for Science
  Education ("What's in the air?").
* **Little slips put right (v1.275.1)** - 29 daily questions that stop
  short for the answer to finish them (storms, glaciers, reefs, deserts,
  fronts, wetlands, soil layers, heat, energy and others) ended in three
  full stops; they now end in the one character the rest of the game uses
  (an ellipsis, written \u2026). The measuring board's doorway card said
  "How tall something is is a length too", and now says "A height is a
  length too". New test `tests22540/textlint.js` reads every card's
  name, words and saying, every daily question with its answers and why,
  and every notebook fact (13,912 in all) for a word written twice, two
  spaces, a space before a stop, three full stops, brackets that do not
  close and spaces at the ends: all good on this version, and it finds
  the 30 on 1.275.0. What's new keeps only the names of 1.273.0 and
  1.273.1; their words are in `HISTORY.md`.
* **Supernova, neutron star or black hole? (v1.275)** - a big star board
  (`src/game/starends.js`, `GG.StarEnds`, key `starends`, letters `xe`),
  in the Space topic of the notebook; it stands at -420,-1480, in the
  meadow north of the house, placed by pass 11. It goes on from the star
  life board (v1.249), which follows a star like the Sun to a white
  dwarf. Twelve cards, four of each: the biggest bang, outshines a
  galaxy, seen in 1054 (the Crab Nebula) and gold from stars for the
  supernova; a spoonful of star (10 million tons), a town-sized star, a
  space lighthouse (pulsars) and 30 spins a second (the Crab's) for the
  neutron star; not even light, found by its tug, our galaxy's middle
  (Sagittarius A*) and pictured in 2019 (M87*) for the black hole. The
  board: a red star swells and bursts in a ring of gold, a tiny core
  spins two sweeping beams, or a dark hole in a glowing ring pulls gold
  gas round it. Daily questions also ask about Jocelyn Bell Burnell,
  how often supernovas happen, the event horizon and the Event Horizon
  Telescope. Facts from NASA Space Place ("What is a supernova?"), NASA
  Science ("Black holes"; Hubble's "The Crab Nebula" and "Hubble's
  pulsars") and NASA JPL Education ("Telescopes get extraordinary view
  of Milky Way's black hole"). Each picture is clipped to its own frame,
  so a star's glow stays inside it.
* **Explanations that read well (v1.274.1)** - after a daily question
  the game says "Yes!" or "Not quite." and then the question's `why`
  (`GG.answerFn` in `src/core/util.js`, and the game's own question cards
  in `src/ui/quiz.js`). Twelve whys began with their own "Yes." or "No."
  (living, wherelive, scales, nature, daynight, materials, brightness,
  awake, climate and cavedrips), so a right answer of No read "Yes! No.
  ..."; they now start with the reason. The time board's thunder and tide
  whys began with "So" and "Because", and now give the answer first; the
  light board's began "That is a common mistake!", which read oddly after
  "Yes!". Eight more whys now name the right answer (seasons, the arm
  lever, the atom's size and mass, the comet's two tails, the tallest
  dunes, ultraviolet sunburn and a strong alkali), each from the facts
  already on its table. New test `tests22500/whyreads.js`: all 1,468
  whys read as whole sentences after "Yes!" or "Not quite." (it finds
  14 on 1.274.0). What's new keeps only the names of 1.272.0 and 1.272.1;
  their words are in `HISTORY.md`.
* **Add, take away or one letter? (v1.274)** - a Roman numeral board
  (`src/game/romannums.js`, `GG.RomanNumerals`, key `romannumerals`, letters
  `rx`), in the Shapes and numbers topic of the notebook; it stands at
  -400,-1400, in the meadow north of the house, placed by pass 11.
  Twelve cards, four of each: VII (days in a week), XII (the top of a
  clock face), VI (legs on an insect) and MDCCXXXII (the year 1732) are
  read by adding; IV (legs on a dog), IX (a cat's nine lives), XL (not
  extra large) and XC (degrees in a right angle) by taking a smaller
  letter away; V (points on a star), X (ten-pin bowling), C (years in a
  century) and M (metres in a kilometre) are one letter. The board: the
  numeral's letters on stone tiles, with a gold + between letters that
  add, a gold minus before a letter that takes away, or one tile in a
  gold frame, and the number it makes. Daily questions also ask about M
  and D, clock faces that write IIII, why 4 is IV, and where Roman
  numerals are still used. Facts from the Encyclopedia of Mathematics
  ("Roman numerals") and Wolfram MathWorld ("Roman Numerals").
* **The garden's own mesa (v1.273.1)** - the flat top board's daily
  question about where mesas are most often found (the US Southwest) is
  replaced by one about the garden's own Mesa (v1.20, `MESA` in
  `src/game/world.js`: an ellipse 580 wide with a 66 px cliff face, so
  wider than it is tall, flat-topped and steep-sided): is it a mesa, a
  butte or a plateau? Still eight questions. The README's v1.272 entry
  now says that the Mesa's own sign (`GG.MESA_FACTS` in `src/main.js`)
  already said what a mesa and a butte are. What's new keeps only the
  names of 1.271.0 and 1.271.1; their words are in `HISTORY.md`.
* **Key, scale or compass rose? (v1.273)** - a map board
  (`src/game/mapparts.js`, `GG.MapParts`, key `mapparts`, letters `mq`),
  in the Shapes and numbers topic of the notebook; it stands at
  -140,-1380, in the meadow north of the house, placed by pass 11.
  Twelve cards, four of each: a list of symbols, its other name (the
  legend), green for woods and blue for water, and a dot for a city for
  the key; like a ruler, 1 cm for 1 km, 1:50,000 and how much smaller
  for the scale; N, S, E and W, just one arrow (usually pointing north),
  north not always at the top, and moving on the map for the compass
  rose. The board: a little map with a wood, a river, a road and a town,
  its key, a bar scale and a compass rose; the key lights up the wood
  and the river, a gold bar measures along the map, or the needle swings
  and settles on north. Daily questions also ask about contour lines,
  grids and the cardinal directions. Facts from National Geographic
  Education ("Map"; "Cardinal directions and maps") and the US
  Geological Survey ("Finding your way with map and compass").
* **Two figures in a map dot (v1.272.1)** - since v1.172.1 things to
  do close together share one teal dot on the map, with a count once it
  is more than one (`tealDot` in `src/main.js`). Near the house ten now
  share one (at 348.8,116.8 on the map's 640 by 480), and "10" at 700
  14px Fredoka touched the dot's white ring (radius 11, line 2.5). A
  count of ten or more is now written at 12px. The map dot check
  (`tests19760/mapdots.js`, outside the repo) looked for teal at one
  pixel right of each dot's middle, which the "0" now covers; it counts
  teal pixels in the 15 by 15 square round the middle instead (30 or
  more). What's new keeps only the names of 1.270.0 and 1.270.1; their
  words are in `HISTORY.md`.
* **Plateau, mesa or butte? (v1.272)** - a flat top board
  (`src/game/flattops.js`, `GG.FlatTops`, key `flattops`, letters `tq`),
  in the Rocks and the land topic of the notebook; it stands at 1140,420,
  in the meadow east of the house, placed by pass 11. Twelve cards, four
  of each: many miles, the roof of the world (the Tibetan Plateau),
  layers of lava and the Grand Canyon cut into the Colorado Plateau for
  the plateau; Spanish for table, wider than tall, the biggest in the
  world (Grand Mesa, about 64 km long, with a cap of basalt) and a piece
  cut off by streams for the mesa; taller than wide, the Mittens in
  Monument Valley, becoming a spire and steep on every side for the
  butte. The board: the three side by side, each with a dark band of
  caprock; the one the card is about is outlined in gold while rain
  falls on it and bits of rock tumble down its sides. The sign at the
  garden's own Mesa (v1.20) says what a mesa and a butte are, but no
  table sorted the three or named a plateau. Facts from the
  National Park Service ("Plateaus and Mesas"; "Arid and semi-arid region
  landforms"), National Geographic Education ("Butte") and EBSCO Research
  Starters ("Mesa (geology)"; "Plateau (geography)").
* **Words that stand out, part two (v1.271.1)** - the contrast check of
  1.258.1 looked only at words inside card pictures (184 x 248); it now
  also looks at every word drawn on the stage left of x 416 (the boards
  and the older tables' whole scenes), and at each table's opening
  screen. A word fails when its contrast with what is under it is below
  3 on average, or below 3 for more than half its pixels. 27 did, at 16
  tables: the dune board's "side by side" card (white on pale sand;
  every other card there has dark words), and on the boards "hard rock"
  (river), the minus sign (energy), "rumble...", "equator" and "a
  hurricane now" (storms), "the tide goes out", the bird notes and
  "groundwater" (wetlands), "a lagoon" and "the coral keeps growing up"
  (reefs), "cold air" (fronts), "North America, Europe, Asia" (biomes),
  five labels and "liquid outer core" (earthquake waves), "New York" (sea
  moves), "2 km" (Moon features), "left" and "right" (joints),
  "record!" (climate), the rain layer bird notes, and the "?" before a
  card on the ocean zone and bridge boards. Each is now dark on pale or
  white on dark; the rain layer notes, which float over pale sky and dark
  leaves, are white with a dark edge. The check is
  `tests22420/contrast.js` (ONLY=Key,... for some tables, SHOW=1 for the
  near misses too). What's new keeps only the names of 1.269.0 and
  1.269.1; their words are in `HISTORY.md`.
* **Cirque, horn or arête? (v1.271)** - a mountain board
  (`src/game/icecarved.js`, `GG.IceCarved`, key `icecarved`, letters
  `gq`), in the Rocks and the land topic of the notebook; it stands at
  -1120,-140, in the meadow west of the house, placed by pass 11. Twelve
  cards, four of each: a round, steep-sided hollow, ice digging into the
  bedrock, a tarn inside and Piegan Glacier still in one for the cirque;
  three or more glaciers round one peak, a pyramid shape with flat faces,
  Reynolds Mountain and Flinsch Peak for the horn; a ridge between two
  glaciers, saw blades, the Garden Wall and the dips called cols for the
  arête. The board: mountains with a cirque at the left, a horn in the
  middle and a jagged ridge at the right; the one the card is about is
  drawn in gold, with ice moving down beside it. The glacier board (kinds
  of glacier) and the weathering board (a U-shaped valley) had none of
  these names. Facts from the National Park Service: Glacier National
  Park, "Glacial geology"; "Nunataks, arêtes, and horns"; and Glacier
  Bay, "Anatomy of a glacier". The game's two fonts keep one more
  character, the ê of arête (`python3 tests/fontsubset.py`: 118
  characters each).
* **Words that fit, part four (v1.270.1)** - a check of every word drawn
  on a card table's card, in its picture (184 x 248), on its board or
  beside them, for running past the edge it belongs to (122 card
  tables): only "Atlantic" on the strait board's Gibraltar card, 6 px
  past the picture's left edge. The gap between the two seas in
  `watershapes.js` is drawn 4 px further right and "Atlantic" centred at
  47 instead of 40. The check is now `tests22380/picedges.js` (run with
  ONLY=Key,... for some tables, NOMAIN=1 for the pictures alone). The one
  error the random-tap check (`cardfuzz`) reports at every table is its
  own test of itself, a button made to throw. What's new keeps only the
  names of 1.268.0 and 1.268.1; their words are in `HISTORY.md`.
* **Hot spring, geyser or mudpot? (v1.270)** - a hot water board
  (`src/game/hotwater.js`, `GG.HotWater`, key `hotwater`, letters `hy`),
  in the Rocks and the land topic of the notebook; it stands at 360,1040,
  in the meadow south of the house by the beach, the first table placed
  by pass 11 (`all` 11). Twelve cards, four of each: the most common,
  deep blue water, water circling round and wide-open pipes for the hot
  spring; the narrow place in the pipes, more than 500 in Yellowstone,
  Old Faithful (about 130 feet) and Steamboat (300 to 400 feet) for the
  geyser; acid that dissolves the rock, hardly any water, the smell of
  rotten eggs and paint pots for the mudpot. A daily question asks what a
  fumarole is, as steam vents are the fourth kind. The board: the ground
  from the side, and in gold a hot spring's water circling, a geyser
  bursting up through the narrow place in its pipe, or a mudpot
  bubbling. The time board (v1.261) gives how long Old Faithful erupts;
  this one gives how high. Facts from the National Park Service,
  Yellowstone, "Hydrothermal features".
* **Room near the house (v1.269.1)** - pass 10 of `GG.tableSpot` (the
  six rings from 1100 px out, 55 hundredths of the room the others keep)
  would soon have found room only far out: after about six more tables,
  3,000 to 4,500 px west of the house. Pass 11 looks at the same rings
  once more, in the same loop (`NEAR8` in `src/core/util.js`), with half
  the room, 80 px, still more than 20 px between two tables' fronts:
  the next 26 or so find room within about 3,200 px, half of them within
  2,000. A table takes pass 11 with `all` 11 in its `spot`; every table
  before has `all` 10 or less and stays where it was. Test:
  `tests22340/room11.js`. What's new keeps only the names of 1.267.0 and
  1.267.1; their words are in `HISTORY.md`.
* **Shelf, slope or abyssal plain? (v1.269)** - a sea floor board
  (`src/game/seafloor.js`, `GG.SeaFloor`, key `seafloor`, letters `sf`),
  in the Rivers and oceans topic of the notebook; it stands at 1760,620,
  in the meadow east of the house, beside the planet board.
  Twelve cards, four of each part: a few hundred feet deep, dry land in
  the ice ages, about 65 km wide and full of life for the shelf; the
  steep drop, canyons as big as the Grand Canyon, deep-sea corals and
  sponges, and whales travelling along the canyons for the slope; the
  flattest places on Earth, mud thousands of feet thick, the largest
  habitat on Earth and most common in the Atlantic for the abyssal plain.
  The board: the sea floor from the side, from the coast out to the deep;
  that part glows gold while a little gold submarine glides along it.
  The ocean zone board goes down through the water and the plate board
  names the ridge and the trench; this one names the floor between. Facts
  from NOAA ("Ocean floor features"; National Marine Sanctuaries, deep-sea
  canyons and slopes; the Sanctuary Integrated Monitoring Network on
  Monterey Canyon), the University of Texas Marine Science Institute
  ("Abyssal plains") and EBSCO Research Starters ("Continental shelf and
  slope"). Its pictures use a small `poly` of its own that takes [x, y]
  corners, as `GG.dr.poly` takes a flat list (the first look at the cards
  found the ground missing, drawn with the wrong one).
* **Marbles you can see (v1.268.1)** - the chances board's three marble
  cards (all blue, red or blue, a green marble from a red bag) drew the
  same closed bag, with the six marbles as a small row of 10 px circles
  under it; a check of each table's cards for pictures that look the same
  (only the marbles told them apart) found them. `bag` (`chances.js`) now
  draws the bag open at the front, with the marbles inside it, 13 px, in
  two rows of three. A timing of each table's first look for its place
  on the title screen found the triangle board's at 15 to 22 ms in one
  go, but only 4.6 ms when timed on its own, so most of that is other
  work landing on the same frame, and it is left as it is. What's new keeps only
  the names of 1.266.0 and 1.266.1; their words are in `HISTORY.md`.
* **Mercury, Venus or Mars? (v1.268)** - a planet board
  (`src/game/innerplanets.js`, `GG.InnerPlanets`, key `innerplanets`,
  letters `ir`), in the Space topic of the notebook; it stands at
  1680,680, in the meadow east of the house.
  Twelve cards, four of each planet: like our Moon, 88 days, hot days and
  cold nights and ice in its polar craters for Mercury; a sunrise in the
  west, a day longer than its year, bright in the sky and Earth's twin for
  Venus; Olympus Mons, Phobos and Deimos, Valles Marineris and dust storms
  for Mars. No temperature is given for Venus (the planet line-up board
  gives about 464 °C, NASA's Venus page about 467 °C). The board: the
  planet glows gold as it goes round a Sun at the board's edge, each on
  its own path and at its own speed. It goes with the giant moons board
  (v1.264). Facts from NASA Science (Mercury, Venus and Mars facts). Uses
  `GG.dr.words` and `GG.dr.arrowP` from the start.
* **Sharing helpers (v1.267.1)** - `GG.dr.words` (words centred on a
  point in the game's bold letters) and `GG.dr.arrowP` (a straight arrow
  whose pointed head grows with its width `w`; `GG.dr.arrow`, the older
  one, keeps its own fixed head), in `util.js`: 28 of the newer table
  scripts each had a letter-for-letter copy of `words`, and 6 of `arrow`;
  each now says `var words = GG.dr.words;` (and `var arrow =
  GG.dr.arrowP;`). The first try named it `arrow` too, and the older one,
  later in the same list, took its place; the pixel check caught it. The
  one-file copy is about 4.6 KB smaller, and every card of those 28 tables
  draws pixel for pixel as before (each card's last frame compared, before
  and after). A check for two cards in one table whose pictures came out
  the same by mistake found none: the close pairs are meant to look alike
  (89 and 91 degree angles; the twin rovers Spirit and Opportunity; the
  three marble bags, which differ in their marbles). What's new keeps only
  the names of 1.265.0 and 1.265.1; their words are in `HISTORY.md`.
* **Crescent, linear or star dune? (v1.267)** - a dune board
  (`src/game/duneshapes.js`, `GG.DuneShapes`, key `duneshapes`, letters
  `dq`), in the Rocks and the land topic of the notebook; it stands at
  20,-1800, in the snowy pine woods north of the house. Twelve cards, four of each kind: Earth and Mars, two horns, 100
  metres a year and wider than long for the crescent (barchan); a long
  ridge, over 160 km, side by side and a Y shape for the linear dune;
  three or more arms, up to 500 metres (Badain Jaran), growing upwards and
  the Grand Erg Oriental for the star dune. The board, seen from above:
  gold arrows of wind blow from one side over a crescent, from two sides
  along a ridge, or from all round a star. Facts from the US Geological
  Survey ("Types of dunes") and the US National Park Service (Great Sand
  Dunes, "Dune types"). The erosion board's sand dune card says only that
  wind makes dunes; this board is about their shapes.
* **Facts that agree (v1.266.1)** - a check over every table's cards,
  daily questions and notebook facts for a named thing (a capitalised
  name) given a number with a unit in two or more tables: 29 such names
  (Mount Everest at 8,848 m and "more than 8,700 m", the Mariana Trench at
  10,994 m and "nearly 11,000 m", the Moon's 28 and 29.5 days, which are
  its trip round the Earth and its phases, the Arctic Circle, the
  Tropics, Jupiter, Neptune, Tycho and others), and every one agrees. The
  ask card's name box (`ask-input`, in `index.html`) has
  `aria-labelledby` pointing at its question, so a screen reader says what
  to type; every other button and box in the game already had a name.
  What's new keeps only the names of 1.264.0 and 1.264.1; their words are
  in `HISTORY.md`.
* **Stalactite, stalagmite or column? (v1.266)** - a cave board
  (`src/game/cavedrips.js`, `GG.CaveDrips`, key `cavedrips`, letters
  `cq`), in the Rocks and the land topic of the notebook; it stands at
  -480,-1580, in the snowy pine woods north of the house. Twelve cards, four of each kind: hanging tight, the soda straw,
  the Greek name and the massive pendants for the stalactite; might, the
  mound where drops land, the wider one and the 2.2 million year old one
  in Lehman Caves for the stalagmite; meeting, floor to ceiling, the
  broomstick and over 20 metres for the column. It goes with the lava tube
  on Cloudtop Ridge, which has no stalactites because it is lava, not
  limestone (one of its daily questions asks why). The board: the one
  that hangs glows gold while drops fall from its tip, the one on the
  floor while drops land on it, or the column from top to bottom. Facts
  from the US National Park Service (cave formations, and the pages of
  Mammoth Cave, Great Basin and Oregon Caves).
* **Answers left for you to find (v1.265.1)** - a check over every table
  built with `GG.dr.kit` for a card whose name or ask names one of its own
  table's kinds as a whole word: 26 of about 1,300 cards named their own
  answer. 21 reworded: the woodscrew (machines), icicles (state changes),
  violin, cello and double bass (orchestra), radio waves and geothermal
  (energy stores), the valley glacier, the meteor shower, the rip current,
  the leaning loop (fingerprints), the grouse (bird feet), noughts and
  crosses and the chessboard (prime and square numbers), the sticker
  collection (number patterns), the Green Bank dish and ALMA (telescopes),
  the Pillars of Creation and the Spirograph (lives of stars), Greenland
  (islands and land) and krill (sea life). Five kept, where the name is
  the lesson: half past and quarter past (fractions), the cold and warm
  fronts, and the shield volcano. What's new keeps only the names of
  1.263.0 and 1.263.1; their words are in `HISTORY.md`.
* **Petal, stamen or pistil? (v1.265)** - a flower board
  (`src/game/flowerparts.js`, `GG.FlowerParts`, key `flowerparts`,
  letters `fq`), in the Plants and fungi topic of the notebook; it stands
  at -220,-1380, in the meadow north of the house. Twelve cards, four of each
  kind: colours, a landing pad, ultraviolet markings and red tubes for
  hummingbirds for the petals; the anther, the filament, more than one and
  the male part for the stamen; the stigma, the style, the ovary and only
  one for the pistil. The Parts table has her tap a petal, an anther, the
  stigma and the ovary in a close-up; this one puts the anther and its
  filament together as a stamen, and the stigma, style and ovary as the
  pistil. The board: a flower cut in half,
  and the part glows gold, with pollen floating off the stamens or a seed
  swelling in the ovary. Facts from the University of Florida IFAS
  Extension (Parts of a flower) and the US National Park Service (Rocky
  Mountain National Park, Wildflower anatomy). Nectar is left out, as
  nothing in the game is eaten or drunk.
* **Facts that stay true, part four (v1.264.1)** - the Curiosity card
  on the spacecraft board (`spacecraft.js`) said the rover drives across
  Mars, true while it works; it now says it touched down in 2012 to drive
  across it. Two checks over every table built with `GG.dr.kit`: each
  card's words open with its own kind's name (1,300 or so cards), and each
  daily question's explanation names its right answer rather than a wrong
  one (about 1,400 questions, the 31 the check flagged read by hand): all
  right. What's new keeps only the names of 1.262.0 and 1.262.1; their
  words are in `HISTORY.md`.
* **Jupiter, Saturn or Uranus? (v1.264)** - a moon board
  (`src/game/giantmoons.js`, `GG.GiantMoons`, key `giantmoons`, letters
  `gm`), in the Space topic of the notebook; it stands at -440,-1320, in
  the meadow north of the house. Twelve cards, four of each kind: Io,
  Europa, Ganymede and Callisto for Jupiter; Titan, Enceladus, Mimas and
  Iapetus for Saturn; Titania, Miranda, Ariel and Umbriel for Uranus. No
  count of moons is given, as the counts keep changing. The board: a gold
  planet comes out in the middle, banded Jupiter, ringed Saturn or Uranus
  on its side, with a little moon going round it. Facts from The Planetary
  Society (Jupiter's Galilean moons) and NASA Science (Saturn's and
  Uranus's moons).
* **Fairer questions (v1.263.1)** - the daily questions of every table
  were checked for how often the right answer is also strictly the longest
  of its options (it can then be guessed by its length; the options are
  shown in a shuffled order, but the length still shows). At eight older
  tables it was more than half: the oil and water layers (`layers.js`),
  the torch test, the mirror, the shape race, the lever, the pulley, the
  loudness meter and the skeleton, each 4 of 7. One wrong answer at each is
  now a little longer, and the check finds none left over half (25 tables are at exactly half, as the checks for new tables allow). What's new
  keeps only the names of 1.261.0 and 1.261.1; their words are in
  `HISTORY.md`.
* **Plankton, nekton or benthos? (v1.263)** - a sea board
  (`src/game/sealife.js`, `GG.SeaLife`, key `sealife`, letters `nk`), in
  the Rivers and oceans topic of the notebook; it stands at -1040,-760, in
  the meadow north-west of the house. Twelve cards, four of each kind: a
  jellyfish, tiny green drifters, a baby crab and krill for plankton; a
  school of fish, a squid, a sea turtle and a penguin for nekton; a sea
  star, corals, a grown-up crab and worms in the mud for benthos. The
  board: gold specks and a little gold jellyfish drift along with the
  current, a gold fish swims against it, or a gold sea star on the sea
  floor glows. Facts from NOAA's National Ocean Service (plankton, benthic,
  corals), the Woods Hole Oceanographic Institution (benthic life) and
  Segar and others, Introduction to Ocean Sciences (American
  Meteorological Society; nekton).
* **A look round by night (v1.262.1)** - every kind of ground
  (`W.biomeRaw`, 24 of them) drawn by night in clear weather, rain and snow,
  and at sunset: nothing drawn wrong. The words painted into card pictures
  were checked against each kind's name and key clue: none says more than
  the card's own words. In `GG.tableSpot` the closer looks of all 8, 9 and
  10 at each of the six rings (75, 65 and 55 hundredths of the room) were
  three copies of one loop; they are now one loop over `NEAR8`, with each
  list of rooms made when first needed. The same spots in the same order:
  50 more fake tables find exactly the same places for all 8, 9 and 10,
  and every table stays where it was. What's new keeps only the names of
  1.260.0 and 1.260.1; their words are in `HISTORY.md`.
* **Bark, sapwood or heartwood? (v1.262)** - a trunk board
  (`src/game/trunklayers.js`, `GG.TrunkLayers`, key `trunklayers`, letters
  `tn`), in the Plants and fungi topic of the notebook; it stands at
  700,940, in the meadow south-east of the house, the first table found by
  pass 10. Twelve cards, four of each kind: keeps the world out, rain and
  dry air, sugars on the move and it turns to cork for the bark; water
  going up, the new wood, one to 20 rings and slowly changing for the
  sapwood; the middle pillar, dead but strong, as strong as steel and
  twenty tons for the heartwood. The board: the bark round a slice of
  trunk glows gold, the sapwood glows gold while drops of water rise beside
  it, or the heartwood glows gold ring by ring. Facts from the US Forest
  Service ("Anatomy of a tree"), the Arbor Day Foundation ("Anatomy of a
  tree") and Iowa State University Extension ("Tree anatomy 101").
* **Room for more tables (v1.261.1)** - after the 195th table pass 9 of
  `GG.tableSpot` had no room left (the world ends about 3,900 px west of
  the house), so pass 10 (`all` 10) looks at each of the six rings once
  more before a farther one, keeping 55 hundredths of the room the older
  tables keep (88 px): the 190th table finds a place about 1,200 px from
  the house, and there is room for about 33 more. Tables that ask for pass 9
  or less never look there, so every table stays where it was
  (`tests22160/room10.js`). The one-file copy's limit in the checks goes
  from 5.5 MB to 6 MB. What's new keeps only the names of 1.259.0 and
  1.259.1; their words are in `HISTORY.md`.
* **Seconds, minutes or hours? (v1.261)** - a clock board
  (`src/game/timeunits.js`, `GG.TimeUnits`, key `timeunits`, letters
  `tu`), in the Shapes and numbers topic of the notebook; it stands at
  3020,-1700, in the snowy pine woods north-east of the house. Twelve
  cards, four of each kind, each with a stopwatch showing only the number:
  light from the Moon, a mile of thunder, a cheetah's start and five miles
  in one for seconds; sunlight to Earth, to Mars and to Jupiter and Old
  Faithful for minutes; one spin of Earth, a day on Jupiter, sunlight to
  Neptune and tide to tide for hours. The board: a gold second hand races
  round the clock, a gold minute hand sweeps round it, or a gold hour hand
  turns slowly while a gold hourglass runs. Facts from NASA (sunlight's
  times, the planets' days, the space station), Royal Museums Greenwich
  (moonlight), the US National Weather Service (thunder), Smithsonian's
  National Zoo (the cheetah), the National Park Service (Old Faithful) and
  NOAA (the tides).
* **Facts that stay true, part three (v1.260.1)** - four more older
  facts gave a number that changes, or a record that keeps being broken:
  the heaviest pumpkin ever (2,819 lb; Guinness World Records saw it broken
  twice in October 2026, by 2,856 lb and then 3,156 lb), and counts of
  Washington's western pond turtles and moose and of wild giant pandas with
  no year. The pumpkin card now says giant contest pumpkins can weigh more
  than 3,000 pounds, the turtle card says when fewer than two hundred were
  left (the 1990s, WDFW), the moose card gives its count's year (about
  5,000 as of 2015, WDFW) and the panda card its count's (1,864 in the count
  released in 2015, WWF) (`src/data/pickables.js`, `src/data/animals.js`;
  sources in a note beside each). What's new keeps only the names of
  1.258.0 and 1.258.1; their words are in `HISTORY.md`.
* **Equator, tropic or polar circle? (v1.260)** - a globe board
  (`src/game/latlines.js`, `GG.LatLines`, key `latlines`, letters `lq`), in
  the Space topic of the notebook; it stands at -2340,-1140, in the desert
  north-west of the house. Twelve cards, four of each kind: latitude zero,
  two halves, the long way round and the quickest sunset for the Equator;
  the June Sun, the December Sun, about 23.5 degrees and as far as it goes
  for the tropics; the midnight Sun, no sunrise at all, about 66.5 degrees
  and on the move for the polar circles. The board: a gold Equator runs
  right round the turning globe, a gold sunbeam lands right overhead on one
  tropic and then the other, or a little gold Sun circles above the polar
  circle without setting. Facts from National Geographic Education
  (equator, latitude, solstice), the IAU Office of Astronomy for Education's
  glossary (the polar circles) and EBSCO Research Starters (the Arctic
  Circle).
* **Facts that stay true, part two (v1.259.1)** - five older facts said
  something that changes from year to year, or more than their sources
  show: Gala as Washington's second biggest apple after Red Delicious and
  Red Delicious as still the biggest (the Washington State Tree Fruit
  Association's 2024 forecast had Gala at 19% and Red Delicious at 13%), a
  yearly tonnage of Washington's sweet cherries, "60 out of every 100"
  apples in the USA, and the Skagit Valley's as the biggest tulip festival
  in North America. Each now says only what stays true (`src/data/fruit.js`,
  `src/data/leaves.js`, `src/data/pickables.js`; sources in a note beside
  each). What's new keeps only the names of 1.257.0 and 1.257.1; their words
  are in `HISTORY.md`.
* **Nucleus, coma or tail? (v1.259)** - a comet board
  (`src/game/cometparts.js`, `GG.CometParts`, key `cometparts`, letters
  `cx`), in the Space topic of the notebook; it stands at -2860,-1760, in
  the tundra north-west of the house. Twelve cards, four of each kind: the
  frozen heart, less than 16 km, a dark coat and Stardust flew by for the
  nucleus; round the core, as it warms up, bigger than planets and far and
  wide for the coma; always facing away, white and blue, longer near the
  Sun and millions of km for the tail. The board: a gold frozen core turns
  slowly, a gold fuzzy cloud swells round it, or a gold comet's tail
  streams away from a little Sun. Facts from NASA Space Place (what is a
  comet?), NASA Science (comet facts) and EBSCO Research Starters (a
  comet's coma).
* **Words that stand out (v1.258.1)** - every word written inside the
  110 tables' painted card pictures was checked for how well it stands out
  from the pixels under it (the contrast between the two, as for text on a
  screen); three stood out too little and were given darker letters:
  "fresh water" on the fish board's lamprey card
  (`src/game/fishgroups.js`), "jump!" on the frog board
  (`src/game/amphibians.js`) and the 1 on the decimals board's penny
  (`src/game/decimals.js`). What's new keeps only the names of 1.256.0 and
  1.256.1; their words are in `HISTORY.md`.
* **Lake, bay or strait? (v1.258)** - a water map board
  (`src/game/watershapes.js`, `GG.WaterShapes`, key `watershapes`,
  letters `ws`), in the Rivers and oceans topic of the notebook; it stands
  at 3020,400, in the rainforest east of the house. Twelve cards, four of
  each kind: deep in Russia, called a sea, in a volcano and a river's old
  bend for lakes; the biggest one, a drowned river, Rio's harbour and
  opens onto a lake for bays; the only way in, Europe and Asia, round the
  south and The Narrows for straits. The board: gold ripples spread across
  a lake, gold waves roll into a bay from its open side, or a gold boat
  sails through a strait. Facts from National Geographic Education's
  encyclopedic entries for lake, bay and strait.
* **Quicker card names (v1.257.1)** - `GG.dr.cardLabel`,
  `GG.dr.resultBar` and `GG.dr.topCards` (`src/core/util.js`), which
  every card table uses, now paint their words once with `GG.dr.still`
  (slots `~name`, `~bar` and `~top`, keyed by what they show) and copy
  them, when the context is a card on its page with an upright, unshifted
  transform (`GG.dr.ovl` finds the page and the pixel ratio); otherwise,
  and inside the painting itself, they draw as before. What's new keeps
  only the names of 1.255.0 and 1.255.1; their words are in `HISTORY.md`.
* **Proton, neutron or electron? (v1.257)** - an atom board
  (`src/game/atomparts.js`, `GG.AtomParts`, key `atomparts`, letters
  `ao`), in the Materials topic of the notebook; it stands at -2960,-600,
  in the desert west of the house. Twelve cards, four of each kind: a plus
  charge, the atomic number, six in carbon and named by Rutherford for
  protons; a charge of zero, found in 1932, makes an isotope and a hair
  heavier for neutrons; a minus charge, about 1,800 to one, atom to atom
  and makes an ion for electrons. The board: the gold protons in a nucleus
  glow with their plus signs, the plain gold neutrons glow, or a gold
  electron runs round the nucleus. Facts from OpenStax Chemistry 2e
  (atomic structure and symbolism), OpenStax Chemistry: Atoms First 2e
  (the evolution of atomic theory), the US Energy Information
  Administration (the science of electricity) and the US Nuclear
  Regulatory Commission (what is an atom).
* **Quicker plant, rock, sock and bottle band tables (v1.256.1)** - four
  older stations drew parts every frame that never change. The plant
  test's frosty lawn (`drawLawn` in `src/game/plantneeds.js`) is painted
  once with `GG.dr.still` (slot `lawn`, with round line caps, as the
  stems left them); the rock shelf's rock (`rock` in
  `src/game/rocktypes.js`) once for each rock (slot `rock`, key the
  rock's id); the sock walk's sock (`sockStill` in `src/game/socks.js`)
  once for each place it hangs; and each bottle band bottle's glass and
  water marks (`drawGlass` in `src/game/band.js`) once for each bottle,
  while the water, the rings of sound and the pouring stay live under
  it. In the test copy, the plant test 2.2 down to 0.7 ms a frame, the
  rock shelf 1.6 down to 0.1, the sock walk 1.3 down to 0.1, the bottle
  band 2.0 down to 1.2. What's new keeps only the names of 1.254.0 and
  1.254.1; their words are in `HISTORY.md`.
* **Rocky planet, gas giant or ice giant? (v1.256)** - a planet board
  (`src/game/planetkinds.js`, `GG.PlanetKinds`, key `planetkinds`,
  letters `pk`), in the Space topic of the notebook; it stands at
  2980,-480, in the rainforest east of the house, by the solid shape
  board. Twelve cards, four of each kind: our home, the hottest planet,
  small and near, and dry and cold Mars for rocky planets; the biggest
  planet, a giant storm, the grandest rings and nowhere to land for gas
  giants; spins on its side, the fastest winds, icy fluid inside and the
  farthest planet for ice giants. The board: a gold spacecraft lands on
  a gold rocky planet, a gold giant's bands of cloud stream round it, or a
  gold ice giant shows its small core while its rings turn on their side.
  Facts from The Planetary Society (what planets are made of) and NASA
  Science's pages on the inner solar system, Jupiter, Saturn, Uranus and
  Neptune.
* **Quicker squirrel, beak and bottle games (v1.255.1)** - three of the
  first stations drew everything every frame while they waited. The
  squirrel's woodland floor (`ground` in `src/game/stash.js`) is painted
  once with `GG.dr.still` (slot `ground`); the beak game's dish
  (`drawFood` in `src/game/beaks.js`) once for each share taken (slot
  `food`, key the food and the share), except the pond and the fish,
  which move; and the bottle bench's pine cones (`src/game/bottle.js`) go
  through `cone`, which draws a cone as it is the first frame it looks a
  new way, and from the next frame copies a picture of it (one slot for
  each place: the weather cone, the soaking cone, the cone in the bottle,
  the one held over it and the shelf), so a cone that is opening or
  shutting is still drawn afresh each frame. In the test copy, the
  squirrel game 3.6 down to 1.1 ms a frame, the beak game 2.6 down to 1.1,
  the bottle bench 5.2 down to 0.5; three pixels by the shelf bottles
  moved by a shade. What's new keeps only the names of 1.253.0 and
  1.253.1; their words are in `HISTORY.md`.
* **Face, edge or vertex? (v1.255)** - a solid shape board
  (`src/game/shapeparts.js`, `GG.ShapeParts`, key `shapeparts`, letters
  `vx`), in the Shapes and numbers topic of the notebook; it stands at
  3000,-280, in the rainforest east of the house. Twelve cards, four of
  each part: the top of a box, six on a dice, a pyramid's base and four
  triangles for faces; where walls meet, twelve on a cube, round a tin and
  nine on a tent for edges; a box's corner, eight on a cube, the tip of a
  cone and five on a pyramid for vertices. The board: a gold cube's three
  seen faces fill in, its twelve edges light up, or its eight corners pop
  out, one after another (hidden ones dashed or faint). Facts from the
  Open University's OpenLearn (3D shapes) and Third Space Learning (what
  are 3D shapes); the two differ on whether a curved surface is a face,
  so nothing asks how many faces a cylinder, cone or sphere has. The
  pictures share three small drawers (`boxPts`, `pyrPts`, `prismPts`)
  and `edges`, which strokes the seen edges in one path and the hidden
  ones dashed in another.
* **Quicker star colour cards (v1.254.1)** - the star colour board
  (`src/game/starcolours.js`) paints its night sky once with
  `GG.dr.still` (slot `sky`), Orion once for each way he looks (slot
  `orion`, keyed by the star ringed and whether the colours show), and
  its forty stars once for each of their three looks (slot `many`: all
  white, a few coloured, the red ones too). The many-stars card 1.51 down
  to 0.22 ms a frame, every other card of the board about 0.25 ms
  quicker; no pixel moved by more than a shade. What's new keeps only the
  names of 1.252.0 and 1.252.1; their words are in `HISTORY.md`.
* **Metal, non-metal or metalloid? (v1.254)** - an element board
  (`src/game/metalkinds.js`, `GG.MetalKinds`, key `metalkinds`, letters
  `nm`), in the Materials topic of the notebook; it stands at
  -2180,-2040, in the tundra north-west of the house. Twelve cards, four
  of each kind: drawn into wire, bends not breaks, shiny and conducts and
  a liquid one (mercury) for metals; mostly gases, a diamond, soft and
  slippery (graphite) and yellow sulfur for non-metals; computer chips, a
  semiconductor, in the crust and heat-proof glass for metalloids. The
  board: a gold bar is drawn out into a wire, gold bubbles of gas rise, or
  a gold spark crawls dimly across a chip. Facts from OpenStax Chemistry
  2e, 2.5 The Periodic Table, 18.3 (the metalloids) and 18.4 (the
  non-metals); the metalloid list names only boron, silicon, germanium,
  antimony and tellurium.
* **Quicker leaves and prairie grass (v1.253.1)** - the leaf board's
  rows on the right (`board` in `src/game/leaftypes.js`) are painted once
  with `GG.dr.still` (slot `board`, key `lit-` and the answer, or `none`
  before she answers) whenever they cannot change: before she answers,
  and from 3 seconds into the run (the answer fully lit and the
  leaflets counted). The region runs from x 180 to 390 and y 50 to 314,
  so the lit bud's ring, which reaches x 197, is kept. A beech card 1.45
  down to 0.62 ms a frame. The biome board's 64 prairie tufts are
  stroked a colour at a time (two strokes, or one for burnt grass) in
  place of 64: a bison card 3.8 down to 2.4 ms when timed closely. The
  grass's two greens now go on one after the other, so where tufts cross
  the lighter one can sit on top; no other pixel moved by more than a
  shade. What's new keeps only the names of 1.251.0 and 1.251.1; their
  words are in `HISTORY.md`.
* **Turtle, squamate or crocodilian? (v1.253)** - a reptile board
  (`src/game/reptiles.js`, `GG.Reptiles`, key `reptiles`, letters `rq`),
  in the Animals topic of the notebook; it stands at -2300,760, in the
  mountains west of the house. Twelve cards, four of each group:
  a shell of bone, two shells joined, eggs on land and from 8 cm to 2 m
  for turtles; tasting the air, lizards long ago, tiny leftover legs (a
  boa's spurs) and gecko to dragon for squamates; a fast gallop, mostly in
  water, caring parents and cousin of dinosaurs for crocodilians. The
  board: a gold turtle shows the backbone and ribs in its shell, a gold
  snake slides along flicking its tongue, or a gold crocodile gallops.
  Facts from OpenStax Biology 2e, 29.4 Reptiles (no species counts, as
  those keep growing). The snake is one filled shape, thin at the tail,
  and the pond board's caecilian now strokes its 22 rings in one path.
* **Quicker keys for older tables (v1.252.1)** - `GG.dr.keyPanel` now
  hands its rows the context to draw on, as a third argument, and when a
  table's rows take it (`function (e, _k, c)`, the inner `c` standing in
  for the card's own), the finished key (four fifths of the way through
  the run) is painted once for the card with `GG.dr.still` (slot `key`,
  keyed by the card's id, 10 px to spare all round) and copied. The 26
  tables that call `keyPanel` themselves were given that argument.
  `GG.dr.keyAt(T, cv, C)` gives where the key may keep it (the page, the
  pixel ratio and the card); `cardDraw` uses it, and so do the seven of
  those tables that draw their cards themselves (bridges, earth layers,
  ocean zones, oceans, orchestra, sky bodies, sky layers). Pixels checked
  against 1.252.0 for every finished card of those 26 tables. What's new
  keeps only the names of 1.250.0 and 1.250.1; their words are in
  `HISTORY.md`.
* **Frog, salamander or caecilian? (v1.252)** - a pond board
  (`src/game/amphibians.js`, `GG.Amphibians`, key `amphibians`, letters
  `fs`), in the Animals topic of the notebook; it stands at 2460,300, in the
  rainforest east of the house.
  Twelve cards, four of each group: from a tadpole, long back legs,
  calling to talk and from 7 mm to 32 cm for frogs; legs and a tail, no
  lungs at all, young for ever (the axolotl) and a guarded nest for
  salamanders; no legs at all, like an earthworm, nearly blind and born
  alive for caecilians. The board: a gold frog leaps in hops, a gold
  salamander walks with its body swinging, or a gold caecilian wriggles
  through the soil. Facts from OpenStax Biology 2e, 29.3 Amphibians, and
  AmphibiaWeb's By the Numbers (nearly nine in ten kinds are frogs).
* **Quicker keys, ponds and quakes (v1.251.1)** - `GG.dr.keyFx`, the
  key beside a card shared by 65 tables, keeps its finished picture: once
  the run is four fifths done (the panel fully faded in and the answer's
  row fully lit, so nothing on it changes), it is painted once for that
  answer with `GG.dr.still` into the table's card store (slot `key`, freed
  with the rest when the page is let go) and copied each frame. `cardDraw`
  tells it where, through `GG.dr._keyAt` (the table's page id, found once
  from its canvas, and its pixel ratio), only while the card's effect
  draws. Those cards take about 0.4 to 0.5 ms less a frame. The wetland
  board's shrinking pond draws its 36 moss stars in runs of one colour,
  in the same order (three green, one red: 18 strokes and fills in place
  of 72), and the earthquake board fills its 96 dots in
  one or two paths (the top row still under the lines on the squeeze
  card), its fence posts and grass flecks in one each, and strokes its
  seismogram grid in one path. Pixels checked against 1.251.0 for every
  finished card of those tables. What's new keeps only the names of
  1.249.0 and 1.249.1; their words are in `HISTORY.md`.
* **Jawless, cartilaginous or bony fish? (v1.251)** - a fish board
  (`src/game/fishgroups.js`, `GG.FishGroups`, key `fishgroups`, letters
  `fg`), in the Animals topic of the notebook, the first table whose spot
  says all 9 (1.250.1). Twelve cards, four of each group: slime to
  escape, back to fresh water, no paired fins and years in a river for
  jawless fish; a shark's skeleton, a flat ray, feeling electricity and
  tooth-like scales for cartilaginous fish; a swim bladder, a gill cover,
  the coelacanth and the biggest group for bony fish. The board: a gold
  jawless fish wriggles along, a gold shark's cartilage skeleton bends
  as it swims, or a gold fish shows its bones and swim bladder. Facts
  from OpenStax Biology 2e, 29.2 Fishes.
* **Room nearer the house (v1.250.1)** - `GG.tableSpot` gains pass 9:
  a table whose spot says all 9 (none yet: the next new table will),
  having found no room in one of pass 8's six rings (`farW7a` to
  `farW7f`, at three quarters of the room kept from the tables before
  it), looks at that same ring again at 65 hundredths of the room (104
  px, more than the 100 px two tables' fronts need not to overlap)
  before moving on to the next ring, with its own place to start from
  (`near9` + ring). Tables saying 8 or less never look there, so every
  place is the same (the spots check unchanged). With all 9 the next
  table finds room at -600,-1420 from the house (a meadow) instead of
  2460,300 (the 180th would have stood at -2180,-2040 in the far tundra),
  and the first fallback moves from the 191st table to the 196th. The
  averages board's colour cards stand at 38 + 36 px a cup (was 34 + 38),
  so the first and last names keep inside the picture. What's new keeps
  only the names of 1.248.0 and 1.248.1; their words are in `HISTORY.md`.
* **Island, peninsula or isthmus? (v1.250)** - a map board
  (`src/game/landshapes.js`, `GG.LandShapes`, key `landshapes`, letters
  `lm`), east of the house, in the Rocks and the land topic. Twelve cards,
  four of each: Greenland, Surtsey, Madagascar and an ait in a river for
  an island; most of Florida, Spain and Portugal, the two Koreas and a
  point with just a lighthouse for a peninsula; Panama, Suez, the Panama
  Canal's 14,000 ships a year and a tombolo for an isthmus. The board: a
  little map where a gold wave runs round an island, gold water lines a
  peninsula on three sides, or a gold strip joins two lands. Facts from
  National Geographic Education (Island, Peninsula and Isthmus).
* **Quicker atoms, coral and calendars (v1.249.1)** - timing every
  card's frames again after 1.248.1, the slowest were the states of
  matter board's packed solids (gold, copper, iron, salt and rust: up to
  130 atoms, each a fill, an outline and a shine every frame). `atom` in
  `src/game/matter.js` now paints each kind of atom at each size once a
  card (`GG.dr.stillImg`, slot `atom` + kind + size) and copies it; the
  atoms are round, so a turned molecule copies them just the same. Gold
  about 4.2 ms down to 1.2 (with other checks running). The reef board's
  `ring` fills its blobs a colour at a time and the climate board's
  calendar `page` its 28 dots at once (`GG.dr.dot`). Pictures the same
  but for edge pixels by a shade. What's new keeps only the names of
  1.247.0 and 1.247.1; their words are in `HISTORY.md`.
* **Nebula, red giant or white dwarf? (v1.249)** - a star board
  (`src/game/starlife.js`, `GG.StarLife`, key `starlife`, letters `ys`),
  north-east of the house, in the Space topic of the notebook. Twelve
  cards, four of each stage: the Pillars of Creation, a star nursery, a
  huge cold cloud and IC 418 (the Spirograph Nebula) for a nebula; the Sun
  one day, out of hydrogen, hundreds of times bigger and helium into
  carbon for a red giant; only the core left, the size of Earth, a heavy
  teaspoon and slowly fading for a white dwarf. The board: gold knots in a
  cloud light up as new stars, a yellow star swells into a red giant and
  pulses, or a red giant's outer layers drift off as a gold ring round a
  tiny white core. Facts from NASA Science (The Lives, Times and Deaths of
  Stars), NASA Imagine the Universe (Stars) and ESA Kids (Stars).
* **Quicker snow, moss and grass (v1.248.1)** - timing all 1,207
  cards' frames once done (`/tmp/sh/cardtime.js` style: the card drawn
  20 times), the slowest were the wetland board's moss card (about 3.9
  ms: 90 moss stars, each a stroke and a fill, every frame), the rain and
  snow board's three snow cards (about 3 ms: 18 falling flakes of 18
  strokes each) and the biome board's four grassland cards (about 3 ms:
  64 tufts of 5 strokes each). The moss bed and the rain card's sky,
  clouds and bog are now `GG.dr.still` pictures painted once a card; one
  falling flake is painted once (`GG.dr.stillImg`, 18 px square) and
  copied for each; and `flake` and `tuft` each stroke one path. Moss
  about 0.7 ms, rain about 0.8, snow about 0.55, grassland about 1.8;
  pictures the same but for a few edge pixels by a shade. The water
  board's key writes its names from 467 px in up to 119 (Lakes and rivers
  is 118 px). What's new keeps only the names of 1.246.0 and 1.246.1;
  their words are in `HISTORY.md`.
* **Radius, diameter or circumference? (v1.248)** - a circle board
  (`src/game/circles.js`, `GG.Circles`, slot 175, all 8): twelve round
  things being measured, three a day (a sprinkler's reach, a pair of
  compasses, a clock's minute hand, half the way across, across a coin,
  across a round table, twice the radius, over a trampoline, edging for a
  rug, round a paint lid, just over three diameters and a walk round a
  pool), and she says whether each is the radius, the diameter or the
  circumference. Then a gold line sweeps round from the centre like a
  clock hand, turns across the circle through its centre, or a gold ring
  is drawn all the way round. From OpenStax Prealgebra 2e (5.3, its
  circles part) and Prealgebra (9.5). Its facts are in the notebook under
  Shapes and numbers.
* **Card names that fit (v1.247.1)** - after the key's headings and
  clues (1.244.1, 1.246.1), the names along the top of a card
  (`GG.dr.topCards`): once a card was done its name moved left to make
  room for the tick and was written in at most 152 px (160 on some
  boards), so 70 names on 45 boards were squeezed narrow (`The most
  common kind`, 180 px, the most). The tick now sits at 82 px from the
  middle of its box instead of 78 and a done name is written 8 px left of
  the middle in at most 160 px, the same on every board (`topCards` no
  longer takes its own numbers), and the 20 names still over 160 px are
  shorter (`Most common kind`, `The Rockies`, `Hubble telescope`,
  `6,000 metres down`, `New Guinea echidna` and so on). What's new keeps
  only the names of 1.245.0 and 1.245.1; their words are in
  `HISTORY.md`.
* **Gastropod, bivalve or cephalopod? (v1.247)** - a shell board
  (`src/game/molluscs.js`, `GG.Molluscs`, slot 174, all 8): twelve
  molluscs, three a day (a garden snail, a slug, a snail's eye stalks, a
  leaping conch, a clam's hinge, an oyster's pearl, a bay scallop, rock
  borers, an octopus, the giant squid, a nautilus and a squid's jet), and
  she says whether each is a gastropod, a bivalve or a cephalopod. Then a
  gold snail crawls along on its foot leaving a trail, a gold clam opens
  and shuts on its hinge, or a gold squid jets away tail first. From
  OpenStax Concepts of Biology (15.4), the Natural History Museum
  (molluscs, and how oysters make pearls) and the Florida Fish and
  Wildlife Conservation Commission (bay scallop). Its facts are in the
  notebook under Animals.
* **Key clues that fit (v1.246.1)** - after the headings (1.244.1),
  the clues under each key (`secret`, written by `GG.dr.keyPanel` at
  15 px in at most 160 px): sixteen were 161 to 168 px and so squeezed a
  little narrow. Each is now a shorter clue that says the same, such as
  `Most roots grow here` (topsoil), `Meteors burn up here` (mesosphere),
  `Pumps blood round` (heart) and `Keeps going round` (orbiter); no clue
  in use is over 160 px now (the eclipse board's long `secret`s are not
  drawn: it has a key of its own). What's new keeps only the names of
  1.244.0 and 1.244.1; their words are in `HISTORY.md`.
* **Bacteria, virus or fungus? (v1.246)** - a microscope board
  (`src/game/microbes.js`, `GG.Microbes`, slot 173, all 8): twelve things
  that microbes do, three a day, and she says whether each is bacteria, a
  virus or a fungus. Then a microscope's round view opens: gold bacteria
  (balls, rods and spirals) drift by, little viruses gather on a big host
  cell, or fungus threads branch out and a mushroom pushes up. From e-Bug's
  KS2 Introduction to Microbes (UK Health Security Agency), the NHS pages
  on athlete's foot and ringworm, and OpenStax Biology 2e (22.5). Its
  facts are in the notebook under Your body.
* **Smoother soil and bracken (v1.245.1)** - timing every card's last
  frame (each card drawn 20 times), the slowest were the soil layers model (about 2 to 2.7 ms, `grains` filling
  up to 160 specks one at a time every frame) and the plant sorting
  table's bracken (3.5 ms, each leaflet of nine fronds drawn with its own
  save, translate and rotate). `grains` and the leaf litter are now
  painted once a card with `GG.dr.still` (slots `g0`, `g1`, ...) and
  copied (soil cards about 0.3 to 1.2 ms), and `frond` places each leaflet
  with its own position and angle (bracken about 2 ms). The pictures are
  the same but for a few edge pixels by a shade. What's new keeps only
  the names of 1.243.0 and 1.243.1; their words are in `HISTORY.md`.
* **Tenths, hundredths or thousandths? (v1.245)** - a decimal board
  (`src/game/decimals.js`, `GG.Decimals`, slot 172, all 8): twelve
  decimals in pictures (each card's `n`, with its gold digit `d`), three a
  day, and she says which place the gold digit is in. Then the number
  drops into a decimal place value chart (1, 0.1, 0.01, 0.001) and the
  digit's worth is shown: tenths of a bar, hundredths of a 10 by 10
  square, or thousandths, slivers of one of its little squares. From
  OpenStax Prealgebra (5.1 Decimals) and Prealgebra 2e (7.5 Systems of
  Measurement). Its facts are in the notebook under Shapes and numbers.
* **Key headings that fit (v1.244.1)** - the key's heading
  (`GG.dr.keyFx`'s title) and its clue are written at 15 px in at most
  160 px, so a longer one was squeezed narrow. Seven boards' headings were
  over (the telescopes', 210 px, the most), now short questions (`Which
  telescope`, `What is the rule`, `Where on the line`, `Which kind of
  number`, `Which place value`, `Which kind of craft`, `Which average`);
  no heading is over 160 px now and no clue (`secret`) over 168. What's
  new keeps only the names of 1.242.0 and 1.242.1; their words are in
  `HISTORY.md`.
* **Infrared, visible light or ultraviolet? (v1.244)** - a light wave board
  (`src/game/spectrum.js`, `GG.Spectrum`, slot 171, all 8): twelve things
  made by light, three a day, and she says whether each is infrared,
  visible light or ultraviolet. Then a gold marker slides along a band of
  light (infrared, the rainbow, ultraviolet) to its part, and a gold wave
  runs across the board, long for infrared and short for ultraviolet.
  From NASA Science's Tour of the Electromagnetic Spectrum (Infrared
  Waves, Ultraviolet Waves and the booklet's visible light pages). Its
  facts are in the notebook under Light and sound.
* **Words that fit the picture (v1.243.1)** - the symmetry board's word
  for radial symmetry under the picture (`SAY.radial`,
  `src/game/symmetry.js`) is now `lines round a middle`, which fits inside
  the picture; every table's words there now fit (a pill under 200 px).
  The Yerkes telescope's tube on the observatory board is shorter, so its
  lens shows. What's new keeps only the names of 1.241.0 and 1.241.1;
  their words are in `HISTORY.md`.
* **Mean, median or mode? (v1.243)** - a tally board
  (`src/game/averages.js`, `GG.Averages`, slot 170, all 8): twelve small
  sets of numbers (each card's `d`; with `cats`, which of a few named
  things each one is), three a day, and she says whether the question asks
  for the mean, the median or the mode. Then gold bars level out to the
  mean, line up in order with the middle one lit, or stack up as dots
  with the tallest stack lit. From OpenStax Contemporary Mathematics, 8.3
  Mean, Median, and Mode. Its facts are in the notebook under Shapes and
  numbers.
* **Every look a quick one (v1.242.1)** - `GG.warmLate` gives the older
  tables' share (`which` 2, `src/core/util.js`) 1200 answers a moment
  rather than 400, still stopping at its few ms, so the ring round the
  house is answered by about the eighth table and `outer` by the cabbage
  colour test, which no longer answers those spots in its own look. Every
  answer, and so every place, is the same. What's new keeps only the
  names of 1.240.0 and 1.240.1; their words are in `HISTORY.md`.
* **Refracting, reflecting or radio telescope? (v1.242)** - an observatory
  board (`src/game/telescopes.js`, `GG.Telescopes`, slot 169, all 8):
  twelve real telescopes, three a day, and she says whether each gathers
  its light with lenses, with curved mirrors or gathers radio waves with a
  dish. Then gold lines bend through a lens to a point, bounce off a
  curved mirror back to a point, or come down as radio waves and bounce off
  a dish up to its receiver. From NASA Space Place, NASA Science
  (Telescopes 101, Webb's mirrors), NASA Goddard's history of the
  telescope and NRAO. Its facts are in the notebook under Space.
* **Quicker looks near the house (v1.241.1)** - `GG.warmLate`'s list for
  the older tables (`LATE[2]`, `src/core/util.js`) now works out the
  answers for the ring from 1100 px out (`outer`), not just its layout,
  so the tables from the density tower to the soak test no longer answer
  those spots in their own looks (200 to 1,000 each, up to about 5 ms).
  Every answer, and so every place, is the same. The space mission board
  draws Saturn's rings again with the planet when the spacecraft passes
  behind it. What's new keeps only the names of 1.239.0 and 1.239.1; their
  words are in `HISTORY.md`.
* **Add, take away or double? (v1.241)** - a number pattern board
  (`src/game/patterns.js`, `GG.Patterns`, slot 168, all 8): twelve number
  patterns from everyday things, three a day (each card's `s`, its four
  numbers and the next one), and she says whether each adds the same
  number, takes away the same number or doubles. Then the four numbers
  rise as gold bars and a fifth, outlined, shows what comes next. From
  OpenStax Intermediate Algebra 2e (arithmetic and geometric sequences)
  and OpenStax Biology 2e (the cell cycle). Its facts are in the notebook
  under Shapes and numbers.
* **Quicker looks for far tables (v1.240.1)** - after each quick look
  for a place, `GG.warmLate` (`src/core/util.js`, `LATE[1]`) now also
  works out the two farther rings of pass 5 (`farW5b`, `farW5c`, only
  there, never on the title: `LATE_ONLY`) and the ring of pass 7 after the
  first two (`farW7d`). About thirty tables from the sky layers board on,
  and the jobs and charts boards, worked those spots out in their own
  looks (up to about 14 ms). Every answer, and so every place, is the same.
  What's new keeps only the names of 1.238.0 and 1.238.1; their words are
  in `HISTORY.md`.
* **Orbiter, lander or rover? (v1.240)** - a space mission board
  (`src/game/spacecraft.js`, `GG.Spacecraft`, slot 167, all 8): twelve
  real spacecraft, three a day (each card's `body`, the planet or moon in
  its picture), and she says whether each was an orbiter, a lander or a
  rover. Then a little gold spacecraft circles a planet, comes down and
  stays put, or comes down and drives off leaving tracks. From NASA's
  Basics of Space Flight, Chapter 9 (Spacecraft Classification). Its facts
  are in the notebook under Space.
* **Bigger single blocks (v1.239.1)** - the place value board's sign for
  ones (`sign`, a single block) is drawn 14 px wide, not 9, and its key
  icon 11 px, not 7, so it reads beside the hundreds square and the tens
  rod. What's new keeps only the names of 1.237.0 and 1.237.1; their words
  are in `HISTORY.md`.
* **Hundreds, tens or ones? (v1.239)** - a place value board
  (`src/game/placevalue.js`, `GG.PlaceValue`, slot 166, all 8): twelve
  numbers from everyday things, three a day, each with one digit in gold
  (each card's `n`, written as a string, and `d`, the gold digit), and she
  says which place it is in. Then the digits drop into a three-column chart
  and the gold digit's base ten blocks are laid out (`block`: a hundreds
  square, a tens rod or a single block). The picture on the left is painted
  with the whole card (`scene`'s last argument), so its number box shows
  the gold digit. From OpenStax Prealgebra, 1.1 Introduction to Whole
  Numbers. Its facts are in the notebook under Shapes and numbers.
* **Smoother mountains and galaxies (v1.238.1)** - the mountain model
  (`src/game/mountains.js`) kept the card whose first frame had been drawn
  in a variable of its own, so a card opened again the same day painted its
  inside (about 16 ms) on its very first frame; it is now `v._warm`, kept on
  the card's view, which a new opening starts afresh. The star chart
  (`src/game/galaxies.js`) paints the key's three galaxies (`iconImg`, about
  3 ms, the spiral about 460 stars) on the card's second frame before she
  answers, not on the first frame of the run. What's new keeps only the
  names of 1.236.0 and 1.236.1; their words are in `HISTORY.md`.
* **Positive, negative or zero? (v1.238)** - a number line board
  (`src/game/integers.js`, `GG.Integers`, slot 165, all 8): twelve numbers
  from everyday places, three a day (each card's `n` and how it is written,
  `show`), and she says whether each is positive, negative or zero. Then a
  gold marker slides along an upright number line, up for a positive
  number, down for a negative one, or stays on zero (`off`: grows with the
  number, not to scale). From OpenStax Prealgebra, 3.1 Introduction to
  Integers, with Everest's height from NOAA. Its facts are in the notebook
  under Shapes and numbers.
* **A smoother mountain model (v1.237.1)** - the mountain model
  (`src/game/mountains.js`) paints the inside of its mountain once per
  card, at twice the size (`insideImg`), the moment it opens up: about 9
  to 16 ms on the test machine (the block mountains, with 40 bands under
  two clips, the slowest), so the picture skipped a frame just as it
  opened. `scene` now paints it ahead on the card's second frame before
  she answers (`warm` holds the card whose first frame has been drawn),
  while nothing on the card moves: the slowest frame of the run is now
  about 4 ms, and every picture is the same. What's new keeps only the
  names of 1.235.0 and 1.235.1; their words are in `HISTORY.md`.
* **Prime, square or neither? (v1.237)** - a numbers board
  (`src/game/primes.js`, `GG.Primes`, slot 164, all 8): twelve numbers of
  everyday things, three a day, and she says whether each is prime, square
  or neither. Then that many gold tiles are laid out in rows (each card's
  `r` and `c`): one long row for a prime, a square for a square number, a
  rectangle for the rest. From OpenStax Prealgebra, 2.4 Find Multiples and
  Factors, and Lumen Learning's page on modelling squares. Its facts are in
  the notebook under Shapes and numbers.
* **Room for more tables (v1.236.1)** - `GG.tableSpot` (util.js) has an
  all 8: by the hundred and sixty-sixth table every spot of all 7 was
  taken but a few at the edges of the world, so a table with all 8 keeps
  only three quarters of the usual room from the tables before it
  (`near8`) and looks again at the six rings from 1100 px out (the same
  `farW7a` to `farW7f` answers), nearest first, straight after the ring
  round the house and before passes 2 to 7. About 26 more tables fit, the
  first at 1,100 to 1,500 px; each look about 1 ms. The tables before it
  pass 7 and never look here, so every place is the same. The chances
  board (v1.236) uses it and moves from 3000,-280 to -1140,-60. What's new
  keeps only the names of 1.234.0 and 1.234.1; their words are in
  `HISTORY.md`.
* **Certain, possible or impossible? (v1.236)** - a chances board
  (`src/game/chances.js`, `GG.Chances`, slot 163): twelve things that
  might or might not happen, three a day, and she says whether each is
  certain, possible or impossible. Then a gold marker slides along a
  probability line from 0 to 1 to that card's probability (each card's
  `p`), with how likely it is written under it (`pt`). From OpenStax
  Contemporary Mathematics, 7.5 Basic Concepts of Probability. Its facts
  are in the notebook under Shapes and numbers.
* **A smoother title, part two (v1.235.1)** - `warmRun` (util.js) looks
  at the clock every 40 shares of its moment (8 whole answers or 40 quick
  looks) for every list, as it already did for pass 5 and pass 7; the
  nearer far lists (to `farW4`) looked only every 160, so a run of slow
  whole answers out there could carry a moment on to about 7 ms. Every
  answer is the same. What's new keeps only the names of 1.233.0 and
  1.233.1; their words are in `HISTORY.md`.
* **Bar chart, line graph or pie chart? (v1.235)** - a charts board
  (`src/game/charts.js`, `GG.Charts`, slot 162): twelve things to show
  with numbers, three a day, and she says which chart suits each. Then
  the board draws it: four bars growing side by side, a gold line running
  left to right, or a circle filling with slices that make 100%. From
  OpenStax Contemporary Mathematics, 8.2 Visualizing Data, and the NCES
  Kids' Zone guide to when to use each graph. Its facts are in the
  notebook under Shapes and numbers.
* **A smoother title (v1.234.1)** - `gridRing` (util.js), which lays out
  each ring of spots round the house that the far tables look in, was
  the slowest part of the title's warming moments (up to 11 ms for the
  4400 to 5400 px ring). Each column of the grid now runs only between
  the ring's inner and outer edge, puts -dy before +dy (so each handful
  the same distance squared out starts nearly in order), and `Math.hypot`,
  which looks only at the size of each offset, is worked out once for the
  four spots (+-dx, +-dy) that share it: the widest rings in about half
  the time, every spot in the very same order. What's new keeps only the names of 1.232.0 and
  1.232.1; their words are in `HISTORY.md`.
* **Perimeter, area or volume? (v1.234)** - a measuring jobs board
  (`src/game/areas.js`, `GG.Areas`, slot 161): twelve everyday jobs,
  three a day, and she says what each needs to know: the perimeter, the
  area or the volume. Then the board shows it on a 5 by 3 rectangle: a
  gold line traces round it (16 units), squares cover it (15 square
  units), or cubes fill a 2 by 2 by 2 box (8 cubic units). From OpenStax
  Prealgebra, 9.4 and 9.6, and Lumen Learning's page on linear, square
  and cubic measure. Its facts are in the notebook under Shapes and
  numbers.
* **A smaller game, part forty-six (v1.233.1)** - `GG.dr.signs` (util.js)
  paints the dark board on the right of seven of the newest boards
  (mammal babies, solids, line pairs, fractions, measures, moves,
  polygons), with its pale strip and three little signs, as each did with
  the same lines. What's new keeps only the names of 1.231.0 and 1.231.1,
  and drops the names of the 382 versions before 1.200 (only a save from
  before then would list them in the card on opening a newer version);
  every version's words are in `HISTORY.md`.
* **Pentagon, hexagon or octagon? (v1.233)** - a polygon board
  (`src/game/polygons.js`, `GG.Polygons`, slot 160): twelve everyday
  shapes, three a day, and she says which polygon each is. Then the board
  draws it (`ngon`) and counts its sides, lighting each in gold with its
  number. From OpenStax Contemporary Mathematics, 10.4 Polygons, and the
  US sign shapes (the octagon only for stop signs, the pentagon for school
  signs). Its facts are in the notebook under Shapes and numbers.
* **A smaller game, part forty-five (v1.232.1)** - `GG.dr.scene` (util.js)
  makes the whole card picture of nine of the newest boards (symmetry,
  bird feet, mammal babies, angles, solids, line pairs, fractions,
  measures, moves), which each wrote out the same seven lines: frame,
  backdrop, the thing on the left painted once, the board, the late label.
  What's new keeps only the names of 1.229 and 1.230; their words are in
  `HISTORY.md`.
* **Slide, turn or flip? (v1.232)** - a moves board
  (`src/game/transforms.js`, `GG.Transforms`, slot 159): twelve everyday
  moves, three a day, and she says which: a translation, a rotation or a
  reflection. Then the board makes that move with a letter F (`letterF`),
  which looks different every way round: it slides along a dashed line,
  turns a quarter turn about a gold point, or flips over a dashed mirror
  line. From OpenStax Contemporary Mathematics, 10.5 Tessellations. Its
  facts are in the notebook under Shapes and numbers.
* **A smoother start (v1.231.1)** - the cabbage colour test is the first
  table to look for its place with `GG.tableSpot` (it and the twelve after
  it, to the magnet table, use the plain lists `ring` and `outer`, before
  the far spots are worked out). Its look answered about 2,400 spots of
  `ring` and laid out `GG.outerRing()`, 22 to 25 ms with a real clock.
  `GG.warmLate(W, ms, 2)` (util.js, `LATE[2]`) now answers `ring` and lays
  out that ring in a moment of its own, a few ms after each quick look of
  the 18 tables before it (`findThenLate(W, 2)`, main.js, on the title and
  in the garden); its look is about 5 ms. What's new keeps only the names
  of 1.227 and 1.228; their words are in `HISTORY.md`.
* **Survey tools (v1.34)** - `tests/perfsurvey.js` (JS time per frame in each
  place, CPU slowed), `tests/overdraw.js` (screens painted per frame),
  `tests/startup.js` (load and Play-to-garden time) and `tests/fuzz.js` (a
  random play session that reports any page error). Not part of the suite.

The Compendium now has eight books: Bug, Fish, Friends, Garden, Star, Pond,
Rock and Tree. The roster is 189 bugs, 36 fish, 62 friends, 63 things to pick,
15 rocks, 15 trees and 107 decorations; the single-file build is about 4 MB.

## How the game works

* Walk around one open world, 8000 x 4160, with twenty-five places: Sunny
  Meadow, Flower Garden (home), Whispering Woods, the Golden Glade, Apple
  Orchard, the Cherry Grove, the Bamboo Grove, Bird Town, the Farmyard, Pebble
  Hills, Cloudtop Ridge, the Sagebrush Desert, the Scablands, the Oak Savanna,
  the Spruce Taiga, the Lichen Tundra, the Mossy Rainforest, the Lily Pond, the
  Cattail Marsh, Pebble Stream, the Winding River and its riverbank, Gull
  Inlet, Shell Beach, the rocky shore and The Tidepools - plus a lava tube up
  on the ridge that you walk into with a lantern.
* The geography is honest. The sea is in the south-east, so the wet air comes
  off it, crosses the rainforest, climbs the ridge and drops its rain on the
  way up - which is why the desert sits behind the mountains, and why it is a
  cold shrub-steppe rather than a Sahara. North of the woods the trees get
  smaller until the taiga gives out altogether and the tundra begins.
* 189 real insects and mini-beasts, each with its own habitat, time of day
  and behaviour. Bugs get nervous when you charge at them - a `!` appears,
  and then they bolt. Creep closer instead (tiptoe = hold shift on a keyboard,
  or push the joystick gently).
* A day/night cycle runs about 12 real minutes. Fireflies, moths, crickets,
  stag beetles and the rhinoceros beetle only come out after dark. Rain
  showers bring out snails and pill bugs and send butterflies into hiding.
* **Fishing** anywhere there is water. Stand on the bank facing it and a blue
  FISH button appears. Fish swim about as shadows with a little wake, so you
  can pick one before you cast. Wait for the nibbles, and tap CATCH the moment
  the bobber goes under and a `!` appears. 29 real fish and shellfish, each with
  a page in the Fish Book, plus the occasional old boot. Fish can be kept in a
  Fish Tank or a Hybrid Tank.
* **Five different waters, each with its own fish.** The Lily Pond has bluegill,
  crappie and koi; Pebble Stream has creek chub, brook trout and sculpin;
  the Winding River has smallmouth bass, crayfish and pike; Gull Inlet has
  striped bass, flounder and blue crab; and the open sea off Shell Beach has
  mackerel, cod, halibut, red snapper and, very rarely, an ocean sunfish.
  The chinook salmon and the American eel turn up in all of them, because in
  real life they travel between fresh water and the sea.
* **The Tidepools.** Past Shell Beach, on the rocky shelf, are seven rock pools
  shallow enough to wade into. Netting there finds hermit crabs, shore crabs,
  sea stars, anemones, urchins, limpets, periwinkles and sea slugs. The book
  entries say plainly that in a real rock pool you look and put everything back
  exactly where you found it.
* The little stream is shallow enough to paddle straight across. The river and
  the sea are not, so you have to find a way round.
* **Pluckable fruit.** Ten real fruits grow in the garden - Gala, Red
  Delicious and Cosmic Crisp apples, Bing cherries and Bartlett pears on the
  orchard trees, and saskatoon serviceberry, chokecherry, wild rose hips, wax
  currant and snowberry on the hillside shrubs. Walk up to a plant and the main
  button turns into **PICK**. Every new kind unlocks one decoration for your
  tanks, and those ten are the only things in the game sparkles cannot buy.
  Each fruit says plainly whether you can eat it: green for yes, amber for
  careful (spit the cherry stone out, let the pear soften, never crunch a
  chokecherry stone) and red for the snowberry, which is genuinely poisonous
  and is in the game precisely so that "pretty white berries are safe" gets
  broken. A picked plant grows its fruit back after a minute and a half.
* **A footbridge** crosses the river mouth by Shell Beach, where the Winding
  River opens into Gull Inlet. You can walk right over it instead of going all
  the way round, and you can fish off the side of it.
* **Bees can sting.** Swing at a honeybee or bumblebee and miss, or swing at
  the beehive by the house, and she turns angry (a red cross appears over her)
  and chases you. If she catches you, Guin sees stars for a couple of seconds,
  walks slowly and cannot swing, and every bug nearby scatters. Nothing already
  caught is ever lost. You can still catch an angry bee if you are quick.
* Catching a bug earns sparkles and, if it is new, a page in the **Bug Book** (one of the four books in the **Critter Compendium**)
  with real, fact-checked information about that insect.
* **Music and the sound of the place.** None of it is a file: a little
  generative music box plays a pentatonic tune whose mood follows the hour,
  and layered ambience fades in and out as you walk - birds in the morning,
  crickets after dark, frogs by the pond at night, the river burbling, surf and
  gulls at the beach, rain when it rains, and a hearth indoors. Water is only
  audible within about a screen's width of it, and indoors you hear only the
  fire (see "The swell bug" below).
* **Settings** (title screen, or the Garden Menu) has separate sliders for
  music, garden sounds and effects, a master mute, a "What's new" button and -
  behind a two-step confirmation and a three-second hold - starting over.
* **Let a friend play.** A guest visit runs in its own save slot
  (`guins-garden-guest-v1`). Guin's save is never read or written during a
  visit, the visit survives a reload, and finishing it clears the guest garden
  and restores hers exactly as she left it.
* **Garden Friends.** 62 animals - hummingbirds, frogs, bats, dogs, cats,
  parrots and many more since v1.14 - that you befriend rather than catch. See
  "Garden Friends" below.
* 107 decorations (picked-fruit ones included) - the bought ones each tagged for the tanks it suits: ferns,
  toadstools, pine cones, a tiny pond and a fairy house for terrariums; sea
  grass, coral, an anemone, a bubbler, a sand castle and a treasure chest for
  fish tanks; a nectar feeder, bird bath, bat house, kennel, cat basket,
  scratching post, parrot perch and jungle vine for garden habitats; a rock
  pool, bunting, a name plate and a glow crystal for anywhere - plus ten more
  that cannot be bought at all, only picked: a plate of apples, an apple crate,
  apple blossom, a cherry bough, a basket of pears, a bowl of berries, a
  chokecherry spray, a rose hip ring, a currant sprig and a snowberry sprig. A
  hybrid tank takes everything except the outdoor pieces. 27 scenes across the
  four kinds.
* Four kinds of tank, kept separate: a **Terrarium** (dry land, land bugs
  only), a **Fish Tank** (all water: fish, plus the rock-pool creatures, which
  potter about on the sand at the bottom), a **Hybrid Tank** (a grassy bank
  above a pool, holding everything - flying bugs above, fish below, a water
  strider skating on the surface and a hermit crab under it) and a **Garden
  Habitat** (a corner of the garden out under the open sky, with a hedge and
  clouds instead of glass, where up to five animal friends come to visit).
* **Rock-pool creatures need water.** Crabs, sea stars, anemones, urchins,
  limpets, periwinkles and sea slugs are flagged `aquatic: true`, and
  `GG.bugFitsTank(def, tankType)` is the rule: a terrarium turns them away with
  a message, a fish tank offers only them in its Bugs tab, and a hybrid takes
  both. The Bug Book shows a "needs water" tag on their pages, and a save with
  one already in a terrarium has it returned to the book on load. Each kind has its own scenes in the shop, and "New
  tank" shows a picture of each to choose from.
* Creatures put into a tank **live in it** - butterflies and dragonflies fly
  about, grasshoppers hop, snails creep along the ground. Each one stays near
  the spot you put it down, and picking one up grabs it wherever it has got to.
* Go **home** (the cottage) to read the Critter Compendium, buy decorations with
  sparkles, and build **terrariums** - drag bugs and decorations around a
  little glass tank, pick a scene, name it and keep it.
* Sleeping in the bed skips to the next morning.
* Everything saves automatically in the browser.

## Garden Friends

Some animals are not for catching. `src/data/animals.js` holds 22 of them in
six families, and each family is befriended **the way you really would**:

| family | method (`way`) | what she does |
| --- | --- | --- |
| hummingbird | `feeder` | hangs a feeder of plain sugar water and steps back |
| frog | `still` | crouches, keeps still, lets it come out - looks, never touches |
| bat | `bathouse` | puts up a bat house and watches from a long way off |
| dog | `ask` | asks the owner first, then a soft fist, then the shoulder |
| cat | `blink` | gets low, loose fist, slow-blink, lets the cat decide |
| parrot | `millet` / `watch` | millet for the tame ones, quiet watching for the wild |

The research drove the design. Hand-feeding is genuinely wrong for bats (a bite
can be too small to notice), for frogs (permeable skin - no lotion, no
sunscreen) and for wild parrots (protected, and that beak means it), and dogs
and cats need their person asked first. So there is one uniform *interaction*
with seven truthful per-family *methods*, and every animal carries a `manners`
line - the real-world advice - shown on the friend card **every single time**
she makes that friend, and again on its Friends Book page.

The ritual, in `src/game/friends.js`: walk close, a green **FRIEND** button
appears with that family's method on it, tap it, then **keep still** while a
ring fills. Moving slips the ring back by `NUDGE` (0.55/second) but **never
empties it** and the animal never runs off for good - worst case she waits a
little longer. Walking more than 120px away cancels with a kind toast. There is
no failure state anywhere in this feature.

Other pieces:

* **The companion.** "Ask them along" on a friend card or Book page sets
  `GG.Save.data.companion`; that friend then trails behind her all day, aiming
  for a point *behind and beside* her rather than at her feet, so it never
  stands on top of her.
* **The Friends Book** is a third tab in the book, with a companion strip at
  the top.
* **Sizes.** `def.size` is the **world** size and is set to real-life
  proportions against Guin (~56px tall): a hummingbird is 13px across, a
  labrador 44. For book pages, cards and trays that would be unreadable, so
  `GG.animalFit(def, px)` normalises any animal to a chosen pixel span using
  the per-shape `SPAN` table in `animalart.js`. Use `animalFit` anywhere the
  animal should fill a frame; use `def.size` only in the world.
* **Six shapes, 22 animals.** `src/render/animalart.js` draws hummingbird,
  frog, bat, dog, cat and parrot; everything else comes out of each animal's
  `art` block (colours, `patch: 'saddle'|'ruff'`, `fluffy`, `longtail`,
  `redtail`, `bars`, `wingTip`, `crest`). Animals face **right** in profile,
  about 40px long at scale 1, drawn with `(x, y)` at the **feet**.

**A canvas gotcha that bit once:** `ell()` in `animalart.js` *fills*. Do not
call it and then `c.clip()` - that clips to the ellipse but has already painted
it in whatever `fillStyle` was left over. Build the path with
`c.beginPath(); c.ellipse(...)` and clip that.

## Fruit

`src/data/fruit.js`, `src/render/fruitart.js`, `src/game/orchard.js`.

Every orchard tree and every hillside shrub carries one real fruit. Stand next
to one and the main action button becomes **PICK** - the same trick the cottage
door uses, so no extra button was needed on a phone. Picking shows a card, adds
it to the basket, and the plant regrows after 95 seconds. Nothing is used up.

Each fruit has an `eat` rating - `yes`, `careful` or `never` - and a `care` line
of real advice, and both are shown on the card **every single time** and again
on the fruit's page in the new **Fruit** tab of the book. That is the point of
the feature, not a footnote to it:

* the **snowberry** is included *because* it is not food. NC State Extension
  lists the fruit as the poisonous part, it is unmistakable, and it breaks the
  dangerous idea that pretty white berries are safe;
* the **chokecherry** needs both halves of the truth or it teaches something
  harmful either way - the ripe flesh really is food, and the stones, leaves and
  stems really do contain cyanide;
* **thimbleberry** was cut after the research: the USDA Forest Service is
  explicit that it avoids dry ground and belongs by a stream.

The first time she picks each kind, one decoration unlocks. Those ten sit on
their own shelf in the Decoration Box - *"Picked, not bought"* - as grey
silhouettes called **???** until she finds them.

## The footbridge

`GG.World.bridge` is five numbers and everything else is derived from them. It
crosses at (2857, 2383), square across the current where the river opens into
Gull Inlet, with both ends landing on the sand at Shell Beach.

`World.onBridge(x, y)` projects a point onto the deck, and `blocked()` now reads
`isDeepWater(x, y) && !onBridge(x, y)` - so the deck beats the water underneath
and nothing else about collision changes. Step off the side and it is deep water
again. `drawBridge()` runs after the water and before anything that walks, so
Guin and her friends cross on top of it. Fishing from it came free: the water
mask underneath is still water, so `Fishing.castTarget` finds it.

## Files

```
index.html            the game page (loads the modules below)
css/style.css         all styling
fonts/                Fredoka and Nunito (SIL Open Font License), built in
src/core/             util, save file (two slots), touch + keyboard input,
                      audio buses, music.js (the music box), ambience.js
src/data/changelog.js the version number and what changed, for "What's new"
src/data/             bugs (189), fish (36), animals (62 friends and the ways
                      to befriend them), foodchain, fruit + pickables (63),
                      looks (the character), homedecor, sky + stars, and the
                      words for beds, lifecycle, beehotel, dipping, tracks,
                      rocks, leaves
src/render/           everything drawn in code: bugart, fishart, animalart,
                      fruitart, flowerart, plantart, propart, decorart,
                      pickdecor, dogparkart, homeart, yardart, playerart, fx,
                      polish, pondart, trackart, rockart, leafart
src/game/             time, world (map, terrain, water, the Mesa, the dog
                      park), player, critters, house, cave, friends, fetch,
                      yard, orchard, fishing, favours, and the v1.25+ places:
                      beds, lifecycle, mothsheet, underlogs, beehotel,
                      dipping, tracks, rocks, leaves
src/ui/               ui, book (the Compendium), terrarium, shop, charselect,
                      homedecor, sky (the telescope), fx-ui (confetti)
src/main.js           game loop, camera, scenes, buttons, minimap, updates
sw.js, manifest.json  offline support + install-to-home-screen
icons/                app icons
dist/                 single-file builds (see below)
tests/                Playwright suites; run against http://localhost:8899
```

There are **no image or sound files**. Every bug, tree, flower and sound
effect is generated in code, which is why the whole game, with its two fonts built in, is about 2.9 MB as
a single self-contained file.

## The swell bug (worth knowing before touching `ambience.js`)

Each ambience layer has a slow LFO so surf rolls and wind gusts. It used to be
connected straight onto the layer's level gain:

```js
depth.connect(gain.gain);   // wrong
```

A Web Audio `AudioParam`'s value is its own value **plus** everything connected
to it - connections add, they do not multiply. So every layer played at the full
depth of its swell no matter what its level was: the sea was audible across the
whole map and inside the house, about twenty times louder than intended, and
setting its level to zero changed nothing.

The signal path is now `noise -> filter -> swell -> level -> bus`, with the LFO
on its own stage centred so it stays within `0..1` and can only scale the level
down. `tests/settings.js` asserts that, and reads the real `gain.gain.value`
rather than the intended level - the old tests passed throughout, because
`bed.level` was always right and the wiring underneath was not.

## Rebuilding the single-file versions

```
node tests/build.js
```

Tests (Playwright, with a local server on port 8899):

* `tests/touch.js` - real taps on a phone-sized screen. **Always run this.**
* `tests/bees.js`  - the angry-bee and sting rules.
* `tests/play.js`  - walks every screen and saves screenshots.
* `tests/probe.js` - catching, frame rate, and spawn coverage.
* `tests/fishing.js` - the whole fishing loop, the Fish Book and the aquarium.
* `tests/tanks.js` - the three tank kinds, what each will accept, and the
  migration of tanks saved before the split.
* `tests/update.js` - the "Update ready" bar: where it sits, that it is big and
  obvious, that it saves before reloading.
* `tests/three.js` - terrarium movement, indoor scale, and the back of Guin's head.
* `tests/look.js`  - saves a sheet of Guin from all four directions.
* `tests/waters.js` - the stream, river, inlet, beach and tidepools: that every
  water is where it should be, that the cottage is not in the river, that the
  tidepools sit above the tide line and can be waded, that each water holds the
  right fish, that tidepool creatures stay in their pool, and that Guin can walk
  from her own front door to every part of the garden.
* `tests/newlook.js` / `tests/worldshots.js` - picture sheets of the new
  creatures, and screenshots of each new place.
* `tests/settings.js` - the Settings panel and its sliders, the guarded reset
  (a quick tap must do nothing; only a three-second hold wipes anything), the
  "What's new" card, the music and ambience actually running and responding to
  place and time, the decorations for each tank kind, and the whole guest
  visit - including that Guin's save is byte-for-byte unchanged throughout.
* `tests/orchard.js` - the fruit roster and its safety lines, picking and
  regrowing, the unlocks, the Fruit Book, the shop's picked-not-bought shelf,
  and the footbridge: both ends on dry land, nothing blocking the way, most of
  it really over water, stepping off the side is deep water again, Guin walks
  right across it and can cast a line off it.
* `tests/friends.js` - the Garden Friends, the companion, the silly hats, the
  water habits, the butterfly chase and the food chain.
* `tests/distcheck.js` - also asserts the service-worker cache name matches
  `GG.VERSION`.

**Anything a test times must close the popups first.** The game loop pauses
whenever `GG.UI.anyOpen()` is true, and that includes the catch card and the
friend card, so a card left open by an earlier step makes a timing test fail
with "nothing moved at all".

(from a copy of the project that still has the `tests/` folder; the build
script inlines the CSS and all the JavaScript into `dist/index.html` and
`dist/artifact.html`.)

## Updating the published game

1. Edit the files in `src/` (or `css/style.css`).
2. Re-run the build so `dist/` matches.
3. Bump `GG.VERSION` in `src/data/changelog.js` and add an entry at the top of
   `GG.CHANGELOG`. The build derives the service-worker cache name from it
   (`guins-garden-v<version>`) and rewrites `sw.js` to match, so the cache name
   always changes and phones really do see the update. **Do not hand-edit the
   cache name** - that is how it silently stopped changing between v1.7 and
   v1.8, which meant no "Update ready" bar appeared at all.
4. Upload the changed files in `dist/` to the GitHub repo. The next time the
   game is opened it shows a gold **"Update ready!"** bar on the title screen,
   under the Play button, with a green **Update** button; if an update arrives
   mid-play it also appears as a green button at the top of the Garden Menu.
   Tapping it saves the garden, then swaps to the new version.

## Adding a new bug

Add one entry to `src/data/bugs.js`:

```js
{
  id: 'my_bug', name: 'My Bug',
  habitats: ['meadow'], times: ['day'], rarity: 2, value: 30,
  behavior: 'flutter',        // flutter hover dart drift glow hop skim cling crawl slow
  speed: 34, shy: 50, size: 1,
  measure: '1 inch long',
  art: { shape: 'butterfly', body: '#333', wing: '#8fd0ff', accent: '#fff', pattern: 'edge' },
  facts: ['Something true and interesting.']
}
```

`shape` can be any of the shapes in `src/render/bugart.js` (butterfly,
swallowtail, lunamoth, moth, atlas, ladybug, beetle, stagbeetle,
rhinobeetle, firefly, bee, dragonfly, damselfly, strider, grasshopper,
cricket, katydid, mantis, stickbug, cicada, ant, caterpillar, spider,
pillbug, snail, crab, hermitcrab, seastar, anemone, urchin, limpet,
periwinkle, nudibranch, horseshoe, sandhopper, tigerbeetle, stonefly,
dobsonfly, whirligig, boatman, and more). The Bug Book, terrariums and
spawning all pick it up automatically.

Habitats are `meadow`, `garden`, `forest`, `pond`, `hill`, `orchard`,
`riverbank`, `river`, `beach`, `shore`, `tidepool` and `anywhere`. The
`tide` behaviour is for rock-pool creatures: they potter about the bottom of
a pool and never leave it.

## A note on the facts

Every fact in the Bug Book was checked against university extension
services, museums and current research, and several popular "fun facts"
were corrected or dropped along the way (spider silk vs. steel, the
dragonfly's 95% hunting rate, mantis 3D vision, dung beetles and the
Milky Way, walking sticks regrowing legs, "starfish are fish", "all sea
urchins are dangerous", sand fleas biting people, male dobsonflies pinching,
water boatmen biting, and the ocean sunfish being the heaviest bony fish
- that record belongs to a different species). They should be safe to
repeat at school.
