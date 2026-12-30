/* Ambient life in the open world (v1.20): petals drifting through the
   cherry grove and the garden, dandelion fluff over the meadow, pollen in
   the sunbeams of the glade, leaves coming down in the woods, snow glinting
   on the tundra, rain splashing, and at night fireflies, lit windows and a
   soft glow round Guin.

   All of it is decoration only - nothing here can be caught, nothing moves
   a real creature, and none of it is big or busy enough to hide a bug.
   Particles live in a fixed pool (no allocation while playing), there are
   never more than MAX of them, and they only move while the world is
   drawn, so they stop when a panel is open like everything else. */
(function (GG) {
  'use strict';
  /* v1.156.1: drawing helpers shared from util.js (GG.dr) */
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, nib = GG.dr.nib;

  var TAU = Math.PI * 2;
  var MAX = 44;
  var pool = [], live = 0;
  for (var i = 0; i < MAX; i++) {
    pool.push({ on: false, kind: 0, x: 0, y: 0, vx: 0, vy: 0, a: 0, va: 0, life: 0, max: 1, s: 1, col: 0, ph: 0 });
  }
  var PETAL = 1, FLUFF = 2, MOTE = 3, LEAF = 4, FIREFLY = 5, SPLASH = 6;

  /* what drifts where: [kind, spawns per second, most at once] */
  var BY_PLACE = {
    cherry: [PETAL, 4.5, 26], garden: [PETAL, 1.4, 10], orchard: [LEAF, 0.9, 7],
    meadow: [FLUFF, 1.3, 10], birdtown: [FLUFF, 1.0, 8], savanna: [FLUFF, 0.7, 6],
    farmyard: [FLUFF, 0.6, 5], dogpark: [FLUFF, 0.7, 6], hill: [FLUFF, 0.6, 5],
    glade: [MOTE, 4, 24], forest: [LEAF, 1.3, 9], rainforest: [MOTE, 1.6, 12],
    taiga: [LEAF, 0.5, 4], bamboo: [LEAF, 0.9, 7], pond: [FLUFF, 0.5, 4]
  };
  /* where fireflies dance on a summer night */
  var FIREFLY_OK = { meadow: 1, garden: 1, pond: 1, forest: 1, glade: 1, orchard: 1, swamp: 1,
    riverbank: 1, cherry: 1, birdtown: 1, farmyard: 1, bamboo: 1, dogpark: 1, rainforest: 1 };
  /* v1.317.1: in the woods at night, now and then, the fireflies flash all
     together, in unison, like one kind of firefly in the Great Smoky
     Mountains (National Park Service, "Synchronous fireflies"; the living
     light board has its card). After 20 s in the woods at night, for 30 s
     in every 80: twice as many fireflies, and every one of them flashes
     at the same moment, three quick flashes and then dark, every 6 s
     (slow, small flashes: about one a second at most) */
  var UNISON_OK = { forest: 1, glade: 1 };
  var UNISON_EVERY = 80, UNISON_FROM = 20, UNISON_TO = 50, UNISON_CYCLE = 6;
  /* v1.320.1: in winter, by day, a grey whale now and then passes far out
     at sea, where she can see the open sea: the first after WHALE_FIRST
     seconds of looking at it, then one every WHALE_EVERY seconds. Each
     stays WHALE_LIFE seconds: up with a spout, under, up with a spout
     again, then down with its tail. NOAA Fisheries: grey whale calves are
     born from early January to mid-February, in the lagoons and bays of
     Mexico, and the garden's winter is December to February. */
  var WHALE_FIRST = 12, WHALE_EVERY = 75, WHALE_LIFE = 16, WHALE_SPEED = 9, WHALE_OUT = 90;
  /* v1.337.1: by day, in spring, summer and autumn (the winter sea is the
     grey whales'), where she can see the open sea, a harbour seal now and
     then pokes its head up out of the water, looks about, blinks, and
     slips under again: the first after SEAL_FIRST seconds of looking at
     the sea, then one every SEAL_EVERY seconds, each up for SEAL_LIFE
     seconds. The first
     time, a note says what she is looking at (NOAA Fisheries: true seals
     have holes for ears, but no ear flaps). */
  var SEAL_FIRST = 8, SEAL_EVERY = 45, SEAL_LIFE = 7;
  /* v1.340.1: and, after the ocean explorers board, a tall ship with three
     masts now and then sails slowly across, further out than the seals
     (SHIP_OUT further from the shore, or nearer it where that would be out
     of sight), by day in spring, summer and autumn,
     never while a seal is up: the first after SHIP_FIRST seconds of
     looking at the sea, then one every SHIP_EVERY seconds, each in sight
     for SHIP_LIFE seconds. The first time, a note says that HMS
     Challenger, a ship like it, sailed round the world for 1,000 days in
     the 1870s to learn about the sea (NOAA Ocean Exploration). */
  var SHIP_FIRST = 20, SHIP_EVERY = 120, SHIP_LIFE = 26, SHIP_SPEED = 12, SHIP_OUT = 70;
  /* v1.419.1: and, after the sea turtles board, a leatherback sea turtle
     now and then swims slowly across, a little nearer the shore than the
     seals, just under the water; it comes up for a breath and dives
     again. By day in spring, summer and autumn, and only when no whale,
     seal or ship is in sight (and they wait for it in turn): the first
     after TURTLE_FIRST seconds of looking at the sea, then one every
     TURTLE_EVERY seconds, each in sight for TURTLE_LIFE seconds, up for
     its breath from TURTLE_UP0 to TURTLE_UP1 s. The first time, a note
     says what it is (Wikipedia on the leatherback sea turtle: the largest
     living turtle; its body can be up to 18 degrees warmer than the water
     round it, from heat its own body makes, and it is found as far north
     as Alaska and Norway). It is drawn by the sea turtles board's own
     turtle (GG.SeaTurtles.turtleArt). */
  var TURTLE_FIRST = 25, TURTLE_EVERY = 100, TURTLE_LIFE = 18, TURTLE_SPEED = 7, TURTLE_IN = 34, TURTLE_UP0 = 6, TURTLE_UP1 = 9;
  /* v1.445.1: and, after the seabirds board, an albatross now and then
     glides over the sea in view, further out than the seals, weaving from
     side to side on its long, stiff wings without ever flapping them, with
     its shadow on the water below. By day, at any time of year; it waits
     for a moment when no whale, seal, ship or leatherback is in sight, but
     they do not wait for it, as it is up in the air: the first after
     ALB_FIRST seconds of looking at the sea, then one every ALB_EVERY
     seconds, each in sight for ALB_LIFE seconds, weaving ALB_WEAVE px to
     each side. The first time, a note says what it is (Wikipedia on the
     albatross: it can cover almost 1,000 km a day without flapping its
     wings, and the great albatrosses have the widest wings of any bird).
     Seen from above, it is drawn here (drawAlbatross). */
  var ALB_FIRST = 30, ALB_EVERY = 150, ALB_LIFE = 16, ALB_SPEED = 34, ALB_OUT = 90, ALB_WEAVE = 14, ALB_W = 0.8;
  /* v1.346.1: and, after the breezes board, on the beach (within BREEZE_NEAR
     of the sea, in cells of the water mask) pale wisps of the breeze drift
     across: in from the sea by day (the sea breeze), and out to sea at
     night, fewer and slower (the land breeze, often much weaker), none in
     rain or snow, and none for less motion. After BREEZE_TELL seconds by
     the sea, a note says why, once by day and once at night (NOAA
     JetStream, The Sea Breeze). */
  var BREEZE_NEAR = 40, BREEZE_DAY = 60, BREEZE_NIGHT = 28, BREEZE_TELL = 6;
  /* v1.348.1: and, after the base units board, a sundial in the front
     garden (world.js). Its shadow points away from the Sun, from the hour on
     the garden's clock: on a flat dial the shadow's angle from the noon line
     is atan(sin(latitude) x tan(hour angle)), the hour angle being 15
     degrees for each hour from noon, at a middle latitude of 45 degrees.
     It points north at noon, west in the morning and east in the evening;
     it fades in after sunrise and out before sunset, and there is none at
     night or when rain or snow clouds hide the Sun. The first time she
     stands by it for SUNDIAL_TELL seconds while it has a shadow, a note says
     how it works. */
  var SUNDIAL_LAT = 45 * Math.PI / 180, SUNDIAL_NEAR = 110, SUNDIAL_TELL = 1.5;
  var SUN_UP = 5.5, SUN_DOWN = 18.5;
  /* v1.350.1: and, after the famous lakes board, a little raft of totora
     reeds, like those the Uros people make on Lake Titicaca, drifts slowly
     round the middle of the garden pond, once every RAFT_ROUND seconds,
     bobbing gently (still, at its mooring, for less motion). It is drawn
     on the water, under everything that stands up (drawSea). The first
     time she sees it by day, for RAFT_TELL seconds, a note says what it is
     (Smithsonian Magazine, 2015: the Uros' islands and rafts of reeds). */
  var RAFT_ROUND = 240, RAFT_TELL = 3, RAFT_R = 0.42;
  GG.ReedRaft = {
    ROUND: RAFT_ROUND,
    /* where it is t seconds into its round: x, y, which way it faces (1 to
       the right, -1 to the left) and how far it bobs, in px */
    at: function (t, calm) {
      var P = GG.World && GG.World.pond; if (!P) return null;
      var a = calm ? 0.6 : (t / RAFT_ROUND) * Math.PI * 2 + 0.6;
      return { x: P.cx + Math.cos(a) * P.rx * RAFT_R, y: P.cy + Math.sin(a) * P.ry * RAFT_R, dir: calm ? 1 : (Math.sin(a) > 0 ? -1 : 1), bob: calm ? 0 : Math.sin(t * 1.7) * 1.2 };
    }
  };
  /* v1.353.1: and, after the power board, a little wind turbine outside
     the fence: its three blades turn, faster and slower as the wind gusts,
     and faster in rain and snow, when the wind blows harder; still for less
     motion. The first time she stands by it, by day, a note says how it
     makes electricity */
  var TURBINE_NEAR = 110, TURBINE_TELL = 1.5;
  GG.WindTurbine = {
    /* how fast the blades turn t seconds in, in turns a second */
    spin: function (t, wet) {
      var s = 0.42 + 0.18 * Math.sin(t * 0.11) + 0.09 * Math.sin(t * 0.31 + 1);
      return wet ? s * 1.7 : s;
    }
  };
  /* v1.409.1: and, after the speed units board, a cup anemometer outside
     the fence, left of the gate: three cups on arms at the top of a pole,
     which the wind blows round, faster and slower as it gusts and faster
     in rain and snow, in the same wind as the wind turbine; still for less
     motion. The first time she stands by it, by day, a note says how it
     works and how fast the wind is blowing just then, in knots (Wikipedia,
     Anemometer: the wind turns the cups, and the rate of turning is
     roughly proportional to the wind's speed; Thomas Romney Robinson made
     a cup anemometer with four cups in 1845, and John Patterson, a
     Canadian meteorologist, one with three in 1926; and Gauges, from the
     Met Office: wind speed is measured in knots) */
  var ANEMO_NEAR = 100, ANEMO_TELL = 1.5;
  /* v1.411.1: and, after the famous trains board, a kingfisher at the
     Lily Pond, by day: it sits on a bare branch over the water at the west
     side, then darts fast and low across the pond to another branch at the
     north-east side, sits there a while, and darts back, once every
     KF_PERIOD seconds (it stays on its first branch for less motion, and
     is away at night). The first time she sees it, for KF_TELL seconds, a
     note says what it is (Wikipedia, Common kingfisher: blue upperparts,
     orange underparts and a long bill; its flight is fast, direct and
     usually low over water; its flight call is a short, sharp whistle,
     chee, two or three times; and 500 Series Shinkansen: its front was
     shaped like a kingfisher's beak). Its branches and the bird are drawn
     on the water, under everything that stands up (drawSea). */
  var KF_PERIOD = 24, KF_SIT = 9.8, KF_FLY = 2.2, KF_TELL = 2, KF_UP = 15;
  /* v1.414.1: after the flying machines board, a striped hot-air balloon
     drifting across the sky over the garden, twice a day in dry weather
     (from ten in the morning and from three in the afternoon, for an hour
     and a half of the garden's clock, 45 seconds), high above her, with
     its shadow far below on the ground. The first time she sees it, for
     SB_TELL seconds, a note says how it floats (Wikipedia, Hot air balloon:
     the heated air in its envelope has a lower density than the colder air
     outside, which makes it rise; controlled steering is not possible,
     though a pilot can go up or down to catch winds going other ways). It
     is drawn over everything, before the light of the hour (draw). */
  var SB_FROM = [600, 900], SB_CROSS = 90, SB_TELL = 3;
  GG.SkyBalloon = {
    /* how far across it is, 0 to 1, or null when it is not up */
    at: function () {
      var T = GG.Time;
      if (!T || T.rain || T.snow || T.isDark()) return null;
      var m = +T.minutes || 0;
      for (var i = 0; i < SB_FROM.length; i++) { var k = m - SB_FROM[i]; if (k >= 0 && k < SB_CROSS) return k / SB_CROSS; }
      return null;
    },
    /* where it is on the screen, p of the way across, and its shadow */
    spot: function (p, vw, vh) {
      var x = -70 + (vw + 140) * p;
      return { x: x, y: vh * 0.2 + Math.sin(p * 7) * 6, sx: x + 90, sy: vh * 0.74 };
    }
  };
  /* v1.428.1: after the water birds board, a V of Canada geese flying
     over the garden, twice a day by day in dry weather (from eight in the
     morning and from one in the afternoon, for half an hour of the garden's
     clock, 15 seconds), going one way in the morning and back the other
     way in the afternoon, their wings beating (still for less motion). The
     first time she watches them, for SG_TELL seconds, a note says why they
     fly that way (Wikipedia, V formation: thought by some to save energy,
     as each bird behind can take the lift from the air rising off the
     wingtip of the one in front, and it may help them see each other;
     Canada goose: they fly in a V). It is drawn over everything, after the
     balloon, before the light of the hour (draw). */
  var SG_FROM = [480, 780], SG_CROSS = 30, SG_TELL = 3, SG_N = 7;
  GG.SkyGeese = {
    N: SG_N,
    /* how far across they are, 0 to 1, or null when they are not flying over */
    at: function () {
      var T = GG.Time;
      if (!T || T.rain || T.snow || T.isDark()) return null;
      var m = +T.minutes || 0;
      for (var i = 0; i < SG_FROM.length; i++) { var k = m - SG_FROM[i]; if (k >= 0 && k < SG_CROSS) return k / SG_CROSS; }
      return null;
    },
    /* which way they go: 1 to the right in the morning, -1 back to the left after noon */
    dir: function () { var T = GG.Time; return T && (+T.minutes || 0) >= 720 ? -1 : 1; },
    /* where goose i is on the screen, p of the way across: the first at the point of the V, the rest behind it in two lines */
    spot: function (p, vw, vh, i, dir) {
      var d = dir || 1, x0 = -150 + (vw + 300) * p, y0 = vh * 0.15 + Math.sin(p * 5) * 5;
      if (d < 0) x0 = vw - x0;
      var r = Math.ceil((i || 0) / 2), side = (i || 0) % 2 ? -1 : 1;
      return { x: x0 - d * r * 26, y: y0 + side * r * 13 };
    }
  };
  GG.Kingfisher = {
    PERIOD: KF_PERIOD, SIT: KF_SIT, FLY: KF_FLY, UP: KF_UP,
    /* its two branches: where each reaches out from the bank, and the tip
       it sits on, over the water */
    perches: function () {
      var P = GG.World && GG.World.pond; if (!P) return null;
      return [{ x0: P.cx - P.rx * 1.02, y0: P.cy - P.ry * 0.2, x: P.cx - P.rx * 0.86, y: P.cy - P.ry * 0.22, dir: 1 },
        { x0: P.cx + P.rx * 0.62, y0: P.cy - P.ry * 0.74, x: P.cx + P.rx * 0.51, y: P.cy - P.ry * 0.61, dir: -1 }];
    },
    /* where it is t seconds into its round: x, y over the water (under the
       bird), up (how high it is above the water, in px), dir (1 facing
       right, -1 left), fly (how far across, 0 to 1, or -1 while it sits)
       and flap (its wings, -1 to 1) */
    at: function (t, calm) {
      var B = this.perches(); if (!B) return null;
      var p = ((+t || 0) % KF_PERIOD + KF_PERIOD) % KF_PERIOD; if (!isFinite(p)) p = 0;
      if (calm) return { x: B[0].x, y: B[0].y, up: KF_UP, dir: B[0].dir, fly: -1, flap: 0 };
      var half = KF_PERIOD / 2, from = p < half ? 0 : 1, q = p - from * half;
      var A = B[from], Z = B[1 - from];
      if (q < KF_SIT) return { x: A.x, y: A.y, up: KF_UP, dir: A.dir, fly: -1, flap: 0 };
      var u = Math.min(1, (q - KF_SIT) / KF_FLY), e = u * u * (3 - 2 * u);
      return { x: A.x + (Z.x - A.x) * e, y: A.y + (Z.y - A.y) * e, up: KF_UP - 10 * Math.sin(Math.PI * u), dir: Z.x > A.x ? 1 : -1, fly: u, flap: Math.sin(q * 38) };
    }
  };
  /* v1.426.1: and, after the kites board, a diamond kite of her own,
     flying on a long line from a little post outside the fence, down and to
     the left of the gate. By day, when it is dry, it flies high over the
     garden in the same wind as the wind turbine: higher and further out as
     the wind blows harder, swaying, its tail waving; at night and in rain or
     snow it lies on the grass by its post. Still for less motion. The first
     time she stands by it while it flies, a note says how it stays up
     (Wikipedia, Kite: the lift that holds it up comes as the air moves
     round it, and the line it is tied to holds it against the pull; and
     Diamond kite: a frame of two crossed sticks, and a tail to keep it
     steady). The post is a prop (propart.js); the line and the kite are
     drawn over the garden (GG.FX.drawKite) */
  var KITE_NEAR = 110, KITE_TELL = 1.5;
  GG.Kite = {
    /* the top of its post, where its line is tied, above the post's foot */
    TOP: 22,
    /* is it flying just now: by day, when it is dry */
    up: function () { var T = GG.Time; return !!T && !T.rain && !T.snow && !(T.isDark && T.isDark()); },
    /* how strong the wind is, 0 to 1, t seconds in, in the same wind as the turbine */
    wind: function (t) { var s = GG.WindTurbine.spin(+t || 0, false); var k = (s - 0.15) / 0.54; return isFinite(k) ? Math.max(0, Math.min(1, k)) : 0.5; },
    /* where the kite is t seconds in, from the top of its post: dx, dy
       (up is less), its tilt a and its tail's wave p; higher and further
       out in a stronger wind, and still for less motion */
    at: function (t, calm) {
      var u = calm ? 0 : (+t || 0); if (!isFinite(u)) u = 0;
      var k = calm ? 0.5 : GG.Kite.wind(u);
      return { dx: -95 - k * 45 + Math.sin(u * 0.9) * 10, dy: -95 - k * 55 + Math.sin(u * 1.7) * 6, a: -0.2 + Math.sin(u * 1.3) * 0.16, p: u * 0.7 };
    }
  };
  /* v1.446.1: and, after the batteries board, a solar lamp on a little
     stake outside the fence, to the right of the gate, past the wind
     turbine. By day the little solar panel on its cap saves up energy
     from the sunshine in its battery; when it gets dark it turns itself on
     and glows until morning. The first time she comes up to it, a note
     says how it works (Wikipedia, Solar lamp: a lighting system made of an
     LED lamp, solar panels, a battery and a charge controller; the battery,
     charged by the solar panel, saves up energy and gives power at night,
     and the light turns itself on at dark and off by day; small ones light
     up gardens). The lamp is a prop (propart.js); its glow is drawn with
     the other lights (GG.FX.drawLights) */
  var SL_NEAR = 100, SL_TELL = 1.5;
  GG.SolarLamp = {
    /* the middle of its glass, above its foot */
    GLASS: 20,
    /* is it lit just now: when it is dark */
    on: function () { var T = GG.Time; return !!T && !!(T.isDark && T.isDark()); }
  };
  GG.Anemometer = {
    /* its cups turn this many times faster than the turbine's blades */
    CUPS: 2.4,
    /* how fast its cups turn t seconds in, in turns a second */
    spin: function (t, wet) { return GG.WindTurbine.spin(t, wet) * GG.Anemometer.CUPS; },
    /* the wind's speed t seconds in, in whole knots */
    knots: function (t, wet) { var k = Math.round(GG.WindTurbine.spin(+t || 0, wet) * 20); return isFinite(k) ? Math.max(1, k) : 8; }
  };
  /* v1.375.1: and, after the prairie or steppe board, a little town of
     three black-tailed prairie dogs outside the fence, by the gate. Now
     and then one of them stretches up tall, throws its arms out and its
     head back and calls wee-oo, and its neighbours do it too, one after
     another, like a wave through a crowd: a jump-yip (National
     Geographic, 2014, on James Hare's work at the University of Manitoba:
     it helps them find out how many neighbours are about and paying
     attention). One wave every 8 seconds, from the left and then from the
     right; at night they are tucked in their burrows, and for less motion
     they sit still. The first time she stands by them, by day, a note
     says what they are doing */
  var PD_NEAR = 110, PD_TELL = 1.5;
  /* v1.416.1: and, after the naturalists board, a floral clock in the
     grass below the gate: a round bed of flowers made into a clock face,
     its two hands turning to show the time in the garden (Wikipedia,
     Floral clock: a large clock whose face is made of carpet bedding,
     usually in a park, with the works under the flower bed; the first was
     planted in Edinburgh in 1903, in West Princes Street Gardens, with only
     an hour hand, and a minute hand was added the next year). The first
     time she stands by it, by day, for FC_TELL seconds, a note says what it
     is */
  var FC_NEAR = 100, FC_TELL = 1.5;
  GG.FloralClock = {
    /* where its hands point at m minutes past midnight, in turns from twelve o'clock, clockwise */
    hands: function (m) {
      var mm = +m; if (!isFinite(mm)) mm = 0; mm = ((mm % 1440) + 1440) % 1440;
      return { hour: (mm / 60 % 12) / 12, minute: (mm % 60) / 60 };
    },
    now: function () { return GG.FloralClock.hands(GG.Time ? GG.Time.minutes : 0); }
  };
  var PrairieDogs = GG.PrairieDogs = {
    N: 3, EVERY: 8, GAP: 0.4, RISE: 0.25, HOLD: 0.5, FALL: 0.35,
    /* the wave that is on at clock time t: its number k, and when it began */
    wave: function (t) { var k = Math.floor(Math.max(0, +t || 0) / PrairieDogs.EVERY); return { k: k, t0: k * PrairieDogs.EVERY }; },
    /* where dog i comes in wave k: from the left in even waves, from the
       right in odd ones */
    turn: function (k, i) { return k % 2 ? PrairieDogs.N - 1 - i : i; },
    /* how far dog i is stretched up at clock time t, from 0, sitting, to
       1, at full stretch */
    up: function (t, i) {
      var D = PrairieDogs, w = D.wave(t), s = Math.max(0, +t || 0) - w.t0 - D.turn(w.k, i) * D.GAP;
      if (s < 0) return 0;
      if (s < D.RISE) return s / D.RISE;
      if (s < D.RISE + D.HOLD) return 1;
      if (s < D.RISE + D.HOLD + D.FALL) return 1 - (s - D.RISE - D.HOLD) / D.FALL;
      return 0;
    },
    /* out of their burrows? Not at night */
    out: function () { var T = GG.Time; return !(T && T.phase && T.phase() === 'night'); }
  };
  GG.Sundial = {
    /* the shadow at hour h (0-24, a fraction): a, its angle clockwise from
       north (up the screen), in radians; alpha, how dark it is (0-1) */
    shadow: function (h, wet) {
      var H = (h - 12) * 15 * Math.PI / 180;
      var up = Math.min(1, Math.max(0, h - SUN_UP), Math.max(0, SUN_DOWN - h));
      return { a: Math.atan2(Math.sin(SUNDIAL_LAT) * Math.sin(H), Math.cos(H)), alpha: wet ? 0 : up };
    },
    /* the angle of the line for a whole hour on the dial, the same way */
    line: function (hr) { var H = (hr - 12) * 15 * Math.PI / 180; return Math.atan2(Math.sin(SUNDIAL_LAT) * Math.sin(H), Math.cos(H)); },
    now: function () { var T = GG.Time; return this.shadow(T.minutes / 60, T.rain || T.snow); }
  };

  var PETAL_COLS = ['#ffc6da', '#ffb3cf', '#ffe1ec', '#fff0f5'];
  var GARDEN_COLS = ['#ffb3cf', '#ffe38a', '#c9b5ff', '#ffffff'];
  var LEAF_COLS = ['#8fcf5a', '#e8b53a', '#e07b3a', '#b6d65c'];

  function take() {
    if (live >= MAX) return null;
    for (var i = 0; i < MAX; i++) if (!pool[i].on) { pool[i].on = true; live++; return pool[i]; }
    return null;
  }
  function drop(p) { p.on = false; live--; }

  /* a soft round glow, painted once */
  var glowCv = null;
  function glowSprite() {
    if (glowCv) return glowCv;
    glowCv = document.createElement('canvas');
    glowCv.width = glowCv.height = 64;
    var g = glowCv.getContext('2d');
    var gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(0.25, 'rgba(255,255,255,0.55)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    rect(g, gr, 0, 0, 64, 64);
    return glowCv;
  }
  /* warm lamplight, painted once */
  var warmCv = null;
  GG.onFreshPictures(function () { glowCv = null; warmCv = null; });   // v1.33.1
  function warmSprite() {
    if (warmCv) return warmCv;
    warmCv = document.createElement('canvas');
    warmCv.width = warmCv.height = 128;
    var g = warmCv.getContext('2d');
    var gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,210,120,0.9)');
    gr.addColorStop(0.35, 'rgba(255,180,90,0.38)');
    gr.addColorStop(1, 'rgba(255,160,70,0)');
    rect(g, gr, 0, 0, 128, 128);
    return warmCv;
  }

  var FX = GG.FX = {
    lastT: -1,
    acc: 0,
    syncT: 0,          // v1.317.1: time spent in the woods at night
    sync: 0,           // 0 to 1: how far the fireflies flash all together
    seaT: 0,           // v1.320.1: time spent looking at the open sea, in winter, by day
    whale: null,       // the grey whale passing now: { x, y, dir, life }
    sealT: 0,          // v1.337.1: time spent looking at the open sea, by day
    seal: null,        // the seal looking about now: { x, y, life, look }
    seals: 0,          // how many have come up this visit
    turtleT: 0,        // v1.419.1: time spent looking at the open sea, by day, since the last leatherback
    turtle: null,      // the leatherback going by now: { x, y, dir, life, told }
    turtles: 0,        // how many have gone by this visit
    albT: 0,           // v1.445.1: time spent looking at the open sea, by day, since the last albatross
    alb: null,         // the albatross gliding over now: { x, y0, y, dir, life, told }
    albs: 0,           // how many have glided over this visit
    whales: 0,         // how many have passed this visit
    shipT: 0,          // v1.340.1: time spent looking at the open sea, by day
    ship: null,        // the tall ship sailing past now: { x, y, dir, life }
    ships: 0,          // how many have sailed past this visit
    _seaCheck: 0, _seaSeen: false,
    breeze: [],        // v1.346.1: the wisps of the breeze drifting across now: { x, y, dx, dy, life, max, ph }
    dialT: 0,          // v1.348.1: time spent by the sundial while it has a shadow
    raftT: 0,          // v1.350.1: how far round the pond the reed raft has drifted, in seconds
    turbineA: 0,       // v1.353.1: the wind turbine's blades, in turns (0-1)
    turbineT: 0,       // and how long she has stood by it, by day
    pdClock: 0,        // v1.375.1: the prairie dogs' clock, for their waves
    anemoA: 0,         // v1.409.1: the anemometer's cups, in turns (0-1)
    anemoT: 0,         // and how long she has stood by it, by day
    kfT: 0,            // v1.411.1: how far through its round the kingfisher is, in seconds
    kfSeen: 0,         // and how long she has been looking at it, by day
    sbSeen: 0,         // v1.414.1: how long she has watched the balloon in the sky
    sgSeen: 0,         // v1.428.1: how long she has watched the geese fly over
    sgClock: 0,        // and their wingbeats' clock, in seconds
    pdT: 0,            // and how long she has stood by them, by day
    fcT: 0,            // v1.416.1: how long she has stood by the floral clock, by day
    _turbineClock: 0,
    raftSeen: 0,       // and how long she has been looking at it, by day
    breezeT: 0, _breezeDir: null, _breezeCheck: 0,
    /* which way is inland from where she is, as a unit [x, y], when she is on
       the beach or near it (not in the water); null anywhere else */
    breezeDir: function () {
      var W = GG.World, P = GG.Player;
      if (!W.dSea || !P) return null;
      var d = function (x, y) { return W.dSea[W.maskIndex(x, y)]; }, here = d(P.x, P.y);
      if (!(here > 0 && here <= BREEZE_NEAR)) return null;
      var gx = d(P.x + 64, P.y) - d(P.x - 64, P.y), gy = d(P.x, P.y + 64) - d(P.x, P.y - 64), L = Math.sqrt(gx * gx + gy * gy);
      return L >= 1 ? [gx / L, gy / L] : null;
    },
    breezeUpdate: function (dt, cam, vw, vh, night, wet) {
      this._breezeCheck -= dt;
      if (this._breezeCheck <= 0) { this._breezeCheck = 0.5; this._breezeDir = wet ? null : this.breezeDir(); }
      var dir = this._breezeDir, list = this.breeze, speed = night ? BREEZE_NIGHT : BREEZE_DAY, i, b;
      for (i = list.length - 1; i >= 0; i--) {
        b = list[i]; b.life += dt; b.x += b.dx * speed * dt; b.y += b.dy * speed * dt;
        if (b.life >= b.max) list.splice(i, 1);
      }
      if (!dir) { this.breezeT = 0; return; }
      var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var way = night ? -1 : 1;
      if (!calm && list.length < (night ? 3 : 7) && Math.random() < dt * (night ? 0.8 : 2.4))
        list.push({ x: cam.x + Math.random() * vw, y: cam.y + Math.random() * vh, dx: dir[0] * way, dy: dir[1] * way, life: 0, max: 2.6 + Math.random(), ph: Math.random() * 6 });
      this.breezeT += dt;
      var S = GG.Save, key = night ? 'seenLandBreeze' : 'seenSeaBreeze';
      if (this.breezeT >= BREEZE_TELL && S && S.data && !S.data[key] && GG.UI && GG.UI.toast && !(GG.UI.toastBusy && GG.UI.toastBusy())) {
        S.data[key] = true; S.save();
        GG.UI.toast(night ? 'The breeze has turned round. At night the land cools down below the sea, so a gentle land breeze blows out over the water.'
          : 'Feel the sea breeze! On a sunny day the land warms up faster than the sea, so cooler air from the sea blows in onto the land.', 6400);
      }
    },
    raftUpdate: function (dt, cam, vw, vh, night) {
      this.raftT = (this.raftT + dt) % RAFT_ROUND;
      var calm = !!(GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced());
      var R = GG.ReedRaft.at(this.raftT, calm), S = GG.Save;
      if (!R || !cam) return;
      var seen = R.x > cam.x + 40 && R.x < cam.x + vw - 40 && R.y > cam.y + 40 && R.y < cam.y + vh - 40;
      if (!seen || night || !S || !S.data || S.data.seenReedRaft) { this.raftSeen = 0; return; }
      this.raftSeen += dt;
      if (this.raftSeen >= RAFT_TELL && GG.UI && GG.UI.toast && !(GG.UI.toastBusy && GG.UI.toastBusy())) {
        S.data.seenReedRaft = true; S.save();
        GG.UI.toast('A little raft of reeds is drifting on the pond, like the ones the Uros people make from totora reeds on Lake Titicaca.', 6000);
      }
    },
    turbineUpdate: function (dt, night, wet) {
      var calm = !!(GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced());
      this._turbineClock += dt;
      if (!calm) this.turbineA = (this.turbineA + GG.WindTurbine.spin(this._turbineClock, wet) * dt) % 1;
      var W = GG.World, P = GG.Player, D = W && W.turbine, S = GG.Save;
      if (!D || !P || !S || !S.data || S.data.seenTurbine) return;
      if (night || Math.hypot(P.x - D.x, P.y - D.y) > TURBINE_NEAR) { this.turbineT = 0; return; }
      this.turbineT += dt;
      if (this.turbineT >= TURBINE_TELL && GG.UI && GG.UI.toast && !(GG.UI.toastBusy && GG.UI.toastBusy())) {
        S.data.seenTurbine = true; S.save();
        GG.UI.toast('A little wind turbine! The moving air gives its blades lift, like a plane\u2019s wing, and as they turn they spin a generator that makes electricity.', 6400);
      }
    },
    anemoUpdate: function (dt, night, wet) {
      var calm = !!(GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced());
      if (!calm) this.anemoA = (this.anemoA + GG.Anemometer.spin(this._turbineClock, wet) * dt) % 1;
      var W = GG.World, P = GG.Player, D = W && W.anemometer, S = GG.Save;
      if (!D || !P || !S || !S.data || S.data.seenAnemometer) return;
      if (night || Math.hypot(P.x - D.x, P.y - D.y) > ANEMO_NEAR) { this.anemoT = 0; return; }
      this.anemoT += dt;
      if (this.anemoT >= ANEMO_TELL && GG.UI && GG.UI.toast && !(GG.UI.toastBusy && GG.UI.toastBusy())) {
        S.data.seenAnemometer = true; S.save();
        GG.UI.toast('A cup anemometer! The wind blows its cups round, and the faster the wind, the faster they turn. Just now the wind is blowing at about ' + GG.Anemometer.knots(this._turbineClock, wet) + ' knots.', 6400);
      }
    },
    kiteUpdate: function (dt) {
      var W = GG.World, P = GG.Player, D = W && W.kitepost, S = GG.Save;
      if (!D || !P || !S || !S.data || S.data.seenKite) return;
      if (!GG.Kite.up() || Math.hypot(P.x - D.x, P.y - D.y) > KITE_NEAR) { this.kiteT = 0; return; }
      this.kiteT += dt;
      if (this.kiteT >= KITE_TELL && GG.UI && GG.UI.toast && !(GG.UI.toastBusy && GG.UI.toastBusy())) {
        S.data.seenKite = true; S.save();
        GG.UI.toast('A diamond kite, flying high on its long line! As the air moves round it, it gives the kite lift, and the line holds it against the wind\u2019s pull, so up it stays. Its tail keeps it steady.', 7000);
      }
    },
    slUpdate: function (dt) {
      var W = GG.World, P = GG.Player, D = W && W.solarlamp, S = GG.Save;
      if (!D || !P || !S || !S.data || S.data.seenSolarLamp) return;
      if (Math.hypot(P.x - D.x, P.y - D.y) > SL_NEAR) { this.slT = 0; return; }
      this.slT += dt;
      if (this.slT >= SL_TELL && GG.UI && GG.UI.toast && !(GG.UI.toastBusy && GG.UI.toastBusy())) {
        S.data.seenSolarLamp = true; S.save();
        GG.UI.toast(GG.SolarLamp.on()
          ? 'A solar lamp, glowing in the dark! All day its little solar panel saved up energy from the sunshine in its battery, and when it got dark it turned itself on.'
          : 'A solar lamp! All day its little solar panel saves up energy from the sunshine in its battery, and when it gets dark it turns itself on.', 7000);
      }
    },
    kfUpdate: function (dt, cam, vw, vh, night) {
      this.kfT = (this.kfT + dt) % KF_PERIOD;
      var calm = !!(GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced());
      var K = GG.Kingfisher.at(this.kfT, calm), S = GG.Save;
      if (!K || !cam) return;
      var seen = K.x > cam.x + 30 && K.x < cam.x + vw - 30 && K.y - K.up > cam.y + 30 && K.y < cam.y + vh - 30;
      if (!seen || night || !S || !S.data || S.data.seenKingfisher) { this.kfSeen = 0; return; }
      this.kfSeen += dt;
      if (this.kfSeen >= KF_TELL && GG.UI && GG.UI.toast && !(GG.UI.toastBusy && GG.UI.toastBusy())) {
        S.data.seenKingfisher = true; S.save();
        GG.UI.toast('A kingfisher! Blue on top and orange underneath, with a long beak, it flies fast and low over the water, calling a sharp chee, chee. One Shinkansen\u2019s nose is shaped like its beak.', 6800);
      }
    },
    sbUpdate: function (dt) {
      var S = GG.Save, p = GG.SkyBalloon.at();
      if (p == null || p < 0.08 || p > 0.92 || !S || !S.data || S.data.seenSkyBalloon) { this.sbSeen = 0; return; }
      this.sbSeen += dt;
      if (this.sbSeen >= SB_TELL && GG.UI && GG.UI.toast && !(GG.UI.toastBusy && GG.UI.toastBusy())) {
        S.data.seenSkyBalloon = true; S.save();
        GG.UI.toast('A hot-air balloon! The air in its big bag is warmed, so it is lighter than the cooler air around it, and up it goes. It cannot really be steered, so it drifts wherever the wind takes it.', 7000);
      }
    },
    sgUpdate: function (dt) {
      this.sgClock += +dt || 0;
      var S = GG.Save, p = GG.SkyGeese.at();
      if (p == null || p < 0.12 || p > 0.88 || !S || !S.data || S.data.seenSkyGeese) { this.sgSeen = 0; return; }
      this.sgSeen += dt;
      if (this.sgSeen >= SG_TELL && GG.UI && GG.UI.toast && !(GG.UI.toastBusy && GG.UI.toastBusy())) {
        S.data.seenSkyGeese = true; S.save();
        GG.UI.toast('Canada geese, flying over in a V! Each one flies just behind and to the side of the one in front, where the air rising off its wingtip may help to lift it, and from there they can all see each other.', 7200);
      }
    },
    /* the balloon high in the sky: a round envelope in green and white
       stripes, its ropes and a wicker basket, and its soft shadow far below */
    drawSkyBalloon: function (c, vw, vh) {
      var p = GG.SkyBalloon.at();
      if (p == null) return;
      var P = GG.SkyBalloon.spot(p, vw, vh), x = P.x, y = P.y, k = 1.7, r = 17 * k, i;
      c.save();
      c.fillStyle = 'rgba(30,40,30,0.12)'; c.beginPath(); c.ellipse(P.sx, P.sy, 24, 10, 0, 0, TAU); c.fill();
      c.beginPath(); c.arc(x, y, r, Math.PI * 0.82, Math.PI * 2.18); c.lineTo(x + 5 * k, y + r + 9 * k); c.lineTo(x - 5 * k, y + r + 9 * k); c.closePath();
      c.save(); c.clip();
      for (i = -3; i <= 3; i++) { c.fillStyle = (i & 1) ? '#f4f4ec' : '#3aa860'; c.fillRect(x + (i * 6 - 3) * k, y - r - 2, 6 * k, 2 * r + 14 * k); }
      c.fillStyle = 'rgba(255,255,255,0.25)'; c.beginPath(); c.ellipse(x - r * 0.35, y - r * 0.4, r * 0.25, r * 0.4, -0.4, 0, TAU); c.fill();
      c.restore();
      nib(c, 'rgba(0,0,0,0.25)', 1.2);
      c.beginPath(); c.arc(x, y, r, Math.PI * 0.82, Math.PI * 2.18); c.lineTo(x + 5 * k, y + r + 9 * k); c.lineTo(x - 5 * k, y + r + 9 * k); c.closePath(); c.stroke();
      nib(c, '#6a5032', 1.2);
      pen(c, x - 5 * k, y + r + 9 * k); c.lineTo(x - 4 * k, y + r + 14 * k); c.moveTo(x + 5 * k, y + r + 9 * k); c.lineTo(x + 4 * k, y + r + 14 * k); c.stroke();
      c.fillStyle = '#b4874a'; c.fillRect(x - 5 * k, y + r + 14 * k, 10 * k, 7 * k);
      c.fillStyle = '#8a6232'; c.fillRect(x - 5 * k, y + r + 17 * k, 10 * k, 1.2);
      c.restore();
    },
    /* the geese high over the garden in their V: brown bodies, black necks
       and heads with white cheeks, their wings beating */
    drawSkyGeese: function (c, vw, vh) {
      var p = GG.SkyGeese.at();
      if (p == null) return;
      var d = GG.SkyGeese.dir(), calm = !!(GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced()), i, k = 1.5;
      c.save();
      for (i = 0; i < SG_N; i++) {
        var P = GG.SkyGeese.spot(p, vw, vh, i, d), up = calm ? 0.6 : Math.sin(this.sgClock * 7 + i * 0.9);
        c.save(); c.translate(P.x, P.y); c.scale(d * k, k);
        c.fillStyle = '#6a4e36'; c.beginPath(); c.moveTo(-2, -1); c.lineTo(-10, -2 - up * 9); c.lineTo(-4, -1 - up * 9); c.lineTo(4, -1); c.closePath(); c.fill();
        c.fillStyle = '#8a6a4a'; c.beginPath(); c.ellipse(0, 0, 9, 3.4, 0, 0, TAU); c.fill();
        c.fillStyle = '#d8ccb4'; c.beginPath(); c.ellipse(4, 0.6, 3.6, 2.2, 0, 0, TAU); c.fill();
        nib(c, '#26262a', 1.8); c.beginPath(); c.moveTo(7, -0.6); c.lineTo(14, -1.6); c.stroke();
        c.fillStyle = '#26262a'; c.beginPath(); c.arc(15, -1.8, 2, 0, TAU); c.fill();
        c.beginPath(); c.moveTo(16.4, -2.6); c.lineTo(19, -1.8); c.lineTo(16.4, -0.9); c.closePath(); c.fill();
        c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(14.3, -0.5, 1.7, 0.8, -0.35, 0, TAU); c.fill();
        c.fillStyle = '#26262a'; c.beginPath(); c.moveTo(-9, -0.6); c.lineTo(-13, -1.8); c.lineTo(-12, 1); c.lineTo(-9, 0.8); c.closePath(); c.fill();
        c.fillStyle = '#7a5a3e'; c.beginPath(); c.moveTo(-1, 0); c.lineTo(-7, 1 + up * 6); c.lineTo(-2, 1.2 + up * 5); c.lineTo(4, 0.5); c.closePath(); c.fill();
        c.restore();
      }
      c.restore();
    },
    /* the kingfisher's two bare branches, and the bird, by day: sitting
       on one, or darting low across the water, its wings a blur */
    drawKingfisher: function (c, cam) {
      var B = GG.Kingfisher.perches(); if (!B) return;
      var cv = c.canvas, i, x, y;
      c.save(); c.lineCap = 'round';
      for (i = 0; i < 2; i++) {
        x = B[i].x - cam.x; y = B[i].y - cam.y;
        if (x < -80 || y < -80 || x > cv.width + 80 || y > cv.height + 80) continue;
        var bx = B[i].x0 - cam.x, by = B[i].y0 - cam.y;
        c.strokeStyle = '#6a4a2e'; c.lineWidth = 4; c.beginPath(); c.moveTo(bx, by + 4); c.quadraticCurveTo((bx + x) / 2, y - KF_UP - 6, x, y - KF_UP + 1); c.stroke();
        c.lineWidth = 2; c.beginPath(); c.moveTo((bx * 2 + x) / 3, y - KF_UP - 2); c.lineTo((bx * 2 + x) / 3 + (x > bx ? 4 : -4), y - KF_UP - 9); c.stroke();
        c.fillStyle = 'rgba(40,60,90,0.22)'; c.beginPath(); c.ellipse(x, y + 2, 10, 3, 0, 0, Math.PI * 2); c.fill();
      }
      c.restore();
      if (GG.Time && GG.Time.isDark && GG.Time.isDark()) return;
      var calm = !!(GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced());
      var K = GG.Kingfisher.at(this.kfT, calm);
      if (!K) return;
      x = K.x - cam.x; y = K.y - cam.y;
      if (x < -40 || y < -60 || x > cv.width + 40 || y > cv.height + 40) return;
      var d = K.dir, h = y - K.up;
      c.save();
      if (K.fly >= 0) { c.fillStyle = 'rgba(40,60,90,0.25)'; c.beginPath(); c.ellipse(x, y + 2, 8, 2.4, 0, 0, Math.PI * 2); c.fill(); }
      c.translate(x, h); c.scale(d * 1.35, 1.35);
      if (K.fly >= 0) {
        /* flying: a long low body, beak first, and its wings beating */
        c.fillStyle = '#e8782a'; c.beginPath(); c.ellipse(0, 1, 8, 3.2, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#1a8ac8'; c.beginPath(); c.ellipse(-1, -1, 8, 2.8, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#2aa8e8'; c.beginPath(); c.moveTo(-3, -1); c.lineTo(3, -1); c.lineTo(-1, -1 - 7 * K.flap); c.closePath(); c.fill();
        c.fillStyle = '#1a8ac8'; c.beginPath(); c.arc(7, -1, 3, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#1e2228'; c.beginPath(); c.moveTo(9, -2); c.lineTo(17, -0.5); c.lineTo(9, 0.5); c.closePath(); c.fill();
        c.fillStyle = '#1a6aa8'; c.beginPath(); c.moveTo(-8, -1); c.lineTo(-13, -3); c.lineTo(-13, 1); c.closePath(); c.fill();
      } else {
        /* sitting: upright, orange front, blue back and cap, its beak out over the water */
        c.fillStyle = '#1a6aa8'; c.beginPath(); c.moveTo(-3, 3); c.lineTo(-6, 10); c.lineTo(-1, 8); c.closePath(); c.fill();
        c.fillStyle = '#e8782a'; c.beginPath(); c.ellipse(0.5, 0, 4.2, 5.4, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#1a8ac8'; c.beginPath(); c.ellipse(-1.6, -0.6, 3.2, 5.2, 0.3, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(1.2, -6.4, 3.4, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ffffff'; c.beginPath(); c.arc(2.6, -4.4, 1.1, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#1e2228'; c.beginPath(); c.moveTo(4, -7.4); c.lineTo(12, -6); c.lineTo(4, -5.2); c.closePath(); c.fill();
        c.fillStyle = '#e8782a'; c.fillRect(-0.6, 5, 1, 2); c.fillRect(1.4, 5, 1, 2);
      }
      c.restore();
    },
    fcUpdate: function (dt, night) {
      var W = GG.World, P = GG.Player, D = W && W.floralclock, S = GG.Save;
      if (!D || !P || !S || !S.data || S.data.seenFloralClock) return;
      if (night || Math.hypot(P.x - D.x, P.y - D.y) > FC_NEAR) { this.fcT = 0; return; }
      this.fcT += dt;
      if (this.fcT >= FC_TELL && GG.UI && GG.UI.toast && !(GG.UI.toastBusy && GG.UI.toastBusy())) {
        S.data.seenFloralClock = true; S.save();
        GG.UI.toast('A floral clock! Its face is a bed of flowers, and its hands turn round to tell the time. The first one was planted in Edinburgh in 1903, with only an hour hand. A minute hand was added the next year.', 6400);
      }
    },
    pdUpdate: function (dt, night) {
      this.pdClock += dt;
      var W = GG.World, P = GG.Player, D = W && W.prairiedogs, S = GG.Save;
      if (!D || !P || !S || !S.data || S.data.seenPrairieDogs) return;
      if (night || Math.hypot(P.x - D.x, P.y - D.y) > PD_NEAR) { this.pdT = 0; return; }
      this.pdT += dt;
      if (this.pdT >= PD_TELL && GG.UI && GG.UI.toast && !(GG.UI.toastBusy && GG.UI.toastBusy())) {
        S.data.seenPrairieDogs = true; S.save();
        GG.UI.toast('Prairie dogs! When one stretches up and calls wee-oo, its neighbours do it too, one after another, like a wave. It helps them find out who is about and paying attention.', 6400);
      }
    },
    /* the raft: two bundles of reeds with turned-up ends, tied with bands */
    drawRaft: function (c, cam) {
      var calm = !!(GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced());
      var R = GG.ReedRaft.at(this.raftT, calm);
      if (!R) return;
      var x = R.x - cam.x, y = R.y - cam.y + R.bob, cv = c.canvas;
      if (x < -60 || y < -60 || x > cv.width + 60 || y > cv.height + 60) return;
      c.save();
      c.fillStyle = 'rgba(255,255,255,0.28)'; c.beginPath(); c.ellipse(x, y + 5, 36, 6, 0, 0, Math.PI * 2); c.fill();
      for (var b = 0; b < 2; b++) {
        var yy = y - b * 5;
        c.fillStyle = b ? '#d8bc66' : '#c8a64e';
        c.beginPath(); c.moveTo(x - 30, yy - 10); c.quadraticCurveTo(x - 26, yy + 3, x - 16, yy + 3); c.lineTo(x + 16, yy + 3);
        c.quadraticCurveTo(x + 26, yy + 3, x + 30, yy - 10); c.quadraticCurveTo(x + 22, yy - 3, x + 14, yy - 3); c.lineTo(x - 14, yy - 3); c.quadraticCurveTo(x - 22, yy - 3, x - 30, yy - 10); c.fill();
        c.strokeStyle = '#8a6a26'; c.lineWidth = 1.5; c.beginPath();
        for (var k = -2; k <= 2; k++) { c.moveTo(x + k * 9, yy - 3); c.lineTo(x + k * 9, yy + 3); }
        c.stroke();
      }
      c.restore();
    },
    sundialUpdate: function (dt, wet) {
      var W = GG.World, P = GG.Player, D = W && W.sundial, S = GG.Save;
      if (!D || !P || !S || !S.data || S.data.seenSundial || !GG.Time) return;
      var sh = GG.Sundial.shadow(GG.Time.minutes / 60, wet);
      if (sh.alpha < 0.5 || Math.hypot(P.x - D.x, P.y - D.y) > SUNDIAL_NEAR) { this.dialT = 0; return; }
      this.dialT += dt;
      if (this.dialT >= SUNDIAL_TELL && GG.UI && GG.UI.toast && !(GG.UI.toastBusy && GG.UI.toastBusy())) {
        S.data.seenSundial = true; S.save();
        GG.UI.toast('A sundial! As the Earth turns, the Sun seems to move across the sky, so the shadow moves round and tells the time. In your garden it points north at noon.', 6400);
      }
    },
    /* each wisp: a short pale wavy line along the way the breeze blows, fading in and out */
    /* v1.426.1: the kite's line, from the top of its post, and the kite,
       over the garden, while it flies */
    drawKite: function (c, cam) {
      var D = GG.World && GG.World.kitepost;
      if (!D || !GG.Kite.up()) return;
      var calm = !!(GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced());
      var K = GG.Kite.at(this._turbineClock || 0, calm), x0 = D.x - cam.x, y0 = D.y - GG.Kite.TOP - cam.y, x = x0 + K.dx, y = y0 + K.dy;
      c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
      c.strokeStyle = 'rgba(46,52,64,0.65)'; c.lineWidth = 1;
      c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 + K.dx * 0.35, y0 + K.dy * 0.35 + 22, x, y + 4); c.stroke();
      c.translate(x, y); c.rotate(K.a);
      var s = 1.6;
      c.fillStyle = '#e04a3a'; c.beginPath(); c.moveTo(0, -16 * s); c.lineTo(10 * s, -4 * s); c.lineTo(0, -4 * s); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(0, 20 * s); c.lineTo(-10 * s, -4 * s); c.lineTo(0, -4 * s); c.closePath(); c.fill();
      c.fillStyle = '#f6c83a'; c.beginPath(); c.moveTo(10 * s, -4 * s); c.lineTo(0, 20 * s); c.lineTo(0, -4 * s); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(-10 * s, -4 * s); c.lineTo(0, -16 * s); c.lineTo(0, -4 * s); c.closePath(); c.fill();
      c.strokeStyle = '#7a5434'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(0, -16 * s); c.lineTo(0, 20 * s); c.moveTo(-10 * s, -4 * s); c.lineTo(10 * s, -4 * s); c.stroke();
      /* its tail, waving, with little bows */
      c.strokeStyle = 'rgba(46,52,64,0.75)'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, 20 * s);
      var i, P = [];
      for (i = 1; i <= 8; i++) { var tx = Math.sin(K.p * Math.PI * 2 + i * 0.8) * 6 * (i / 8), ty = 20 * s + i * 7; c.lineTo(tx, ty); P.push([tx, ty]); }
      c.stroke();
      for (i = 0; i < 8; i += 2) { var B = P[i]; c.fillStyle = i % 4 ? '#f6c83a' : '#e04a3a'; c.beginPath(); c.moveTo(B[0] - 4.4, B[1] - 2); c.lineTo(B[0], B[1]); c.lineTo(B[0] - 4.4, B[1] + 2); c.moveTo(B[0] + 4.4, B[1] - 2); c.lineTo(B[0], B[1]); c.lineTo(B[0] + 4.4, B[1] + 2); c.fill(); }
      c.restore();
    },
    drawBreeze: function (c, cam) {
      var list = this.breeze;
      if (!list.length) return;
      c.save();
      c.lineCap = 'round'; c.lineWidth = 2;
      for (var i = 0; i < list.length; i++) {
        var b = list[i], a = Math.min(1, b.life / 0.6, (b.max - b.life) / 0.6);
        if (a <= 0) continue;
        var x = b.x - cam.x, y = b.y - cam.y, nx = -b.dy, ny = b.dx;
        c.beginPath();
        for (var k = 0; k <= 8; k++) {
          var s = (k - 4) * 4.5, w = Math.sin(k * 0.9 + b.ph + b.life * 3) * 2.2;
          if (k === 0) c.moveTo(x + b.dx * s + nx * w, y + b.dy * s + ny * w); else c.lineTo(x + b.dx * s + nx * w, y + b.dy * s + ny * w);
        }
        /* a soft blue-grey edge under the white, so it shows on pale sand as well as on grass */
        c.strokeStyle = 'rgba(70,110,150,' + (0.3 * a).toFixed(3) + ')'; c.lineWidth = 4.5; c.stroke();
        c.strokeStyle = 'rgba(255,255,255,' + (0.8 * a).toFixed(3) + ')'; c.lineWidth = 2; c.stroke();
      }
      c.restore();
    },
    count: function () { return live; },
    _pool: pool,       // for the checks
    /* v1.320.1: is there open sea in view, well out from the shore? Looked
       at twice a second, on a few points across the view. Gives back one
       of those points (the middle one along), or null */
    seaSpot: function (cam, vw, vh) {
      var W = GG.World, K = W.KIND, out = [], i, j, x, y;
      if (!K) return null;
      for (j = 1; j <= 4; j++) for (i = 1; i <= 5; i++) {
        x = cam.x + vw * i / 6; y = cam.y + vh * j / 5;
        if (W.waterKind(x, y) === K.SEA && W.waterKind(x, y - WHALE_OUT) === K.SEA &&
          W.waterKind(x - 90, y) === K.SEA && W.waterKind(x + 90, y) === K.SEA) out.push([x, y]);
      }
      return out.length >= 3 ? out[Math.floor(out.length / 2)] : null;
    },
    seaUpdate: function (dt, cam, vw, vh) {
      var winter = !!(GG.Snow && GG.Snow.season()), day = !GG.Time.isDark();
      this._seaCheck -= dt;
      if (this._seaCheck <= 0) { this._seaCheck = 0.5; this._spot = day ? this.seaSpot(cam, vw, vh) : null; }
      this.sealUpdate(dt, winter);
      this.shipUpdate(dt, winter, cam, vh);
      this.turtleUpdate(dt, winter);
      this.albUpdate(dt, cam, vh);   // v1.445.1
      var wh = this.whale;
      if (wh) {
        wh.life += dt; wh.x += wh.dir * WHALE_SPEED * dt;
        if (wh.life >= 1.2 && !wh.told && GG.Save && GG.Save.data && !GG.Save.data.seenGreyWhale && GG.UI && GG.UI.toast) {
          wh.told = true; GG.Save.data.seenGreyWhale = true; GG.Save.save();
          GG.UI.toast('A grey whale is passing, far out at sea. In winter, many grey whales swim to warm lagoons off Mexico, where their calves are born.', 5600);
        }
        if (wh.life >= WHALE_LIFE) this.whale = null;
        return;
      }
      if (!this._spot || !winter) return;
      this.seaT += dt;
      var due = this.whales === 0 && !(GG.Save && GG.Save.data && GG.Save.data.seenGreyWhale) ? WHALE_FIRST : WHALE_EVERY;
      if (this.seaT < due) return;
      var dir = Math.random() < 0.5 ? -1 : 1, sx = this._spot[0], sy = this._spot[1];
      var K = GG.World.KIND, ex = sx + dir * WHALE_SPEED * WHALE_LIFE;
      if (GG.World.waterKind(ex, sy) !== K.SEA) { dir = -dir; ex = sx + dir * WHALE_SPEED * WHALE_LIFE; }
      if (GG.World.waterKind(ex, sy) !== K.SEA) return;
      this.whale = { x: sx, y: sy, dir: dir, life: 0, told: false };
      this.seaT = 0; this.whales++;
    },
    /* v1.337.1: the seal: up, a look about, and down again */
    sealUpdate: function (dt, winter) {
      var sl = this.seal;
      if (sl) {
        sl.life += dt;
        if (sl.life >= 1 && !sl.told && GG.Save && GG.Save.data && !GG.Save.data.seenSeal && GG.UI && GG.UI.toast) {
          sl.told = true; GG.Save.data.seenSeal = true; GG.Save.save();
          GG.UI.toast('A harbour seal has popped its head up to look about. True seals have holes for ears, but no ear flaps.', 5200);
        }
        if (sl.life >= SEAL_LIFE) this.seal = null;
        return;
      }
      if (!this._spot || this.whale || winter) return;
      this.sealT += dt;
      var due = this.seals === 0 && !(GG.Save && GG.Save.data && GG.Save.data.seenSeal) ? SEAL_FIRST : SEAL_EVERY;
      if (this.sealT < due) return;
      if (this.turtle) return;   // v1.419.1: it waits while a leatherback goes by
      /* a little to one side of the middle of the sea in view, if that is sea too */
      var K = GG.World.KIND, sx = this._spot[0] + (Math.random() < 0.5 ? -1 : 1) * (40 + Math.random() * 80), sy = this._spot[1];
      if (GG.World.waterKind(sx, sy) !== K.SEA) sx = this._spot[0];
      this.seal = { x: sx, y: sy, life: 0, look: Math.random() < 0.5 ? -1 : 1, told: false };
      this.sealT = 0; this.seals++;
    },
    /* v1.340.1: the tall ship: across the sea in view, further out */
    shipUpdate: function (dt, winter, cam, vh) {
      var sh = this.ship;
      if (sh) {
        sh.life += dt; sh.x += sh.dir * SHIP_SPEED * dt;
        if (sh.life >= 2.5 && !sh.told && GG.Save && GG.Save.data && !GG.Save.data.seenTallShip && GG.UI && GG.UI.toast) {
          sh.told = true; GG.Save.data.seenTallShip = true; GG.Save.save();
          GG.UI.toast('A tall ship with three masts is sailing past. In the 1870s, a ship like this, HMS Challenger, sailed round the world for 1,000 days to learn about the sea.', 6200);
        }
        if (sh.life >= SHIP_LIFE) this.ship = null;
        return;
      }
      if (!this._spot || this.whale || this.seal || winter) return;
      this.shipT += dt;
      var due = this.ships === 0 && !(GG.Save && GG.Save.data && GG.Save.data.seenTallShip) ? SHIP_FIRST : SHIP_EVERY;
      if (this.shipT < due) return;
      if (this.turtle) return;   // v1.419.1: it waits while a leatherback goes by
      var K = GG.World.KIND, dir = Math.random() < 0.5 ? -1 : 1, run = SHIP_SPEED * SHIP_LIFE;
      /* further out than the seals if that is still in view, or else a little nearer the shore */
      var sy = this._spot[1] + SHIP_OUT, sx = this._spot[0] - dir * run / 2;
      if (cam && vh && sy > cam.y + vh - 24) sy = this._spot[1] - 40;
      var sea = function (x) { return GG.World.waterKind(x, sy) === K.SEA && GG.World.waterKind(x, sy - 30) === K.SEA; };
      if (!sea(sx) || !sea(sx + dir * run) || !sea(sx + dir * run / 2)) {
        dir = -dir; sx = this._spot[0] - dir * run / 2;
        if (!sea(sx) || !sea(sx + dir * run) || !sea(sx + dir * run / 2)) { this.shipT = due - 5; return; }
      }
      this.ship = { x: sx, y: sy, dir: dir, life: 0, told: false };
      this.shipT = 0; this.ships++;
    },
    /* v1.419.1: the leatherback: slowly across, up for a breath, and down again */
    turtleUpdate: function (dt, winter) {
      var tu = this.turtle;
      if (tu) {
        tu.life += dt; tu.x += tu.dir * TURTLE_SPEED * dt;
        if (tu.life >= TURTLE_UP0 + 0.5 && !tu.told && GG.Save && GG.Save.data && !GG.Save.data.seenLeatherback && GG.UI && GG.UI.toast) {
          tu.told = true; GG.Save.data.seenLeatherback = true; GG.Save.save();
          GG.UI.toast('A leatherback sea turtle has come up for a breath. It is the biggest turtle in the world, and it makes heat in its own body, so it can swim in cold seas.', 6200);
        }
        if (tu.life >= TURTLE_LIFE) this.turtle = null;
        return;
      }
      if (!this._spot || winter) return;
      this.turtleT += dt;
      var due = this.turtles === 0 && !(GG.Save && GG.Save.data && GG.Save.data.seenLeatherback) ? TURTLE_FIRST : TURTLE_EVERY;
      if (this.turtleT < due) return;
      if (this.whale || this.seal || this.ship) return;   // it waits for the sea to be clear
      var K = GG.World.KIND, dir = Math.random() < 0.5 ? -1 : 1, run = TURTLE_SPEED * TURTLE_LIFE, sy, sx, k, tries = [-TURTLE_IN, TURTLE_IN];
      var sea = function (x) { return GG.World.waterKind(x, sy) === K.SEA && GG.World.waterKind(x, sy - 24) === K.SEA && GG.World.waterKind(x, sy + 24) === K.SEA; };
      for (k = 0; k < 4; k++) {
        sy = this._spot[1] + tries[k % 2]; if (k === 2) dir = -dir;
        sx = this._spot[0] - dir * run / 2;
        if (sea(sx) && sea(sx + dir * run) && sea(sx + dir * run / 2)) break;
      }
      if (k === 4) { this.turtleT = due - 5; return; }
      this.turtle = { x: sx, y: sy, dir: dir, life: 0, told: false };
      this.turtleT = 0; this.turtles++;
    },
    /* how far up it is for its breath, from 0 under the water to 1 */
    turtleUp: function (L) {
      return Math.min(1, Math.max(0, (L - TURTLE_UP0) / 0.6)) * Math.min(1, Math.max(0, (TURTLE_UP1 - L) / 0.6));
    },
    drawTurtle: function (c, cam) {
      var tu = this.turtle, ST = GG.SeaTurtles;
      if (!tu || !ST || !ST.turtleArt) return;
      var L = tu.life, x = tu.x - cam.x, y = tu.y - cam.y, d = tu.dir, S = 1.1, i;
      var a = Math.min(1, L / 2) * Math.min(1, Math.max(0, (TURTLE_LIFE - L) / 2.5)), up = this.turtleUp(L);
      c.save();
      c.lineCap = 'round';
      /* a faint wake behind it */
      c.globalAlpha = a * (0.4 + 0.6 * up);
      c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 1.6;
      for (i = 0; i < 2; i++) { var wx = x - d * (26 + i * 12) * S; c.beginPath(); c.moveTo(wx, y - (5 + i * 3) * S); c.lineTo(wx - d * 9 * S, y - (8 + i * 4) * S); c.moveTo(wx, y + (5 + i * 3) * S); c.lineTo(wx - d * 9 * S, y + (8 + i * 4) * S); c.stroke(); }
      /* the turtle, seen from above, its front flippers slowly beating */
      c.globalAlpha = a * (0.5 + 0.5 * up);
      ST.turtleArt(c, x, y, S, d * Math.PI / 2, 'lea', L * 0.3);
      /* under the water, the sea over it */
      if (up < 1) { c.globalAlpha = a * (1 - up) * 0.4; c.fillStyle = '#3a8ac0'; c.beginPath(); c.ellipse(x, y, 30 * S, 36 * S, 0, 0, TAU); c.fill(); }
      /* up for its breath: rings spread round its head */
      if (up > 0) {
        var hx = x + d * 22 * S, ring = ((L - TURTLE_UP0) * 0.9) % 1;
        c.globalAlpha = a * up;
        c.strokeStyle = 'rgba(255,255,255,' + (0.55 * (1 - ring)).toFixed(3) + ')'; c.lineWidth = 2;
        c.beginPath(); c.ellipse(hx, y, (6 + ring * 12) * S, (4 + ring * 8) * S, 0, 0, TAU); c.stroke();
      }
      c.restore();
    },
    /* v1.445.1: the albatross: across the sea in view, weaving from side
       to side without flapping */
    albUpdate: function (dt, cam, vh) {
      var ab = this.alb;
      if (ab) {
        ab.life += dt; ab.x += ab.dir * ALB_SPEED * dt; ab.y = ab.y0 + ALB_WEAVE * Math.sin(ab.life * ALB_W);
        if (ab.life >= 2 && !ab.told && GG.Save && GG.Save.data && !GG.Save.data.seenAlbatross && GG.UI && GG.UI.toast) {
          ab.told = true; GG.Save.data.seenAlbatross = true; GG.Save.save();
          GG.UI.toast('An albatross is gliding over the sea. It can travel almost 1,000 km in a day without flapping its wings.', 6000);
        }
        if (ab.life >= ALB_LIFE) this.alb = null;
        return;
      }
      if (!this._spot) return;
      this.albT += dt;
      var due = this.albs === 0 && !(GG.Save && GG.Save.data && GG.Save.data.seenAlbatross) ? ALB_FIRST : ALB_EVERY;
      if (this.albT < due) return;
      if (this.whale || this.seal || this.ship || this.turtle) return;   // it waits for the sea to be clear
      var K = GG.World.KIND, dir = Math.random() < 0.5 ? -1 : 1, run = ALB_SPEED * ALB_LIFE, sx, sy, k, found = false, outs = [ALB_OUT, 45, 15];
      var sea = function (x) { return GG.World.waterKind(x, sy) === K.SEA && GG.World.waterKind(x, sy - ALB_WEAVE - 10) === K.SEA && GG.World.waterKind(x, sy + ALB_WEAVE + 10) === K.SEA; };
      /* as far out as is still in view, and over the sea all the way */
      for (k = 0; k < outs.length && !found; k++) {
        sy = this._spot[1] + outs[k];
        if (cam && vh && sy > cam.y + vh - 40) continue;
        for (var j = 0; j < 2 && !found; j++) {
          if (j) dir = -dir;
          sx = this._spot[0] - dir * run / 2;
          found = sea(sx) && sea(sx + dir * run) && sea(sx + dir * run / 2) && sea(sx + dir * run / 4) && sea(sx + dir * run * 3 / 4);
        }
      }
      if (!found) { this.albT = due - 5; return; }
      this.alb = { x: sx, y0: sy, y: sy, dir: dir, life: 0, told: false };
      this.albT = 0; this.albs++;
    },
    /* its heading, in radians, as it weaves: along x, tipped by its weave */
    albHeading: function (ab) {
      return Math.atan2(ALB_WEAVE * ALB_W * Math.cos(ab.life * ALB_W), ab.dir * ALB_SPEED);
    },
    /* the albatross seen from above: long, narrow dark wings held out
       straight, a white body and head and a pale bill; its shadow below */
    albShape: function (c, S, bank, col, wingCol, billCol) {
      var i, sp;
      for (i = -1; i <= 1; i += 2) {
        sp = 34 * (1 + i * bank * 0.1);
        c.fillStyle = wingCol; c.beginPath();
        c.moveTo(3 * S, i * 3 * S);
        c.quadraticCurveTo(4 * S, i * sp * 0.55 * S, 0.5 * S, i * sp * S);
        c.quadraticCurveTo(-2.6 * S, i * (sp + 1.4) * S, -3.6 * S, i * sp * 0.92 * S);
        c.quadraticCurveTo(-5.4 * S, i * sp * 0.5 * S, -5 * S, i * 3 * S);
        c.closePath(); c.fill();
      }
      c.fillStyle = col;
      c.beginPath(); c.moveTo(-9 * S, -2.6 * S); c.lineTo(-15 * S, -2 * S); c.lineTo(-15 * S, 2 * S); c.lineTo(-9 * S, 2.6 * S); c.closePath(); c.fill();
      c.beginPath(); c.ellipse(0, 0, 11 * S, 3.8 * S, 0, 0, TAU); c.fill();
      c.beginPath(); c.arc(11 * S, 0, 3.4 * S, 0, TAU); c.fill();
      if (billCol) { c.fillStyle = billCol; c.beginPath(); c.moveTo(13.6 * S, -1.3 * S); c.lineTo(21 * S, 0); c.lineTo(13.6 * S, 1.3 * S); c.closePath(); c.fill(); }
    },
    drawAlbatross: function (c, cam) {
      var ab = this.alb;
      if (!ab) return;
      var L = ab.life, x = ab.x - cam.x, y = ab.y - cam.y, S = 1.15, h = this.albHeading(ab), bank = Math.sin(L * ALB_W) * ab.dir;
      var a = Math.min(1, L / 1.5) * Math.min(1, Math.max(0, (ALB_LIFE - L) / 1.5));
      if (a <= 0.01) return;
      c.save();
      /* its shadow on the water, below and to one side */
      c.globalAlpha = a * 0.22;
      c.save(); c.translate(x + 10, y + 26); c.rotate(h); this.albShape(c, S, bank, '#123a5a', '#123a5a', null); c.restore();
      /* the albatross */
      c.globalAlpha = a;
      c.translate(x, y); c.rotate(h);
      this.albShape(c, S, bank, '#fafaf6', '#4c505a', '#efc894');
      c.restore();
    },
    drawShip: function (c, cam) {
      var sh = this.ship;
      if (!sh) return;
      var L = sh.life, x = sh.x - cam.x, y = sh.y - cam.y, d = sh.dir, S = 1.05, i;
      var a = Math.min(1, L / 2) * Math.min(1, Math.max(0, (SHIP_LIFE - L) / 2));
      var bob = Math.sin(L * 1.4) * 0.8;
      c.save();
      c.globalAlpha = a;
      c.lineCap = 'round';
      /* its wake, behind it */
      c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 2;
      for (i = 0; i < 3; i++) { var wx = x - d * (34 + i * 16) * S; c.beginPath(); c.moveTo(wx, y + 3 + i * 2); c.lineTo(wx - d * 12 * S, y + 4 + i * 3); c.stroke(); }
      c.translate(x, y + bob);
      /* the hull, its bow pointing the way it goes */
      c.fillStyle = '#4a3220';
      c.beginPath(); c.moveTo(-d * 30 * S, -4 * S); c.lineTo(d * 26 * S, -4 * S); c.lineTo(d * 34 * S, -8 * S); c.lineTo(d * 24 * S, 4 * S); c.lineTo(-d * 26 * S, 4 * S); c.closePath(); c.fill();
      c.fillStyle = '#e8dcc0'; c.fillRect(-28 * S, -5 * S, 54 * S, 1.6 * S);
      /* three masts, and their square sails */
      c.strokeStyle = '#3a2618'; c.lineWidth = 1.6;
      for (i = -1; i <= 1; i++) {
        var mx = i * 15 * S, tall = (i === 0 ? 44 : 38) * S;
        c.beginPath(); c.moveTo(mx, -4 * S); c.lineTo(mx, -4 * S - tall); c.stroke();
        c.fillStyle = '#fbf8ee';
        c.beginPath(); c.moveTo(mx - 9 * S, -10 * S); c.quadraticCurveTo(mx + d * 2 * S, -16 * S, mx + 9 * S, -10 * S); c.lineTo(mx + 9 * S, -22 * S); c.lineTo(mx - 9 * S, -22 * S); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(mx - 7 * S, -25 * S); c.quadraticCurveTo(mx + d * 2 * S, -30 * S, mx + 7 * S, -25 * S); c.lineTo(mx + 7 * S, -4 * S - tall + 4 * S); c.lineTo(mx - 7 * S, -4 * S - tall + 4 * S); c.closePath(); c.fill();
      }
      /* a little red flag at the top */
      c.fillStyle = '#d8403a'; c.beginPath(); c.moveTo(0, -48 * S); c.lineTo(-d * 7 * S, -46 * S); c.lineTo(0, -44 * S); c.closePath(); c.fill();
      c.restore();
    },
    drawSeal: function (c, cam) {
      var sl = this.seal;
      if (!sl) return;
      var L = sl.life, x = sl.x - cam.x, y = sl.y - cam.y, S = 1.5, i;
      var up = Math.min(1, L / 0.7) * Math.min(1, Math.max(0, (SEAL_LIFE - L) / 0.8));
      /* it looks one way, then the other, now and then blinking */
      var turn = Math.sin(L * 1.3) * sl.look, blink = (L % 2.4) > 2.25 ? 0.2 : 1;
      c.save();
      var ring = (L * 0.8) % 1;
      c.strokeStyle = 'rgba(255,255,255,' + (0.4 * (1 - ring)).toFixed(3) + ')'; c.lineWidth = 2;
      c.beginPath(); c.ellipse(x, y + 2, (12 + ring * 16) * S, (3 + ring * 4) * S, 0, 0, TAU); c.stroke();
      if (up > 0.02) {
        var h = 15 * S * up;
        c.beginPath(); c.rect(x - 20 * S, y - 30 * S, 40 * S, 30 * S + 1); c.clip();
        c.fillStyle = '#7d848c';
        c.beginPath(); c.ellipse(x, y + 4 * S - h, 10 * S, 11 * S, 0, 0, TAU); c.fill();
        c.fillRect(x - 10 * S, y + 4 * S - h, 20 * S, h);
        c.fillStyle = '#5e646c';
        for (i = 0; i < 5; i++) { c.beginPath(); c.arc(x - 6 * S + ((i * 37) % 12) * S, y + 6 * S - h + ((i * 23) % 9) * S, 1.1 * S, 0, TAU); c.fill(); }
        /* its face: big dark eyes, a nose and whiskers, turned a little as it looks */
        var fx = x + turn * 3 * S, fy = y + 2 * S - h;
        c.fillStyle = '#1e2228';
        c.beginPath(); c.ellipse(fx - 4 * S, fy - 2 * S, 2.2 * S, 2.4 * S * blink, 0, 0, TAU); c.fill();
        c.beginPath(); c.ellipse(fx + 4 * S, fy - 2 * S, 2.2 * S, 2.4 * S * blink, 0, 0, TAU); c.fill();
        c.fillStyle = '#9aa0a8'; c.beginPath(); c.ellipse(fx, fy + 4 * S, 5 * S, 3.4 * S, 0, 0, TAU); c.fill();
        c.fillStyle = '#1e2228'; c.beginPath(); c.arc(fx - 1.4 * S, fy + 3 * S, 0.8 * S, 0, TAU); c.fill(); c.beginPath(); c.arc(fx + 1.4 * S, fy + 3 * S, 0.8 * S, 0, TAU); c.fill();
        c.strokeStyle = 'rgba(240,240,240,0.8)'; c.lineWidth = 1;
        for (i = 0; i < 3; i++) {
          c.beginPath(); c.moveTo(fx - 4 * S, fy + (4 + i) * S); c.lineTo(fx - 11 * S, fy + (3 + i * 2) * S); c.stroke();
          c.beginPath(); c.moveTo(fx + 4 * S, fy + (4 + i) * S); c.lineTo(fx + 11 * S, fy + (3 + i * 2) * S); c.stroke();
        }
      }
      c.restore();
      c.save();
      c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(x - 14 * S, y + 1); c.quadraticCurveTo(x, y + 4, x + 14 * S, y + 1); c.stroke();
      c.restore();
    },
    /* drawn over the water and under everything that stands up */
    drawSea: function (c, cam, t) {
      this.drawRaft(c, cam);   // v1.350.1
      this.drawKingfisher(c, cam);   // v1.411.1
      this.drawShip(c, cam);
      this.drawTurtle(c, cam);   // v1.419.1
      this.drawSeal(c, cam);
      this.drawAlbatross(c, cam);   // v1.445.1
      var wh = this.whale;
      if (!wh) return;
      var L = wh.life, x = wh.x - cam.x, y = wh.y - cam.y, d = wh.dir, S = 1.6, i;
      /* how far up: up from 0.5 to 5 s and from 8 to 11.5 s, then the dive */
      var up = 0;
      if (L < 5.5) up = Math.min(1, Math.max(0, (L - 0.5) / 0.8)) * Math.min(1, Math.max(0, (5.5 - L) / 0.8));
      else if (L > 8 && L < 11.8) up = Math.min(1, (L - 8) / 0.8) * Math.min(1, Math.max(0, (11.8 - L) / 0.8));
      c.save();
      c.lineCap = 'round';
      /* rings in the water where it is */
      var ring = (L * 0.7) % 1;
      c.strokeStyle = 'rgba(255,255,255,' + (0.35 * (1 - ring)).toFixed(3) + ')'; c.lineWidth = 2;
      c.beginPath(); c.ellipse(x, y + 4, (30 + ring * 26) * S, (6 + ring * 5) * S, 0, 0, TAU); c.stroke();
      if (up > 0.02) {
        /* its long grey back, with pale patches, and a ridge of bumps near the tail */
        var h = 9 * S * up, R = 32 * S;
        c.fillStyle = '#5e6e7c';
        c.beginPath(); c.ellipse(x, y, R, h, 0, Math.PI, TAU); c.fill();
        c.fillStyle = '#a9b5bd';
        for (i = 0; i < 7; i++) { c.beginPath(); c.ellipse(x - R * 0.7 + i * R * 0.22, y - h * (0.3 + (i % 2) * 0.3), 2.6 * S, 1.3 * S * up, 0, 0, TAU); c.fill(); }
        c.fillStyle = '#4e5d6a';
        for (i = 0; i < 4; i++) { c.beginPath(); c.arc(x - d * (14 + i * 5) * S, y - h * (0.8 - i * 0.12), 1.7 * S * up, 0, TAU); c.fill(); }
        c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 2.5;
        c.beginPath(); c.moveTo(x - R - 5, y + 1); c.quadraticCurveTo(x, y + 4, x + R + 5, y + 1); c.stroke();
      }
      /* a spout, like a V of mist, soon after it comes up each time */
      var sp = L > 1.2 && L < 2.8 ? (L - 1.2) / 1.6 : L > 8.6 && L < 10.2 ? (L - 8.6) / 1.6 : -1;
      if (sp >= 0) {
        var bx = x + d * 20 * S, top = (10 + sp * 26) * S;
        c.fillStyle = 'rgba(255,255,255,' + (0.85 * (1 - sp * 0.8)).toFixed(3) + ')';
        for (i = 0; i < 6; i++) {
          var f = (i + 1) / 6, r = (2.5 + f * 4 * (0.6 + sp)) * S;
          c.beginPath(); c.arc(bx - f * top * 0.35, y - 6 * S - f * top, r, 0, TAU); c.fill();
          c.beginPath(); c.arc(bx + f * top * 0.35, y - 6 * S - f * top, r, 0, TAU); c.fill();
        }
      }
      /* the dive: its tail comes up out of the water, then slides down */
      if (L > 12 && L < 14.6) {
        var k = (L - 12) / 2.6, lift = Math.sin(k * Math.PI) * 22 * S, tx = x - d * 24 * S, q = S;
        c.fillStyle = '#4e5d6a';
        c.beginPath();
        c.moveTo(tx, y);
        c.lineTo(tx - 3 * q, y - lift * 0.6);
        c.quadraticCurveTo(tx - 16 * q, y - lift * 0.9, tx - 20 * q, y - lift * 1.15);
        c.quadraticCurveTo(tx - 8 * q, y - lift * 0.75, tx, y - lift * 0.85);
        c.quadraticCurveTo(tx + 8 * q, y - lift * 0.75, tx + 20 * q, y - lift * 1.15);
        c.quadraticCurveTo(tx + 16 * q, y - lift * 0.9, tx + 3 * q, y - lift * 0.6);
        c.lineTo(tx, y); c.fill();
        c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 2.5;
        c.beginPath(); c.moveTo(tx - 12 * q, y + 1); c.lineTo(tx + 12 * q, y + 1); c.stroke();
      }
      c.restore();
    },
    /* how bright a firefly is at time t: on its own, or, in a spell in
       the woods, all at once with the rest */
    flash: function (p, t) {
      var own = Math.max(0, Math.sin(p.life * 2.4 + p.ph));
      own *= own;
      if (FX.sync <= 0) return own;
      var u = ((t % UNISON_CYCLE) + UNISON_CYCLE) % UNISON_CYCLE;
      var all = u < 2.4 ? Math.max(0, Math.sin(u * TAU * 1.25)) : 0;
      all *= all;
      return own * (1 - FX.sync) + all * FX.sync;
    },

    /* move everything on, and let new things in; dt comes from the world
       clock, so a paused game stays still */
    update: function (t, cam, vw, vh) {
      var dt = this.lastT < 0 ? 0 : t - this.lastT;
      this.lastT = t;
      if (dt <= 0) return;
      if (dt > 0.1) dt = 0.1;
      var P = GG.Player, W = GG.World;
      var place = W.biomeAt(P.x, P.y);
      var night = GG.Time.isDark(), rain = GG.Time.rain;
      var rule = BY_PLACE[place], i, p, n = 0;
      /* v1.35: no petals or fluff in the snow, and no fireflies on a winter night */
      var snowy = GG.Time.snow || (GG.Snow && GG.Snow.level > 0.25);

      /* how many of each are out now */
      var have = 0, flies = 0, splashes = 0;
      for (i = 0; i < MAX; i++) {
        p = pool[i];
        if (!p.on) continue;
        if (rule && p.kind === rule[0]) have++;
        if (p.kind === FIREFLY) flies++;
        if (p.kind === SPLASH) splashes++;
      }

      if (rule && !((rain || snowy) && rule[0] !== LEAF) && !(night && rule[0] === MOTE)) {
        this.acc += dt * rule[1];
        while (this.acc >= 1) {
          this.acc -= 1;
          if (have < rule[2]) { this.spawn(rule[0], place, cam, vw, vh); have++; }
        }
      }
      /* v1.317.1: a spell of flashing all together, in the woods */
      /* v1.318.1: not for anyone who has asked their device for less
         motion: there, each firefly keeps blinking on its own */
      var calm = !!(GG.FxUI && GG.FxUI.reduced && GG.FxUI.reduced());
      var woods = night && !rain && !snowy && !calm && UNISON_OK[place];
      if (woods) this.syncT += dt;
      var ph = this.syncT % UNISON_EVERY, spell = woods && ph > UNISON_FROM && ph < UNISON_TO;
      this.sync = calm ? 0 : Math.max(0, Math.min(1, this.sync + (spell ? dt / 3 : -dt / 2)));
      var many = this.sync > 0.3;
      if (night && !rain && !snowy && FIREFLY_OK[place] && flies < (many ? 18 : 9) && Math.random() < dt * (many ? 6 : 2.5)) this.spawn(FIREFLY, place, cam, vw, vh);
      if (this.sync >= 1 && flies >= 8 && GG.Save && GG.Save.data && !GG.Save.data.seenUnison && GG.UI && GG.UI.toast) {
        GG.Save.data.seenUnison = true; GG.Save.save();
        GG.UI.toast('The fireflies here are flashing all together, in unison, like one kind of firefly in the Great Smoky Mountains.', 4800);
      }
      this.seaUpdate(dt, cam, vw, vh);
      this.breezeUpdate(dt, cam, vw, vh, night, rain || snowy);   // v1.346.1
      this.sundialUpdate(dt, rain || snowy);   // v1.348.1
      this.raftUpdate(dt, cam, vw, vh, night);   // v1.350.1
      this.turbineUpdate(dt, night, rain || snowy);   // v1.353.1
      this.anemoUpdate(dt, night, rain || snowy);   // v1.409.1
      this.kiteUpdate(dt);   // v1.426.1
      this.slUpdate(dt);   // v1.446.1
      this.kfUpdate(dt, cam, vw, vh, night);   // v1.411.1
      this.sbUpdate(dt);   // v1.414.1
      this.sgUpdate(dt);   // v1.428.1
      this.pdUpdate(dt, night);   // v1.375.1
      this.fcUpdate(dt, night);   // v1.416.1
      if (rain && splashes < 14) {
        var want = dt * 22;
        while (want > 0 && splashes < 14) {
          if (Math.random() < want) { this.spawn(SPLASH, place, cam, vw, vh); splashes++; }
          want -= 1;
        }
      }

      var x0 = cam.x - 60, x1 = cam.x + vw + 60, y0 = cam.y - 80, y1 = cam.y + vh + 60;
      for (i = 0; i < MAX; i++) {
        p = pool[i];
        if (!p.on) continue;
        p.life += dt;
        if (p.life >= p.max || p.x < x0 || p.x > x1 || p.y < y0 || p.y > y1) { drop(p); continue; }
        var k = p.kind;
        if (k === PETAL || k === LEAF) {
          /* a flutter from side to side as it falls */
          p.x += (p.vx + Math.sin(p.life * 2.2 + p.ph) * 14) * dt;
          p.y += p.vy * dt;
          p.a += p.va * dt;
        } else if (k === FLUFF) {
          p.x += (p.vx + Math.sin(p.life * 0.9 + p.ph) * 6) * dt;
          p.y += (p.vy + Math.sin(p.life * 1.3 + p.ph) * 4) * dt;
        } else if (k === MOTE) {
          p.x += (p.vx + Math.sin(p.life * 0.7 + p.ph) * 5) * dt;
          p.y += (p.vy + Math.cos(p.life * 0.8 + p.ph) * 4) * dt;
        } else if (k === FIREFLY) {
          p.x += Math.sin(p.life * 0.8 + p.ph) * 16 * dt;
          p.y += Math.cos(p.life * 0.6 + p.ph * 2) * 11 * dt;
        }
        n++;
      }
      return n;
    },

    spawn: function (kind, place, cam, vw, vh) {
      var p = take();
      if (!p) return;
      p.kind = kind; p.life = 0; p.ph = Math.random() * TAU; p.a = Math.random() * TAU;
      p.col = (Math.random() * 4) | 0;
      if (kind === PETAL || kind === LEAF) {
        /* from the top and the upwind side, drifting down and across */
        if (Math.random() < 0.6) { p.x = cam.x + Math.random() * vw; p.y = cam.y - 20; }
        else { p.x = cam.x - 20; p.y = cam.y + Math.random() * vh * 0.7; }
        p.vx = 14 + Math.random() * 18; p.vy = 18 + Math.random() * 16;
        p.va = (Math.random() - 0.5) * 5; p.max = 14; p.s = kind === LEAF ? 1 : (place === 'garden' ? 0.85 : 1);
        if (place === 'garden') p.col += 10;
      } else if (kind === FLUFF) {
        p.x = cam.x + Math.random() * vw; p.y = cam.y + vh * (0.3 + Math.random() * 0.75);
        p.vx = 8 + Math.random() * 10; p.vy = -(4 + Math.random() * 8);
        p.max = 10 + Math.random() * 6; p.s = 0.8 + Math.random() * 0.5;
      } else if (kind === MOTE) {
        p.x = cam.x + Math.random() * vw; p.y = cam.y + Math.random() * vh;
        p.vx = 3 + Math.random() * 5; p.vy = -(2 + Math.random() * 4);
        p.max = 5 + Math.random() * 4; p.s = 0.7 + Math.random() * 0.8;
      } else if (kind === FIREFLY) {
        p.x = cam.x + 20 + Math.random() * (vw - 40); p.y = cam.y + 30 + Math.random() * (vh - 60);
        p.max = 6 + Math.random() * 5; p.s = 1;
      } else if (kind === SPLASH) {
        p.x = cam.x + Math.random() * vw; p.y = cam.y + Math.random() * vh;
        p.max = 0.45 + Math.random() * 0.2; p.s = GG.World.isWater(p.x, p.y) ? 2 : 1;
      }
    },

    /* things on the ground, drawn just above it: snow glints and rain
       rings. Cheap: a few dozen dots at fixed places, no pool. */
    drawGround: function (c, cam, t, vw, vh) {
      var W = GG.World;
      var place = W.biomeAt(GG.Player.x, GG.Player.y);
      if (place === 'tundra' || place === 'mountain') {
        var step = 34, x0 = Math.floor(cam.x / step), y0 = Math.floor(cam.y / step);
        var x1 = Math.floor((cam.x + vw) / step), y1 = Math.floor((cam.y + vh) / step);
        c.fillStyle = '#ffffff';
        for (var gy = y0; gy <= y1; gy++) {
          for (var gx = x0; gx <= x1; gx++) {
            var h = GG.hash2(gx, gy, 71);
            if (h > (place === 'tundra' ? 0.45 : 0.2)) continue;
            var ph = Math.sin(t * 1.9 + h * 83);
            if (ph < 0.6) continue;
            var x = gx * step + GG.hash2(gx, gy, 72) * step, y = gy * step + GG.hash2(gx, gy, 73) * step;
            if (W.biomeAt(x, y) !== place) continue;
            var a = (ph - 0.6) / 0.4, r = 0.8 + a * 2.4, sx = x - cam.x, sy = y - cam.y;
            c.globalAlpha = 0.4 + a * 0.6;
            pen(c, sx, sy - r); c.quadraticCurveTo(sx, sy, sx + r, sy);
            c.quadraticCurveTo(sx, sy, sx, sy + r); c.quadraticCurveTo(sx, sy, sx - r, sy);
            c.quadraticCurveTo(sx, sy, sx, sy - r); c.fill();
          }
        }
        c.globalAlpha = 1;
      }
      /* raindrops landing: a ring on the water, a little crown of drops on land */
      var any = false;
      for (var i = 0; i < MAX; i++) {
        var p = pool[i];
        if (!p.on || p.kind !== SPLASH) continue;
        if (!any) { c.lineWidth = 1.1; c.lineCap = 'round'; any = true; }
        var u = p.life / p.max, px = p.x - cam.x, py = p.y - cam.y;
        c.strokeStyle = p.s === 2 ? '#ebfaff' : '#e1f0ff';
        c.globalAlpha = (p.s === 2 ? 0.75 : 0.6) * (1 - u);
        c.beginPath();
        c.ellipse(px, py, 2 + u * (p.s === 2 ? 9 : 5), (2 + u * (p.s === 2 ? 9 : 5)) * 0.42, 0, 0, TAU);
        c.stroke();
        if (p.s === 1 && u < 0.5) {
          pen(c, px - 2 - u * 6, py - 1 - u * 5); c.lineTo(px - 2.5 - u * 7, py - 2.5 - u * 6);
          c.moveTo(px + 2 + u * 6, py - 1 - u * 5); c.lineTo(px + 2.5 + u * 7, py - 2.5 - u * 6);
          c.stroke();
        }
      }
      c.globalAlpha = 1;
    },

    /* the drifting things, in the air over everything */
    draw: function (c, cam, t, vw, vh) {
      this.drawBreeze(c, cam);   // v1.346.1
      this.drawKite(c, cam);   // v1.426.1
      var W = GG.World;
      var place = W.biomeAt(GG.Player.x, GG.Player.y);
      /* long soft shafts of sun slanting down into the glade */
      if (place === 'glade' && !GG.Time.isDark() && !GG.Time.rain) {
        c.save();
        c.globalCompositeOperation = 'lighter';
        for (var b = 0; b < 3; b++) {
          var bx = ((b * 131 + 40) - (cam.x * 0.35) % 400 + 800) % 400 - 60;
          c.globalAlpha = 0.05 + 0.03 * Math.sin(t * 0.4 + b * 2);
          c.fillStyle = '#fff0aa';
          pen(c, bx, -10); c.lineTo(bx + 46, -10);
          c.lineTo(bx + 46 + vh * 0.5, vh + 10); c.lineTo(bx + vh * 0.5 - 10, vh + 10);
          shut(c);
        }
        c.restore();
      }
      var i, p, sx, sy;
      for (i = 0; i < MAX; i++) {
        p = pool[i];
        if (!p.on) continue;
        var k = p.kind;
        if (k === FIREFLY || k === SPLASH) continue;
        sx = p.x - cam.x; sy = p.y - cam.y;
        /* fade in and out at the ends of a life */
        var f = Math.min(1, p.life / 0.6, (p.max - p.life) / 0.8);
        if (f <= 0) continue;
        if (k === PETAL) {
          c.globalAlpha = 0.92 * f;
          c.fillStyle = p.col >= 10 ? GARDEN_COLS[p.col - 10] : PETAL_COLS[p.col];
          var sq = Math.abs(Math.cos(p.a)) * 0.7 + 0.3;
          c.beginPath();
          c.ellipse(sx, sy, 3.2 * p.s, 2.1 * p.s * sq, p.a * 0.5, 0, TAU);
          c.fill();
        } else if (k === LEAF) {
          c.globalAlpha = 0.95 * f;
          c.fillStyle = LEAF_COLS[p.col];
          var sq2 = Math.abs(Math.cos(p.a)) * 0.75 + 0.25;
          c.save(); c.translate(sx, sy); c.rotate(p.a * 0.6); c.scale(1, sq2);
          pen(c, -4, 0); c.quadraticCurveTo(0, -3, 4, 0); c.quadraticCurveTo(0, 3, -4, 0); c.fill();
          c.restore();
        } else if (k === FLUFF) {
          /* a dandelion seed: a little parachute of white threads */
          c.globalAlpha = 0.85 * f;
          nib(c, '#ffffff', 0.7);
          var r = 3.6 * p.s;
          c.beginPath();
          for (var q = 0; q < 5; q++) {
            var an = -Math.PI / 2 + (q - 2) * 0.42;
            c.moveTo(sx, sy); c.lineTo(sx + Math.cos(an) * r, sy + Math.sin(an) * r);
          }
          c.moveTo(sx, sy); c.lineTo(sx, sy + r * 0.9);
          c.stroke();
          c.fillStyle = '#fffbe8';
          c.beginPath(); c.arc(sx, sy - r * 0.45, r * 0.85, Math.PI * 1.05, Math.PI * 1.95); c.fill();
        } else if (k === MOTE) {
          var tw = 0.55 + 0.45 * Math.sin(t * 3 + p.ph * 5);
          c.globalAlpha = 0.8 * f * tw;
          c.fillStyle = '#fff6c0';
          c.beginPath(); c.arc(sx, sy, 1.1 * p.s + 0.4, 0, TAU); c.fill();
        }
      }
      c.globalAlpha = 1;
      this.drawSkyBalloon(c, vw, vh);   // v1.414.1
      this.drawSkyGeese(c, vw, vh);   // v1.428.1
    },

    /* After the light of the hour has been laid over the world: the
       things that shine. night is 0 (day) to 1 (full night). */
    drawLights: function (c, cam, t, night, vw, vh) {
      if (night < 0.05) return;
      var g = glowSprite(), w = warmSprite(), i, p;
      c.save();
      c.globalCompositeOperation = 'lighter';
      /* a soft pool of light round Guin, so she can always see her way */
      var P = GG.Player, px = P.x - cam.x, py = P.y - cam.y - 10;
      c.globalAlpha = 0.20 * night;
      c.drawImage(w, px - 90, py - 70, 180, 140);
      /* the cottage windows, lit */
      var H = GG.World.HOUSE;
      if (H) {
        var hw = H.w, hh = hw * 0.72, wy = H.y - hh * 0.78 + hw * 0.09 - cam.y;
        if (wy > -120 && wy < vh + 120 && H.x - cam.x > -200 && H.x - cam.x < vw + 200) {
          for (i = -1; i <= 1; i += 2) {
            var wx = H.x + i * hw * 0.30 - cam.x;
            c.globalAlpha = 0.45 * night;
            c.drawImage(w, wx - 30, wy - 24, 60, 48);
          }
          /* and the light falling out of them onto the grass */
          c.globalAlpha = 0.28 * night;
          c.drawImage(w, H.x - cam.x - hw * 0.62, H.y - cam.y - 16, hw * 1.24, 60);
        }
      }
      /* v1.446.1: the solar lamp by the gate, lit, and its light on the grass */
      var SLP = GG.World.solarlamp;
      if (SLP && GG.SolarLamp && GG.SolarLamp.on()) {
        var lx = SLP.x - cam.x, ly = SLP.y - GG.SolarLamp.GLASS - cam.y;
        if (lx > -80 && lx < vw + 80 && ly > -80 && ly < vh + 80) {
          c.globalAlpha = 0.75 * night; c.drawImage(w, lx - 24, ly - 20, 48, 40);
          c.globalAlpha = 0.32 * night; c.drawImage(w, lx - 34, ly + 4, 68, 26);
        }
      }
      /* fireflies */
      for (i = 0; i < MAX; i++) {
        p = pool[i];
        if (!p.on || p.kind !== FIREFLY) continue;
        var blink = FX.flash(p, t);
        var f = Math.min(1, p.life / 0.8, (p.max - p.life) / 0.8);
        if (blink * f < 0.02) continue;
        var sx = p.x - cam.x, sy = p.y - cam.y;
        c.globalAlpha = 0.75 * blink * f * night;
        c.drawImage(g, sx - 9, sy - 9, 18, 18);
        c.globalAlpha = blink * f * night;
        c.fillStyle = '#f4ff9a';
        c.beginPath(); c.arc(sx, sy, 1.3, 0, TAU); c.fill();
      }
      c.restore();
    },

    clear: function () {
      for (var i = 0; i < MAX; i++) pool[i].on = false;
      live = 0; this.lastT = -1; this.sync = 0;
      this.whale = null; this.seaT = 0; this._spot = null; this._seaCheck = 0;
      this.seal = null; this.sealT = 0;
      this.ship = null; this.shipT = 0;
      this.turtle = null; this.turtleT = 0;
      this.alb = null; this.albT = 0;
      this.breeze = []; this.breezeT = 0; this._breezeDir = null; this._breezeCheck = 0;
      this.dialT = 0; this.raftSeen = 0; this.turbineT = 0; this.pdT = 0; this.anemoT = 0; this.kfSeen = 0; this.sbSeen = 0; this.kiteT = 0; this.sgSeen = 0; this.slT = 0;
    }
  };
})(window.GG = window.GG || {});
