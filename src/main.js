/* Guin's Garden - main loop and glue. */
(function (GG) {
  'use strict';
  var $ = GG.$;

  var canvas, ctx, dpr = 1;
  var scene = 'title';
  var cam = { x: 0, y: 0 };
  /* screen (CSS pixels) -> the current scene's own coordinates, for tap-to-walk */
  GG.screenToWorld = function (cx, cy) {
    var r = canvas.getBoundingClientRect();
    var z = GG.view.zoom || 1;
    return { x: cam.x + (cx - r.left) / z, y: cam.y + (cy - r.top) / z };
  };
  /* a little ring where she is walking to */
  function drawMoveTarget(t) {
    var T = GG.Input.moveTarget;
    if (!T) return;
    var x = T.x - cam.x, y = T.y - cam.y;
    var p = 0.5 + 0.5 * Math.sin(t * 7);
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,' + (0.55 + 0.3 * p).toFixed(2) + ')';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(x, y, 9 + p * 2, 4.5 + p, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = 'rgba(255,111,158,0.85)';
    ctx.beginPath(); ctx.ellipse(x, y, 2.6, 1.4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  var lastTime = 0, elapsed = 0;
  /* reused every frame, so drawing the world makes no garbage */
  var _drawables = [], _pool = [], _playerEntry = { y: 0, player: true };
  function byY(a, b) { return a.y - b.y; }
  var TALL = { tree: 1, pine: 1, willow: 1, appleTree: 1, blackSpruce: 1, subalpineFir: 1, mossyTrunk: 1,
    cherryTree: 1, bamboo: 1, basaltColumn: 1, garryOak: 1, oakSnag: 1, snag: 1, vineMaple: 1,
    krummholz: 1, cliffOak: 1, sagebrush: 1 };
  var _pausedDrawn = false;
  /* write to the page only when the words change - every write costs a layout */
  function setText(el, s) { if (el && el._t !== s) { el._t = s; el.textContent = s; } }
  var swingChecked = false;
  var saveTimer = 0;
  var hurtFlash = 0;
  var rainDrops = [];
  var started = false;

  GG.view = { w: 480, h: 320, cssW: 480, cssH: 320, zoom: 1 };

  function resize() {
    /* 2 is plenty for a phone held at arm's length, and draws about a third
       faster than 2.5 (v1.19) */
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    _pausedDrawn = false;
    var w = window.innerWidth, h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    GG.view.cssW = w; GG.view.cssH = h;
    applyZoom();
  }

  var _zoomCheck = 0;
  function checkScreen() {
    try {
      var want = Math.round(window.innerWidth * Math.min(window.devicePixelRatio || 1, 2));
      if (canvas.width !== want || Math.abs(ctx.getTransform().a - dpr * GG.view.zoom) > 0.001) {
        resize();
        if (GG.freshPictures) GG.freshPictures();
      }
    } catch (e) { /* an old browser without getTransform: the events below still mend it */ }
  }

  function applyZoom() {
    var w = GG.view.cssW, h = GG.view.cssH;
    // One zoom for everywhere, so Guin is exactly the same size indoors and out.
    var z = GG.clamp(Math.max(h / 560, w / 780), 1, 2.8);
    GG.view.zoom = z;
    GG.view.w = w / z; GG.view.h = h / z;
    ctx.setTransform(dpr * z, 0, 0, dpr * z, 0, 0);
  }

  var sceneLock = 0;   // a moment after going through a door when the button does nothing
  function setScene(s) {
    scene = s;
    sceneLock = 0.8;
    _pausedDrawn = false;
    GG.Orchard.wanted = null;
    GG.Input.clearTarget();
    applyZoom();
    if (s === 'world') {
      GG.Critters.clear();
      for (var i = 0; i < 10; i++) {
        GG.Critters.spawnNear(GG.Player.x, GG.Player.y, 120, Math.max(GG.view.w, GG.view.h) * 0.8);
      }
    } else {
      GG.Friends.clear();
      $('btn-friend').classList.add('hidden');
    }
  }

  var _fishLabel = '';
  function updateFishButton(fishing, castable, fetchable, lensable, angelable) {
    var btn = $('btn-fish');
    var show = fishing || castable || fetchable || lensable || angelable;
    btn.classList.toggle('hidden', !show);
    if (!show) { _fishLabel = ''; btn.classList.remove('ready'); return; }
    var st = GG.Fishing.state;
    var main = 'FISH', sub = 'cast', ready = false;
    /* v1.20: at Dog's Paradise the same round button throws the ball */
    if (!fishing && !castable && fetchable) { main = 'THROW'; sub = 'the ball'; st = ''; }
    /* v1.36: while it snows, the same round button catches a snowflake */
    else if (!fishing && !castable && lensable) { var lz = GG.Flakes.labelOf(); main = lz[0]; sub = lz[1]; st = ''; }
    /* v1.38: and once it has stopped, in deep snow, it makes a snow angel */
    else if (!fishing && !castable && angelable) { var la = GG.Snow.angelLabel(); main = la[0]; sub = la[1]; st = ''; }
    if (st === 'bite') { main = 'CATCH'; sub = 'now!'; ready = true; }
    else if (st === 'nibble') { main = 'WAIT'; sub = 'nibble\u2026'; }
    else if (st === 'wait') { main = 'WAIT'; sub = 'for the !'; }
    else if (st === 'cast' || st === 'reel') { main = '\u2026'; sub = ''; }
    btn.classList.toggle('ready', ready);
    btn.setAttribute('data-icon', main === 'THROW' ? 'ball' : (main === 'LENS' ? 'flake' : main === 'ANGEL' ? 'angel' : 'fish'));   // v1.24.2: a ball for the ball, not a fish
    var key = main + '|' + sub;
    if (key !== _fishLabel) {
      _fishLabel = key;
      btn.innerHTML = main + '<small>' + sub + '</small>';
    }
  }

  var _friendLabel = '';
  function updateFriendButton(player) {
    var btn = $('btn-friend');
    var F = GG.Friends;
    var busy = F.busy;
    var cand = busy ? null : F.candidate(player);
    /* getting on and off a horse uses the same button */
    var ride = (busy || cand || !F.rideOffer) ? null : F.rideOffer(player);
    var show = !!(busy || cand || ride);
    btn.classList.toggle('hidden', !show);
    btn.classList.toggle('waiting', !!busy);
    /* getting on your own horse is an offer, not an alarm */
    btn.classList.toggle('quiet', !!(ride && ride.quiet) && !busy && !cand);
    if (!show) { _friendLabel = ''; return null; }
    var main, sub;
    if (ride) { main = ride.main; sub = ride.sub; } else {
    var def = busy ? busy.animal.def : cand.def;
    var way = GG.FRIEND_WAYS[def.way] || { btn: 'HELLO', sub: '', waiting: 'Keep still…' };
    main = busy ? 'SHHH' : (way.btn || way.verb.toUpperCase());
    sub = busy ? way.waiting : way.sub;
    }
    var key = main + '|' + sub;
    if (key !== _friendLabel) {
      _friendLabel = key;
      btn.innerHTML = main + '<small>' + sub + '</small>';
    }
    return cand;
  }

  var _label = '';
  function setActionLabel(main, sub) {
    if (_label === main + '|' + sub) return;
    _label = main + '|' + sub;
    $('btn-a').innerHTML = main + '<small>' + sub + '</small>';
    /* v1.24: which picture goes on the button (see the css) */
    var verb = String(main).toLowerCase();
    if (verb === 'go in' || verb === 'go out' || verb === 'go home') verb = 'home';
    $('btn-a').setAttribute('data-verb', /^(net|pick|look|stars|read|sleep|home|visit|tanks|boots|decorate|dip)$/.test(verb) ? verb : 'none');
  }

  /* ---------- rain ---------- */
  function updateRain(dt) {
    if (GG.Time.rain) {
      while (rainDrops.length < 90) {
        rainDrops.push({ x: Math.random() * (GG.view.w + 200) - 100, y: Math.random() * GG.view.h, s: GG.rand(420, 700) });
      }
    } else if (rainDrops.length) {
      rainDrops.length = Math.max(0, rainDrops.length - 3);
    }
    for (var i = 0; i < rainDrops.length; i++) {
      var d = rainDrops[i];
      d.y += d.s * dt; d.x += d.s * 0.28 * dt;
      if (d.y > GG.view.h) { d.y = -12; d.x = Math.random() * (GG.view.w + 200) - 100; }
    }
  }
  function drawRain() {
    if (!rainDrops.length) return;
    ctx.strokeStyle = 'rgba(200,225,255,0.5)'; ctx.lineWidth = 1.4; ctx.lineCap = 'round';
    for (var i = 0; i < rainDrops.length; i++) {
      var d = rainDrops[i];
      ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - 3.4, d.y - 12); ctx.stroke();
    }
  }

  /* ---------- world scene ---------- */
  var _blockedWorld = function (x, y, r) { return GG.World.blocked(x, y, r); };
  var lastPickable = null, swingPeak = null;
  var lastCamX = null, lastCamY = null;

  /* A tap on the cottage walks her to the door step, not into the wall. */
  function onHouse(x, y) {
    var H = GG.World.HOUSE;
    return x > H.x - H.w / 2 - 6 && x < H.x + H.w / 2 + 6 && y > H.y - H.w * 1.3 && y < H.y + 4;
  }

  /* v1.20: VISIT at a habitat in the yard opens that tank in My Tanks */
  function visitYard(e) {
    GG.Sfx.click();
    GG.Input.clearTarget();
    GG.UI.prompt(null);
    GG.Terrarium.openTank(e.index);
  }

  /* ---------- v1.23: what is under her feet ---------- */
  GG.stepSurface = function (x, y) {
    if (scene === 'house') return 'wood';
    if (scene === 'cave') return 'stone';
    var W = GG.World;
    if (W.onBridge && W.bridge && W.onBridge(x, y, 6)) return 'wood';
    if (W.onDeck && W.onDeck(x, y, 2)) return 'wood';   // v1.30: the dipping platform
    if (W.isWater(x, y)) return 'water';
    if (GG.Snow && GG.Snow.coverAt(x, y) > 0.35) return 'snow';   // v1.35
    var b = W.biomeAt(x, y);
    if (b === 'beach' || b === 'desert') return 'sand';
    if (b === 'tundra') return 'snow';
    if (b === 'shore' || b === 'hill' || b === 'mountain' || b === 'ridge' || b === 'scablands' || b === 'badlands' || b === 'mesa') return 'stone';
    return 'grass';
  };

  /* ---------- v1.21: the telescopes ---------- */
  var wantScope = null;
  function scopeAt(x, y) {
    var T = (GG.World.telescopes || []).concat(GG.World.board ? [GG.World.board] : []);
    for (var i = 0; i < T.length; i++) {
      if (Math.abs(T[i].x - x) < 26 && y < T[i].y + 12 && y > T[i].y - 56) return T[i];
    }
    return null;
  }
  function starsOut() { var h = GG.Time.minutes / 60; return h >= 20.5 || h < 4.75; }
  function useTelescope(p) {
    wantScope = null;
    GG.Input.clearTarget();
    if (starsOut()) { GG.Sfx.click(); GG.Sky.open(p.site); return; }
    /* in the daytime she waits by it until dark - the stars are still up
       there, the Sun is just far too bright to see them */
    var T = GG.Time;
    T.minutes = 21 * 60;
    T.rain = false; T.rainTimer = GG.rand(160, 320);
    GG.Save.data.clock = T.minutes; GG.Save.data.day = T.day;
    GG.Save.save();
    GG.Sfx.night();
    GG.UI.toast('The stars are always up there, but the Sun is too bright to see them. You wait until dark\u2026', 3600);
    sceneLock = 0.6;
    setTimeout(function () { if (scene === 'world' && !GG.UI.anyOpen()) GG.Sky.open(p.site); }, 1500);
  }

  function updateWorld(dt) {
    var W = GG.World, P = GG.Player;
    GG.Time.update(dt);
    if (GG.Snow) GG.Snow.update(dt);   // v1.35: snow days
    if (GG.Sun) GG.Sun.update();   // v1.40: a solstice or an equinox today
    if (GG.IcePond) GG.IcePond.update();   // v1.42: the pond freezes at its edges in deep snow
    if (GG.SnowCaps) GG.SnowCaps.update();   // v1.43: fresh snow covers brushed plants again
    if (GG.Brush) GG.Brush.step(dt);
    if (GG.FeederWatch && GG.FeederWatch.update) GG.FeederWatch.update();   // v1.44: news of the Christmas Bird Count
    if (GG.ConeFeeder) GG.ConeFeeder.update(dt);   // v1.45: birds at her pine cone feeders
    if (GG.OwlProwl) GG.OwlProwl.update(dt);   // v1.46: owls calling on winter nights
    if (GG.Sledge) GG.Sledge.update(dt);   // v1.47: a sledge waiting on the Pebble Hills
    if (GG.WinterBath) GG.WinterBath.update(dt);   // v1.48: birds drinking at the bird bath in winter
    if (GG.SnowDepth) GG.SnowDepth.update(dt);   // v1.49: the snow board and measuring stick
    if (GG.Shadow) GG.Shadow.update(dt);         // v1.53: the noon shadow stick
    if (GG.Nests) GG.Nests.update(dt);           // v1.54: old nests in the winter trees
    if (GG.SeedTower) GG.SeedTower.update(dt);   // v1.56: the seed tower
    if (GG.Rings) GG.Rings.update(dt);           // v1.57: tree rings on the stumps
    if (GG.WinterPlans) GG.WinterPlans.update(dt);   // v1.58: winter plans
    if (GG.Today && GG.Today.tick) GG.Today.tick(dt);   // v1.91: badges for the things to do
    if (GG.Notebook && GG.Notebook.tick) GG.Notebook.tick(dt);   // v1.97.1: news of a new notebook page
    if (GG.TrailCam) GG.TrailCam.update(dt);         // v1.59: the trail camera
    if (GG.Pellets) GG.Pellets.update(dt);           // v1.60: owl pellets
    if (GG.Lichens) GG.Lichens.update(dt);           // v1.61: the lichen stone
    if (GG.Evergreens) GG.Evergreens.update(dt);     // v1.62: the evergreen trail
    if (GG.Clouds) GG.Clouds.update(dt);             // v1.63: cloud spotting
    if (GG.Galls) GG.Galls.update(dt);               // v1.64: the gall detective
    if (GG.Feathers) GG.Feathers.update(dt);         // v1.65: the feather finder
    if (GG.IceArt) GG.IceArt.update(dt);             // v1.66: ice suncatchers
    if (GG.Stash) GG.Stash.update(dt);               // v1.67: the squirrel's stash
    if (GG.Compost) GG.Compost.update(dt);           // v1.68: the compost heap
    if (GG.Beaks) GG.Beaks.update(dt);           // v1.69: the beak buffet
    if (GG.Bark) GG.Bark.update(dt);             // v1.70: bark rubbings
    if (GG.Socks) GG.Socks.update(dt);           // v1.71: the sock walk
    if (GG.Wind) GG.Wind.update(dt);             // v1.72: the wind watch
    if (GG.Moss) GG.Moss.update(dt);             // v1.73: the water bear hunt
    if (GG.Bean) GG.Bean.update(dt);             // v1.74: the bean jar
    if (GG.Bottle) GG.Bottle.update(dt);         // v1.75: the cone in a bottle
    if (GG.Prism) GG.Prism.update(dt);           // v1.76: the rainbow maker
    if (GG.Compass) GG.Compass.update(dt);       // v1.77: the leaf compass
    if (GG.Band) GG.Band.update(dt);             // v1.78: the bottle band
    if (GG.Choice) GG.Choice.update(dt);         // v1.79: the pill bug choice box
    if (GG.Spores) GG.Spores.update(dt);         // v1.80: spore prints
    if (GG.Soil) GG.Soil.update(dt);         // v1.81: the soil jar
    if (GG.Melt) GG.Melt.update(dt);         // v1.82: the ice melt race
    if (GG.Blubber) GG.Blubber.update(dt);   // v1.83: the blubber glove
    if (GG.Cabbage) GG.Cabbage.update(dt);   // v1.84: the cabbage colour test
    if (GG.Layers) GG.Layers.update(dt);   // v1.85: the density tower
    if (GG.Balloon) GG.Balloon.update(dt);   // v1.87: the static balloon
    if (GG.Pendulum) GG.Pendulum.update(dt);   // v1.88: the pendulum race
    if (GG.Heli) GG.Heli.update(dt);   // v1.89: the helicopter drop
    if (GG.Tele) GG.Tele.update(dt);   // v1.92: the cup telephone
    if (GG.Tub) GG.Tub.update(dt);   // v1.93: the sink or float tub
    if (GG.Pepper) GG.Pepper.update(dt);   // v1.94: the pepper dish
    if (GG.Chroma) GG.Chroma.update(dt);   // v1.96: the colour detective
    if (GG.Ramp) GG.Ramp.update(dt);   // v1.98: the ramp race
    if (GG.Bulb) GG.Bulb.update(dt);   // v1.99: the bulb tester
    if (GG.Dissolve) GG.Dissolve.update(dt);   // v1.100: will it dissolve?
    if (GG.Magnet) GG.Magnet.update(dt);   // v1.101: the magnet test
    if (GG.Soak) GG.Soak.update(dt);   // v1.102: the soak test
    if (GG.Torch) GG.Torch.update(dt);   // v1.103: the torch test
    if (GG.Mirror) GG.Mirror.update(dt);   // v1.104: the mirror puzzle
    if (GG.Parts) GG.Parts.update(dt);   // v1.105: parts of a plant
    if (GG.BugKey) GG.BugKey.update(dt);   // v1.106: the minibeast key
    if (GG.ShapeRace) GG.ShapeRace.update(dt);   // v1.108: the shape race
    if (GG.States) GG.States.update(dt);   // v1.109: solid, liquid or gas
    if (GG.Circuits) GG.Circuits.update(dt);   // v1.110: the circuit detective
    if (GG.Lever) GG.Lever.update(dt);   // v1.111: the lever lift
    if (GG.Gears) GG.Gears.update(dt);   // v1.112: the gear train
    if (GG.Pulley) GG.Pulley.update(dt);   // v1.113: the pulley lift
    if (GG.Changes) GG.Changes.update(dt);   // v1.114: can it change back?
    if (GG.UnderSnow) GG.UnderSnow.update(dt);   // v1.50: holes down to life under the snow
    if (GG.Flakes) GG.Flakes.update(dt);   // v1.36
    GG.Input.blockedFn = _blockedWorld;
    var tap = GG.Input.tapPressed, tapYard = null, tapScope = null, tapBed = null, tapSheet = null, tapUnder = null, tapHotel = null, tapDip = null, tapTracks = null, tapRock = null, tapLeaf = null, tapDrift = null, tapHole = null, tapNest = null, tapStump = null;
    if (tap && !GG.Fishing.active()) {
      /* v1.25: a tap on one of her garden beds walks her round to its front */
      if (GG.Beds && (tapBed = GG.Beds.at(tap.x, tap.y))) { GG.Input.walkTo(tapBed.x, tapBed.y + 3); GG.Beds.tapped = tapBed; }
      /* v1.26: and a tap on the moth sheet walks her round to its front */
      else if (GG.MothSheet && (tapSheet = GG.MothSheet.at(tap.x, tap.y))) { var fr = GG.MothSheet.front(); GG.Input.walkTo(fr.x, fr.y); GG.MothSheet.tapped = true; }
      /* v1.29: and a tap on the bee hotel walks her round to its front */
      else if (GG.Hotel && (tapHotel = GG.Hotel.at(tap.x, tap.y))) { var hf = GG.Hotel.front(); GG.Input.walkTo(hf.x, hf.y); GG.Hotel.tapped = true; }
      /* v1.30: and a tap on the dipping platform walks her out to its end */
      else if (GG.Dip && (tapDip = GG.Dip.at(tap.x, tap.y))) { var df = GG.Dip.front(); GG.Input.walkTo(df.x, df.y); GG.Dip.tapped = true; }
      /* v1.27: and a tap on a log or a flat stone walks her up beside it */
      else if (GG.Under && (tapUnder = GG.Under.at(tap.x, tap.y))) { var uf = GG.Under.front(tapUnder, P); GG.Input.walkTo(uf.x, uf.y); GG.Under.tapped = tapUnder; }
      /* v1.32: and a tap on a patch of tracks walks her up beside it */
      else if (GG.Tracks && (tapTracks = GG.Tracks.at(tap.x, tap.y))) { var tf = GG.Tracks.front(tapTracks, P); GG.Input.walkTo(tf.x, tf.y); GG.Tracks.tapped = tapTracks; }
      /* v1.33: and a tap on a twinkling rock walks her up beside it */
      else if (GG.Rocks && (tapRock = GG.Rocks.at(tap.x, tap.y))) { var rf = GG.Rocks.front(tapRock, P); GG.Input.walkTo(rf.x, rf.y); GG.Rocks.tapped = tapRock; }
      /* v1.34: and a tap on a fallen leaf walks her up beside it */
      else if (GG.Leaves && (tapLeaf = GG.Leaves.at(tap.x, tap.y))) { var lf = GG.Leaves.front(tapLeaf, P); GG.Input.walkTo(lf.x, lf.y); GG.Leaves.tapped = tapLeaf; }
      /* v1.35: and a tap on a snowdrift (or a snowman half built) walks her up beside it */
      else if (GG.Snow && (tapDrift = GG.Snow.at(tap.x, tap.y))) { var sf = GG.Snow.front(tapDrift, P); GG.Input.walkTo(sf.x, sf.y); GG.Snow.tapped = tapDrift; }
      /* v1.47: and a tap on the waiting sledge walks her up to it */
      else if (GG.Sledge && GG.Sledge.at(tap.x, tap.y)) { var sl0 = GG.Sledge.where(); GG.Input.walkTo(sl0.x, sl0.y + 30); }
      /* v1.49: and a tap on the snow board walks her up to it */
      else if (GG.SnowDepth && GG.SnowDepth.at(tap.x, tap.y)) { var sd0 = GG.SnowDepth.where(); GG.Input.walkTo(sd0.x - 34, sd0.y + 30); }
      /* v1.50: and a tap on a hole in the deep snow walks her up beside it */
      else if (GG.UnderSnow && (tapHole = GG.UnderSnow.at(tap.x, tap.y))) { GG.Input.walkTo(tapHole.x, tapHole.y + 22); }
      /* v1.53: and a tap on the shadow stick walks her up beside it */
      else if (GG.Shadow && GG.Shadow.at(tap.x, tap.y)) { var ss0 = GG.Shadow.front(); GG.Input.walkTo(ss0.x, ss0.y); }
      /* v1.54: and a tap on a nest up in a tree walks her under it */
      else if (GG.Nests && (tapNest = GG.Nests.at(tap.x, tap.y))) { var nf0 = GG.Nests.front(tapNest); GG.Input.walkTo(nf0.x, nf0.y); }
      /* v1.56: and a tap on the seed tower walks her up to its ladder */
      else if (GG.SeedTower && GG.SeedTower.at(tap.x, tap.y)) { var st0 = GG.SeedTower.front(); GG.Input.walkTo(st0.x, st0.y); }
      /* v1.57: and a tap on an old stump walks her up beside it */
      else if (GG.Rings && (tapStump = GG.Rings.at(tap.x, tap.y))) { var rs0 = GG.Rings.front(tapStump, P); GG.Rings.tapped = tapStump; GG.Input.walkTo(rs0.x, rs0.y); }
      /* v1.58: and a tap on the winter plans board walks her up in front of it */
      else if (GG.WinterPlans && GG.WinterPlans.at(tap.x, tap.y)) { var wp0 = GG.WinterPlans.front(); GG.Input.walkTo(wp0.x, wp0.y); }
      /* v1.59: and a tap on the trail camera walks her up in front of it */
      else if (GG.TrailCam && GG.TrailCam.at(tap.x, tap.y)) { var tc0 = GG.TrailCam.front(); GG.Input.walkTo(tc0.x, tc0.y); }
      /* v1.60: and a tap on the owl pellets walks her up beside them */
      else if (GG.Pellets && GG.Pellets.at(tap.x, tap.y)) { var op0 = GG.Pellets.front(); GG.Input.walkTo(op0.x, op0.y); }
      else if (GG.Lichens && GG.Lichens.at(tap.x, tap.y)) { var lc0 = GG.Lichens.front(); GG.Input.walkTo(lc0.x, lc0.y); }
      else if (GG.Evergreens && GG.Evergreens.at(tap.x, tap.y)) { var ev0 = GG.Evergreens.front(GG.Evergreens.at(tap.x, tap.y)); GG.Input.walkTo(ev0.x, ev0.y); }
      else if (GG.Clouds && GG.Clouds.at(tap.x, tap.y)) { var cl0 = GG.Clouds.front(); GG.Input.walkTo(cl0.x, cl0.y); }
      else if (GG.Galls && GG.Galls.at(tap.x, tap.y)) { var gl0 = GG.Galls.front(); GG.Input.walkTo(gl0.x, gl0.y); }
      else if (GG.Feathers && GG.Feathers.at(tap.x, tap.y)) { var fe0 = GG.Feathers.front(); GG.Input.walkTo(fe0.x, fe0.y); }
      else if (GG.IceArt && GG.IceArt.at(tap.x, tap.y)) { var ia0 = GG.IceArt.front(); GG.Input.walkTo(ia0.x, ia0.y); }
      else if (GG.Stash && GG.Stash.at(tap.x, tap.y)) { var sq0 = GG.Stash.front(); GG.Input.walkTo(sq0.x, sq0.y); }
      else if (GG.Compost && GG.Compost.at(tap.x, tap.y)) { var cp0 = GG.Compost.front(); GG.Input.walkTo(cp0.x, cp0.y); }
      else if (GG.Beaks && GG.Beaks.at(tap.x, tap.y)) { var bk0 = GG.Beaks.front(); GG.Input.walkTo(bk0.x, bk0.y); }
      else if (GG.Bark && GG.Bark.at(tap.x, tap.y)) { var bx0 = GG.Bark.front(); GG.Input.walkTo(bx0.x, bx0.y); }
      else if (GG.Socks && GG.Socks.at(tap.x, tap.y)) { var sk0 = GG.Socks.front(); GG.Input.walkTo(sk0.x, sk0.y); }
      else if (GG.Wind && GG.Wind.at(tap.x, tap.y)) { var wd0 = GG.Wind.front(); GG.Input.walkTo(wd0.x, wd0.y); }
      else if (GG.Moss && GG.Moss.at(tap.x, tap.y)) { var mo0 = GG.Moss.front(); GG.Input.walkTo(mo0.x, mo0.y); }
      else if (GG.Bean && GG.Bean.at(tap.x, tap.y)) { var bn0 = GG.Bean.front(); GG.Input.walkTo(bn0.x, bn0.y); }
      else if (GG.Bottle && GG.Bottle.at(tap.x, tap.y)) { var bt0 = GG.Bottle.front(); GG.Input.walkTo(bt0.x, bt0.y); }
      else if (GG.Prism && GG.Prism.at(tap.x, tap.y)) { var pr0 = GG.Prism.front(); GG.Input.walkTo(pr0.x, pr0.y); }
      else if (GG.Compass && GG.Compass.at(tap.x, tap.y)) { var cp0 = GG.Compass.front(); GG.Input.walkTo(cp0.x, cp0.y); }
      else if (GG.Band && GG.Band.at(tap.x, tap.y)) { var bb0 = GG.Band.front(); GG.Input.walkTo(bb0.x, bb0.y); }
      else if (GG.Choice && GG.Choice.at(tap.x, tap.y)) { var pb0 = GG.Choice.front(); GG.Input.walkTo(pb0.x, pb0.y); }
      else if (GG.Spores && GG.Spores.at(tap.x, tap.y)) { var spr0 = GG.Spores.front(); GG.Input.walkTo(spr0.x, spr0.y); }
      else if (GG.Soil && GG.Soil.at(tap.x, tap.y)) { var sj0 = GG.Soil.front(); GG.Input.walkTo(sj0.x, sj0.y); }
      else if (GG.Melt && GG.Melt.at(tap.x, tap.y)) { var mr0 = GG.Melt.front(); GG.Input.walkTo(mr0.x, mr0.y); }
      else if (GG.Blubber && GG.Blubber.at(tap.x, tap.y)) { var bg0 = GG.Blubber.front(); GG.Input.walkTo(bg0.x, bg0.y); }
      else if (GG.Cabbage && GG.Cabbage.at(tap.x, tap.y)) { var cb0 = GG.Cabbage.front(); GG.Input.walkTo(cb0.x, cb0.y); }
      else if (GG.Layers && GG.Layers.at(tap.x, tap.y)) { var ly0 = GG.Layers.front(); GG.Input.walkTo(ly0.x, ly0.y); }
      else if (GG.Balloon && GG.Balloon.at(tap.x, tap.y)) { var bl0 = GG.Balloon.front(); GG.Input.walkTo(bl0.x, bl0.y); }
      else if (GG.Pendulum && GG.Pendulum.at(tap.x, tap.y)) { var pd0 = GG.Pendulum.front(); GG.Input.walkTo(pd0.x, pd0.y); }
      else if (GG.Heli && GG.Heli.at(tap.x, tap.y)) { var hd0 = GG.Heli.front(); GG.Input.walkTo(hd0.x, hd0.y); }
      else if (GG.Tele && GG.Tele.at(tap.x, tap.y)) { var tp0 = GG.Tele.front(); GG.Input.walkTo(tp0.x, tp0.y); }
      else if (GG.Tub && GG.Tub.at(tap.x, tap.y)) { var tb0 = GG.Tub.front(); GG.Input.walkTo(tb0.x, tb0.y); }
      else if (GG.Pepper && GG.Pepper.at(tap.x, tap.y)) { var pp0 = GG.Pepper.front(); GG.Input.walkTo(pp0.x, pp0.y); }
      else if (GG.Chroma && GG.Chroma.at(tap.x, tap.y)) { var cr0 = GG.Chroma.front(); GG.Input.walkTo(cr0.x, cr0.y); }
      else if (GG.Ramp && GG.Ramp.at(tap.x, tap.y)) { var rp0 = GG.Ramp.front(); GG.Input.walkTo(rp0.x, rp0.y); }
      else if (GG.Bulb && GG.Bulb.at(tap.x, tap.y)) { var bt0 = GG.Bulb.front(); GG.Input.walkTo(bt0.x, bt0.y); }
      else if (GG.Dissolve && GG.Dissolve.at(tap.x, tap.y)) { var dv0 = GG.Dissolve.front(); GG.Input.walkTo(dv0.x, dv0.y); }
      else if (GG.Magnet && GG.Magnet.at(tap.x, tap.y)) { var mg0 = GG.Magnet.front(); GG.Input.walkTo(mg0.x, mg0.y); }
      else if (GG.Soak && GG.Soak.at(tap.x, tap.y)) { var soak0 = GG.Soak.front(); GG.Input.walkTo(soak0.x, soak0.y); }
      else if (GG.Torch && GG.Torch.at(tap.x, tap.y)) { var torch0 = GG.Torch.front(); GG.Input.walkTo(torch0.x, torch0.y); }
      else if (GG.Mirror && GG.Mirror.at(tap.x, tap.y)) { var mirror0 = GG.Mirror.front(); GG.Input.walkTo(mirror0.x, mirror0.y); }
      else if (GG.Parts && GG.Parts.at(tap.x, tap.y)) { var parts0 = GG.Parts.front(); GG.Input.walkTo(parts0.x, parts0.y); }
      else if (GG.BugKey && GG.BugKey.at(tap.x, tap.y)) { var mk0 = GG.BugKey.front(); GG.Input.walkTo(mk0.x, mk0.y); }
      else if (GG.ShapeRace && GG.ShapeRace.at(tap.x, tap.y)) { var sr0 = GG.ShapeRace.front(); GG.Input.walkTo(sr0.x, sr0.y); }
      else if (GG.States && GG.States.at(tap.x, tap.y)) { var sg0 = GG.States.front(); GG.Input.walkTo(sg0.x, sg0.y); }
      else if (GG.Circuits && GG.Circuits.at(tap.x, tap.y)) { var cd0 = GG.Circuits.front(); GG.Input.walkTo(cd0.x, cd0.y); }
      else if (GG.Lever && GG.Lever.at(tap.x, tap.y)) { var lv0 = GG.Lever.front(); GG.Input.walkTo(lv0.x, lv0.y); }
      else if (GG.Gears && GG.Gears.at(tap.x, tap.y)) { var gr0 = GG.Gears.front(); GG.Input.walkTo(gr0.x, gr0.y); }
      else if (GG.Pulley && GG.Pulley.at(tap.x, tap.y)) { var pu0 = GG.Pulley.front(); GG.Input.walkTo(pu0.x, pu0.y); }
      else if (GG.Changes && GG.Changes.at(tap.x, tap.y)) { var cn0 = GG.Changes.front(); GG.Input.walkTo(cn0.x, cn0.y); }
      else if (onHouse(tap.x, tap.y)) GG.Input.walkTo(W.DOOR.x, W.DOOR.y + 40);
      /* v1.20: a tap on a habitat in the yard walks her to its gate */
      else if (GG.Yard && (tapYard = GG.Yard.at(tap.x, tap.y))) { GG.Input.walkTo(tapYard.gx, tapYard.gy); GG.Yard.tapped = tapYard; }
      /* v1.21: a tap on a telescope walks her round to the eyepiece */
      else if ((tapScope = scopeAt(tap.x, tap.y))) { GG.Input.walkTo(tapScope.x, tapScope.y + 26); wantScope = tapScope; }
      else { wantScope = null; GG.Orchard.want(tap.x, tap.y); }
    } else if (tap) {
      /* the line is out: that tap is the catch tap (handled below), so she
         must not take even one step towards it this frame */
      GG.Input.clearTarget(); GG.Input.x = GG.Input.y = 0; GG.Input.mag = 0;
    }

    var doorD = GG.dist(P.x, P.y, W.DOOR.x, W.DOOR.y + 34);
    var atDoor = doorD < 40;
    /* the lava tube up on the ridge, and the boot brush at its mouth */
    var brush = W.bootBrush;
    if (brush && !brush.used && GG.dist(P.x, P.y, brush.x, brush.y) < 52) {
      brush.used = true;
      GG.Sfx.click();
      GG.UI.toast('You wipe your boots. People carry the bat sickness in on them.', 3200);
    }
    var atCave = !!W.caveMouth && GG.dist(P.x, P.y, W.caveMouth.x, W.caveMouth.y + 20) < 62;
    var Fi = GG.Fishing;

    /* On the footbridge, push the stick roughly along it and she walks
       along it, rather than bumping into the rail (v1.19). */
    var In = GG.Input, B = W.bridge;
    if (B && In.mag > 0 && W.onBridge(P.x, P.y, 34)) {
      var dot = In.x * B.dx + In.y * B.dy;
      if (Math.abs(dot) > 0.35) { var sg = dot > 0 ? 1 : -1; In.x = B.dx * sg; In.y = B.dy * sg; }
    }
    /* v1.38: lying in the snow making an angel, she stays put */
    if (GG.Snow && GG.Snow.making) { In.x = 0; In.y = 0; In.mag = 0; In.clearTarget(); P.dir = 'down'; }
    P.update(dt, function (x, y, r) { return W.blocked(x, y, r); });

    GG.Friends.update(dt, P, 'world');
    GG.Friends.stepCompanion(dt, P);
    if (GG.Yard) GG.Yard.update(dt);   // v1.20: the habitats out in the yard
    if (GG.Beds) GG.Beds.update(dt, P);   // v1.25: her garden beds
    if (GG.MothSheet) GG.MothSheet.update(dt, P);   // v1.26: the moth sheet
    if (GG.Hotel) GG.Hotel.update(dt, P);   // v1.29: the bee hotel
    if (GG.Under) GG.Under.update(dt, P);   // v1.27: logs and stones to look under
    if (GG.Dip) GG.Dip.update(dt, P);   // v1.30: the dipping platform
    if (GG.Tracks) GG.Tracks.update(dt, P);   // v1.32: animal tracks in the mud
    if (GG.Rocks) GG.Rocks.update(dt, P);   // v1.33: rocks to test
    if (GG.Leaves) GG.Leaves.update(dt, P);   // v1.34: fallen leaves
    if (GG.Twigs) GG.Twigs.update(dt, P);     // v1.52: and twigs in winter
    if (GG.Polish) GG.Polish.update(dt, P);   // v1.23

    GG.Orchard.update(dt);
    GG.Orchard.stepPops(dt);
    var fishing = Fi.active();
    var pickable = !fishing && !atDoor && !GG.Friends.busy ? GG.Orchard.nearest(P) : null;
    var lookAt = !fishing && !atDoor && !GG.Friends.busy ? GG.Critters.nearestLookOnly(P, 78) : null;
    if (lookAt) pickable = null;   // she is the more important thing to notice
    /* A bug right in front of her keeps the button as NET - unless she
       tapped on the plant herself (v1.19: a ripe dandelion used to take
       the button over and she could not catch the ladybird beside it). */
    if (pickable && pickable !== GG.Orchard.wanted && GG.Critters.catchableNear(P, 72)) pickable = null;
    /* v1.20: a habitat in the yard she is standing beside says VISIT - unless
       a bug is right there (NET), or she tapped a plant to pick */
    var yardAt = (GG.Yard && !fishing && !atDoor && !atCave && !lookAt && !GG.Friends.busy &&
      !GG.Friends.riding) ? GG.Yard.near(P, 30) : null;
    if (yardAt && yardAt !== GG.Yard.tapped && GG.Critters.catchableNear(P, 60)) yardAt = null;
    if (yardAt && pickable && pickable === GG.Orchard.wanted) yardAt = null;
    else if (yardAt) pickable = null;
    /* v1.21: a telescope she is standing at says STARS - unless a bug is
       right there (NET), and unless she walked up to it on purpose */
    var scope = (!fishing && !atDoor && !atCave && !lookAt && !GG.Friends.busy && !GG.Friends.riding)
      ? W.telescopeNear(P.x, P.y) : null;
    if (scope && scope !== wantScope && GG.Critters.catchableNear(P, 56)) scope = null;
    if (scope && pickable && pickable === GG.Orchard.wanted) scope = null;
    /* v1.22: the Favour Board beside the cottage */
    var board = (!scope && !fishing && !atDoor && !lookAt && !GG.Friends.busy && !GG.Friends.riding && W.board)
      ? (W.standingAt(W.board, P.x, P.y) ? W.board : null) : null;
    if (board && board !== wantScope && GG.Critters.catchableNear(P, 56)) board = null;
    if (board && pickable && pickable === GG.Orchard.wanted) board = null;
    if (scope || board) { pickable = null; yardAt = null; }
    /* v1.25: one of her garden beds - unless a bug is right on it (NET),
       and unless she tapped the bed itself */
    var bedAt = (GG.Beds && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Beds.near(P) : null;
    if (bedAt && bedAt !== GG.Beds.tapped && GG.Critters.catchableNear(P, 34)) bedAt = null;
    if (bedAt && pickable && pickable === GG.Orchard.wanted) bedAt = null;
    if (bedAt) { pickable = null; yardAt = null; }
    /* v1.26: the moth sheet - unless a bug is right there (NET), and
       unless she tapped the sheet itself */
    var sheetAt = (GG.MothSheet && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.MothSheet.near(P) : null;
    if (sheetAt && !GG.MothSheet.tapped && GG.Critters.catchableNear(P, 34)) sheetAt = null;
    if (sheetAt && pickable && pickable === GG.Orchard.wanted) sheetAt = null;
    if (sheetAt) { pickable = null; yardAt = null; }
    /* v1.29: the bee hotel - unless a bug is right there (NET), and unless
       she tapped the hotel itself */
    var hotelAt = (GG.Hotel && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Hotel.near(P) : null;
    if (hotelAt && !GG.Hotel.tapped && GG.Critters.catchableNear(P, 34)) hotelAt = null;
    if (hotelAt && pickable && pickable === GG.Orchard.wanted) hotelAt = null;
    if (hotelAt) { pickable = null; yardAt = null; }
    /* v1.27: a log or a flat stone she is standing beside - unless a bug is
       right there (NET), and unless she tapped it */
    var underAt = (GG.Under && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Under.near(P) : null;
    if (underAt && underAt !== GG.Under.tapped && GG.Critters.catchableNear(P, 34)) underAt = null;
    if (underAt && pickable && pickable === GG.Orchard.wanted) underAt = null;
    if (underAt) { pickable = null; yardAt = null; }
    /* v1.30: out on the dipping platform - unless a bug is right there
       (NET), and unless she tapped the platform itself */
    var dipAt = (GG.Dip && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Dip.near(P) : null;
    if (dipAt && !GG.Dip.tapped && GG.Critters.catchableNear(P, 34)) dipAt = null;
    if (dipAt && pickable && pickable === GG.Orchard.wanted) dipAt = null;
    if (dipAt) { pickable = null; yardAt = null; }
    /* v1.32: a patch of animal tracks - unless a bug is right there (NET),
       and unless she tapped the patch itself */
    var tracksAt = (GG.Tracks && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Tracks.near(P) : null;
    if (tracksAt && tracksAt !== GG.Tracks.tapped && GG.Critters.catchableNear(P, 34)) tracksAt = null;
    if (tracksAt && pickable && pickable === GG.Orchard.wanted) tracksAt = null;
    if (tracksAt) { pickable = null; yardAt = null; }
    /* v1.33: a twinkling rock - unless a bug is right there (NET), and
       unless she tapped the rock itself */
    var rockAt = (GG.Rocks && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Rocks.near(P) : null;
    if (rockAt && rockAt !== GG.Rocks.tapped && GG.Critters.catchableNear(P, 34)) rockAt = null;
    if (rockAt && pickable && pickable === GG.Orchard.wanted) rockAt = null;
    if (rockAt) { pickable = null; yardAt = null; }
    /* v1.34: a fallen leaf under a tree - unless a bug is right there (NET),
       and unless there is fruit to pick there, both unless she tapped the leaf */
    var leafAt = (GG.Leaves && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Leaves.near(P) : null;
    if (leafAt && leafAt !== GG.Leaves.tapped && (GG.Critters.catchableNear(P, 34) || pickable)) leafAt = null;
    if (leafAt) { pickable = null; yardAt = null; }
    /* v1.35: a snowdrift to roll a snowman from - unless a bug is right
       there (NET), or fruit to pick, both unless she tapped the drift */
    var driftAt = (GG.Snow && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Snow.near(P) : null;
    if (driftAt && driftAt !== GG.Snow.tapped && (GG.Critters.catchableNear(P, 34) || pickable)) driftAt = null;
    if (driftAt) { pickable = null; yardAt = null; }
    /* v1.41: a bird feeder to sit by and count at - unless a bug is right
       there (NET) and she did not tap the feeder, or she tapped a flower */
    var feedAt = (GG.FeederWatch && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.FeederWatch.near(P) : null;
    if (feedAt && feedAt !== GG.FeederWatch.tapped && GG.Critters.catchableNear(P, 34)) feedAt = null;
    if (feedAt && pickable && pickable === GG.Orchard.wanted) feedAt = null;   // she tapped a flower to pick it
    if (feedAt) { pickable = null; yardAt = null; }
    /* v1.42: the ice at the edge of the pond to peek under - unless a bug
       is right there (NET), or she tapped a flower to pick it */
    var iceAt = (GG.IcePond && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.IcePond.near(P) : null;
    if (iceAt && GG.Critters.catchableNear(P, 34)) iceAt = null;
    if (iceAt && pickable && pickable === GG.Orchard.wanted) iceAt = null;
    if (iceAt) { pickable = null; yardAt = null; }
    /* v1.43: a pine or a bush heavy with snow to brush off - unless a bug is
       right there (NET), or she tapped a flower to pick it */
    var brushAt = (GG.Brush && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Brush.near(P) : null;
    if (brushAt && GG.Critters.catchableNear(P, 34)) brushAt = null;
    if (brushAt && pickable && pickable === GG.Orchard.wanted) brushAt = null;
    if (brushAt) { pickable = null; yardAt = null; }
    /* v1.45: a pine cone to pick up under a pine, or the tree by the house
       to make a feeder for - unless a bug is right there (NET), or she
       tapped a flower to pick it */
    var coneAt = (GG.ConeFeeder && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.ConeFeeder.near(P) : null;
    if (coneAt && GG.Critters.catchableNear(P, 34)) coneAt = null;
    if (coneAt && pickable && pickable === GG.Orchard.wanted) coneAt = null;
    if (coneAt) { pickable = null; yardAt = null; }
    /* v1.46: the owls' pine on a winter night - unless a bug is right there
       (NET), or she tapped a flower to pick it */
    var owlAt = (GG.OwlProwl && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.OwlProwl.near(P) : null;
    if (owlAt && !GG.OwlProwl.listening && GG.Critters.catchableNear(P, 34)) owlAt = null;
    if (owlAt && pickable && pickable === GG.Orchard.wanted) owlAt = null;
    if (owlAt) { pickable = null; yardAt = null; }
    /* v1.47: the sledge at the top of the slope in the Pebble Hills */
    var sledAt = (GG.Sledge && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Sledge.near(P) : null;
    if (sledAt && GG.Critters.catchableNear(P, 34)) sledAt = null;
    if (sledAt && pickable && pickable === GG.Orchard.wanted) sledAt = null;
    if (sledAt) { pickable = null; yardAt = null; }
    /* v1.48: the frozen bird bath in Bird Town */
    var bathAt = (GG.WinterBath && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.WinterBath.near(P) : null;
    if (bathAt && GG.Critters.catchableNear(P, 34)) bathAt = null;
    if (bathAt && pickable && pickable === GG.Orchard.wanted) bathAt = null;
    if (bathAt) { pickable = null; yardAt = null; }
    /* v1.49: the snow board and measuring stick near the house, in winter */
    var depthAt = (GG.SnowDepth && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.SnowDepth.near(P) : null;
    if (depthAt && GG.Critters.catchableNear(P, 34)) depthAt = null;
    if (depthAt && pickable && pickable === GG.Orchard.wanted) depthAt = null;
    if (depthAt) { pickable = null; yardAt = null; }
    /* v1.50: a hole in the deep snow, down to the tunnels */
    var holeAt = (GG.UnderSnow && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.UnderSnow.near(P) : null;
    if (holeAt && GG.Critters.catchableNear(P, 34)) holeAt = null;
    if (holeAt && pickable && pickable === GG.Orchard.wanted) holeAt = null;
    if (holeAt) { pickable = null; yardAt = null; }
    /* v1.53: the noon shadow stick */
    var shadowAt = (GG.Shadow && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Shadow.near(P) : null;
    if (shadowAt && GG.Critters.catchableNear(P, 34)) shadowAt = null;
    if (shadowAt && pickable && pickable === GG.Orchard.wanted) shadowAt = null;
    if (shadowAt) { pickable = null; yardAt = null; }
    /* v1.54: an old nest up in a tree, in winter */
    var nestAt = (GG.Nests && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Nests.near(P) : null;
    if (nestAt && GG.Critters.catchableNear(P, 34)) nestAt = null;
    if (nestAt && pickable && pickable === GG.Orchard.wanted) nestAt = null;
    if (nestAt) { pickable = null; yardAt = null; }
    /* v1.56: the seed tower */
    var towerAt = (GG.SeedTower && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.SeedTower.near(P) : null;
    if (towerAt && GG.Critters.catchableNear(P, 34)) towerAt = null;
    if (towerAt && pickable && pickable === GG.Orchard.wanted) towerAt = null;
    if (towerAt) { pickable = null; yardAt = null; }
    /* v1.57: the rings on an old stump */
    var ringAt = (GG.Rings && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Rings.near(P) : null;
    if (ringAt && ringAt !== GG.Rings.tapped && GG.Critters.catchableNear(P, 34)) ringAt = null;
    if (ringAt && pickable && pickable === GG.Orchard.wanted) ringAt = null;
    if (ringAt) { pickable = null; yardAt = null; }
    /* v1.58: the winter plans board near the house */
    var winterAt = (GG.WinterPlans && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.WinterPlans.near(P) : null;
    if (winterAt && GG.Critters.catchableNear(P, 34)) winterAt = null;
    if (winterAt && pickable && pickable === GG.Orchard.wanted) winterAt = null;
    if (winterAt) { pickable = null; yardAt = null; }
    /* v1.59: the trail camera near the house */
    var camAt = (GG.TrailCam && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.TrailCam.near(P) : null;
    if (camAt && GG.Critters.catchableNear(P, 34)) camAt = null;
    if (camAt && pickable && pickable === GG.Orchard.wanted) camAt = null;
    if (camAt) { pickable = null; yardAt = null; }
    /* v1.60: owl pellets under last night's owl pine */
    var pelAt = (GG.Pellets && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Pellets.near(P) : null;
    if (pelAt && GG.Critters.catchableNear(P, 34)) pelAt = null;
    if (pelAt && pickable && pickable === GG.Orchard.wanted) pelAt = null;
    if (pelAt) { pickable = null; yardAt = null; }
    var lichAt = (GG.Lichens && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Lichens.near(P) : null;
    if (lichAt && GG.Critters.catchableNear(P, 34)) lichAt = null;
    if (lichAt && pickable && pickable === GG.Orchard.wanted) lichAt = null;
    if (lichAt) { pickable = null; yardAt = null; }
    var evgAt = (GG.Evergreens && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Evergreens.near(P) : null;
    if (evgAt && GG.Critters.catchableNear(P, 34)) evgAt = null;
    if (evgAt && pickable && pickable === GG.Orchard.wanted) evgAt = null;
    if (evgAt) { pickable = null; yardAt = null; }
    var cloudAt = (GG.Clouds && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Clouds.near(P) : null;
    if (cloudAt && GG.Critters.catchableNear(P, 34)) cloudAt = null;
    if (cloudAt && pickable && pickable === GG.Orchard.wanted) cloudAt = null;
    if (cloudAt) { pickable = null; yardAt = null; }
    var gallAt = (GG.Galls && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Galls.near(P) : null;
    if (gallAt && GG.Critters.catchableNear(P, 34)) gallAt = null;
    if (gallAt && pickable && pickable === GG.Orchard.wanted) gallAt = null;
    if (gallAt) { pickable = null; yardAt = null; }
    var featherAt = (GG.Feathers && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Feathers.near(P) : null;
    if (featherAt && GG.Critters.catchableNear(P, 34)) featherAt = null;
    if (featherAt && pickable && pickable === GG.Orchard.wanted) featherAt = null;
    if (featherAt) { pickable = null; yardAt = null; }
    var artAt = (GG.IceArt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.IceArt.near(P) : null;
    if (artAt && GG.Critters.catchableNear(P, 34)) artAt = null;
    if (artAt && pickable && pickable === GG.Orchard.wanted) artAt = null;
    if (artAt) { pickable = null; yardAt = null; }
    var stashAt = (GG.Stash && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Stash.near(P) : null;
    if (stashAt && GG.Critters.catchableNear(P, 34)) stashAt = null;
    if (stashAt && pickable && pickable === GG.Orchard.wanted) stashAt = null;
    if (stashAt) { pickable = null; yardAt = null; }
    var compAt = (GG.Compost && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Compost.near(P) : null;
    if (compAt && GG.Critters.catchableNear(P, 34)) compAt = null;
    if (compAt && pickable && pickable === GG.Orchard.wanted) compAt = null;
    if (compAt) { pickable = null; yardAt = null; }
    var beakAt = (GG.Beaks && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Beaks.near(P) : null;
    if (beakAt && GG.Critters.catchableNear(P, 34)) beakAt = null;
    if (beakAt && pickable && pickable === GG.Orchard.wanted) beakAt = null;
    if (beakAt) { pickable = null; yardAt = null; }
    var barkAt = (GG.Bark && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Bark.near(P) : null;
    if (barkAt && GG.Critters.catchableNear(P, 34)) barkAt = null;
    if (barkAt && pickable && pickable === GG.Orchard.wanted) barkAt = null;
    if (barkAt) { pickable = null; yardAt = null; }
    var sockAt = (GG.Socks && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Socks.near(P) : null;
    if (sockAt && GG.Critters.catchableNear(P, 34)) sockAt = null;
    if (sockAt && pickable && pickable === GG.Orchard.wanted) sockAt = null;
    if (sockAt) { pickable = null; yardAt = null; }
    var windAt = (GG.Wind && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Wind.near(P) : null;
    if (windAt && GG.Critters.catchableNear(P, 34)) windAt = null;
    if (windAt && pickable && pickable === GG.Orchard.wanted) windAt = null;
    if (windAt) { pickable = null; yardAt = null; }
    var mossAt = (GG.Moss && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Moss.near(P) : null;
    if (mossAt && GG.Critters.catchableNear(P, 34)) mossAt = null;
    if (mossAt && pickable && pickable === GG.Orchard.wanted) mossAt = null;
    if (mossAt) { pickable = null; yardAt = null; }
    var beanAt = (GG.Bean && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Bean.near(P) : null;
    if (beanAt && GG.Critters.catchableNear(P, 34)) beanAt = null;
    if (beanAt && pickable && pickable === GG.Orchard.wanted) beanAt = null;
    if (beanAt) { pickable = null; yardAt = null; }
    var bottleAt = (GG.Bottle && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Bottle.near(P) : null;
    if (bottleAt && GG.Critters.catchableNear(P, 34)) bottleAt = null;
    if (bottleAt && pickable && pickable === GG.Orchard.wanted) bottleAt = null;
    if (bottleAt) { pickable = null; yardAt = null; }
    var prismAt = (GG.Prism && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Prism.near(P) : null;
    if (prismAt && GG.Critters.catchableNear(P, 34)) prismAt = null;
    if (prismAt && pickable && pickable === GG.Orchard.wanted) prismAt = null;
    if (prismAt) { pickable = null; yardAt = null; }
    var compassAt = (GG.Compass && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Compass.near(P) : null;
    if (compassAt && GG.Critters.catchableNear(P, 34)) compassAt = null;
    if (compassAt && pickable && pickable === GG.Orchard.wanted) compassAt = null;
    if (compassAt) { pickable = null; yardAt = null; }
    var bandAt = (GG.Band && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Band.near(P) : null;
    if (bandAt && GG.Critters.catchableNear(P, 34)) bandAt = null;
    if (bandAt && pickable && pickable === GG.Orchard.wanted) bandAt = null;
    if (bandAt) { pickable = null; yardAt = null; }
    var choiceAt = (GG.Choice && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Choice.near(P) : null;
    if (choiceAt && GG.Critters.catchableNear(P, 34)) choiceAt = null;
    if (choiceAt && pickable && pickable === GG.Orchard.wanted) choiceAt = null;
    if (choiceAt) { pickable = null; yardAt = null; }
    var sporeAt = (GG.Spores && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Spores.near(P) : null;
    if (sporeAt && GG.Critters.catchableNear(P, 34)) sporeAt = null;
    if (sporeAt && pickable && pickable === GG.Orchard.wanted) sporeAt = null;
    if (sporeAt) { pickable = null; yardAt = null; }
    var soilAt = (GG.Soil && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Soil.near(P) : null;
    if (soilAt && GG.Critters.catchableNear(P, 34)) soilAt = null;
    if (soilAt && pickable && pickable === GG.Orchard.wanted) soilAt = null;
    if (soilAt) { pickable = null; yardAt = null; }
    var meltAt = (GG.Melt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Melt.near(P) : null;
    if (meltAt && GG.Critters.catchableNear(P, 34)) meltAt = null;
    if (meltAt && pickable && pickable === GG.Orchard.wanted) meltAt = null;
    if (meltAt) { pickable = null; yardAt = null; }
    var glovAt = (GG.Blubber && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Blubber.near(P) : null;
    if (glovAt && GG.Critters.catchableNear(P, 34)) glovAt = null;
    if (glovAt && pickable && pickable === GG.Orchard.wanted) glovAt = null;
    if (glovAt) { pickable = null; yardAt = null; }
    var cabAt = (GG.Cabbage && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Cabbage.near(P) : null;
    if (cabAt && GG.Critters.catchableNear(P, 34)) cabAt = null;
    if (cabAt && pickable && pickable === GG.Orchard.wanted) cabAt = null;
    if (cabAt) { pickable = null; yardAt = null; }
    var layAt = (GG.Layers && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Layers.near(P) : null;
    if (layAt && GG.Critters.catchableNear(P, 34)) layAt = null;
    if (layAt && pickable && pickable === GG.Orchard.wanted) layAt = null;
    if (layAt) { pickable = null; yardAt = null; }
    var balAt = (GG.Balloon && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Balloon.near(P) : null;
    if (balAt && GG.Critters.catchableNear(P, 34)) balAt = null;
    if (balAt && pickable && pickable === GG.Orchard.wanted) balAt = null;
    if (balAt) { pickable = null; yardAt = null; }
    var pendAt = (GG.Pendulum && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Pendulum.near(P) : null;
    if (pendAt && GG.Critters.catchableNear(P, 34)) pendAt = null;
    if (pendAt && pickable && pickable === GG.Orchard.wanted) pendAt = null;
    if (pendAt) { pickable = null; yardAt = null; }
    var heliAt = (GG.Heli && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Heli.near(P) : null;
    if (heliAt && GG.Critters.catchableNear(P, 34)) heliAt = null;
    if (heliAt && pickable && pickable === GG.Orchard.wanted) heliAt = null;
    if (heliAt) { pickable = null; yardAt = null; }
    var teleAt = (GG.Tele && !heliAt && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Tele.near(P) : null;
    if (teleAt && GG.Critters.catchableNear(P, 34)) teleAt = null;
    if (teleAt && pickable && pickable === GG.Orchard.wanted) teleAt = null;
    if (teleAt) { pickable = null; yardAt = null; }
    var tubAt = (GG.Tub && !teleAt && !heliAt && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Tub.near(P) : null;
    if (tubAt && GG.Critters.catchableNear(P, 34)) tubAt = null;
    if (tubAt && pickable && pickable === GG.Orchard.wanted) tubAt = null;
    if (tubAt) { pickable = null; yardAt = null; }
    var pepAt = (GG.Pepper && !tubAt && !teleAt && !heliAt && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Pepper.near(P) : null;
    if (pepAt && GG.Critters.catchableNear(P, 34)) pepAt = null;
    if (pepAt && pickable && pickable === GG.Orchard.wanted) pepAt = null;
    if (pepAt) { pickable = null; yardAt = null; }
    var crAt = (GG.Chroma && !pepAt && !tubAt && !teleAt && !heliAt && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Chroma.near(P) : null;
    if (crAt && GG.Critters.catchableNear(P, 34)) crAt = null;
    if (crAt && pickable && pickable === GG.Orchard.wanted) crAt = null;
    if (crAt) { pickable = null; yardAt = null; }
    var rpAt = (GG.Ramp && !crAt && !pepAt && !tubAt && !teleAt && !heliAt && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Ramp.near(P) : null;
    if (rpAt && GG.Critters.catchableNear(P, 34)) rpAt = null;
    if (rpAt && pickable && pickable === GG.Orchard.wanted) rpAt = null;
    if (rpAt) { pickable = null; yardAt = null; }
    var btAt = (GG.Bulb && !rpAt && !crAt && !pepAt && !tubAt && !teleAt && !heliAt && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Bulb.near(P) : null;
    if (btAt && GG.Critters.catchableNear(P, 34)) btAt = null;
    if (btAt && pickable && pickable === GG.Orchard.wanted) btAt = null;
    if (btAt) { pickable = null; yardAt = null; }
    var dvAt = (GG.Dissolve && !btAt && !rpAt && !crAt && !pepAt && !tubAt && !teleAt && !heliAt && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Dissolve.near(P) : null;
    if (dvAt && GG.Critters.catchableNear(P, 34)) dvAt = null;
    if (dvAt && pickable && pickable === GG.Orchard.wanted) dvAt = null;
    if (dvAt) { pickable = null; yardAt = null; }
    var mgAt = (GG.Magnet && !dvAt && !btAt && !rpAt && !crAt && !pepAt && !tubAt && !teleAt && !heliAt && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Magnet.near(P) : null;
    if (mgAt && GG.Critters.catchableNear(P, 34)) mgAt = null;
    if (mgAt && pickable && pickable === GG.Orchard.wanted) mgAt = null;
    if (mgAt) { pickable = null; yardAt = null; }
    var soakAt = (GG.Soak && !mgAt && !dvAt && !btAt && !rpAt && !crAt && !pepAt && !tubAt && !teleAt && !heliAt && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Soak.near(P) : null;
    if (soakAt && GG.Critters.catchableNear(P, 34)) soakAt = null;
    if (soakAt && pickable && pickable === GG.Orchard.wanted) soakAt = null;
    if (soakAt) { pickable = null; yardAt = null; }
    var torchAt = (GG.Torch && !soakAt && !mgAt && !dvAt && !btAt && !rpAt && !crAt && !pepAt && !tubAt && !teleAt && !heliAt && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Torch.near(P) : null;
    if (torchAt && GG.Critters.catchableNear(P, 34)) torchAt = null;
    if (torchAt && pickable && pickable === GG.Orchard.wanted) torchAt = null;
    if (torchAt) { pickable = null; yardAt = null; }
    var mirrorAt = (GG.Mirror && !torchAt && !soakAt && !mgAt && !dvAt && !btAt && !rpAt && !crAt && !pepAt && !tubAt && !teleAt && !heliAt && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Mirror.near(P) : null;
    if (mirrorAt && GG.Critters.catchableNear(P, 34)) mirrorAt = null;
    if (mirrorAt && pickable && pickable === GG.Orchard.wanted) mirrorAt = null;
    if (mirrorAt) { pickable = null; yardAt = null; }
    var partsAt = (GG.Parts && !mirrorAt && !torchAt && !soakAt && !mgAt && !dvAt && !btAt && !rpAt && !crAt && !pepAt && !tubAt && !teleAt && !heliAt && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Parts.near(P) : null;
    if (partsAt && GG.Critters.catchableNear(P, 34)) partsAt = null;
    if (partsAt && pickable && pickable === GG.Orchard.wanted) partsAt = null;
    if (partsAt) { pickable = null; yardAt = null; }
    var mkAt = (GG.BugKey && !partsAt && !mirrorAt && !torchAt && !soakAt && !mgAt && !dvAt && !btAt && !rpAt && !crAt && !pepAt && !tubAt && !teleAt && !heliAt && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.BugKey.near(P) : null;
    if (mkAt && GG.Critters.catchableNear(P, 34)) mkAt = null;
    if (mkAt && pickable && pickable === GG.Orchard.wanted) mkAt = null;
    if (mkAt) { pickable = null; yardAt = null; }
    var srAt = (GG.ShapeRace && !mkAt && !partsAt && !mirrorAt && !torchAt && !soakAt && !mgAt && !dvAt && !btAt && !rpAt && !crAt && !pepAt && !tubAt && !teleAt && !heliAt && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.ShapeRace.near(P) : null;
    if (srAt && GG.Critters.catchableNear(P, 34)) srAt = null;
    if (srAt && pickable && pickable === GG.Orchard.wanted) srAt = null;
    if (srAt) { pickable = null; yardAt = null; }
    var sgAt = (GG.States && !srAt && !mkAt && !partsAt && !mirrorAt && !torchAt && !soakAt && !mgAt && !dvAt && !btAt && !rpAt && !crAt && !pepAt && !tubAt && !teleAt && !heliAt && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.States.near(P) : null;
    if (sgAt && GG.Critters.catchableNear(P, 34)) sgAt = null;
    if (sgAt && pickable && pickable === GG.Orchard.wanted) sgAt = null;
    if (sgAt) { pickable = null; yardAt = null; }
    var cdAt = (GG.Circuits && !sgAt && !srAt && !mkAt && !partsAt && !mirrorAt && !torchAt && !soakAt && !mgAt && !dvAt && !btAt && !rpAt && !crAt && !pepAt && !tubAt && !teleAt && !heliAt && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Circuits.near(P) : null;
    if (cdAt && GG.Critters.catchableNear(P, 34)) cdAt = null;
    if (cdAt && pickable && pickable === GG.Orchard.wanted) cdAt = null;
    if (cdAt) { pickable = null; yardAt = null; }
    var lvAt = (GG.Lever && !cdAt && !sgAt && !srAt && !mkAt && !partsAt && !mirrorAt && !torchAt && !soakAt && !mgAt && !dvAt && !btAt && !rpAt && !crAt && !pepAt && !tubAt && !teleAt && !heliAt && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Lever.near(P) : null;
    if (lvAt && GG.Critters.catchableNear(P, 34)) lvAt = null;
    if (lvAt && pickable && pickable === GG.Orchard.wanted) lvAt = null;
    if (lvAt) { pickable = null; yardAt = null; }
    var grAt = (GG.Gears && !lvAt && !cdAt && !sgAt && !srAt && !mkAt && !partsAt && !mirrorAt && !torchAt && !soakAt && !mgAt && !dvAt && !btAt && !rpAt && !crAt && !pepAt && !tubAt && !teleAt && !heliAt && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Gears.near(P) : null;
    if (grAt && GG.Critters.catchableNear(P, 34)) grAt = null;
    if (grAt && pickable && pickable === GG.Orchard.wanted) grAt = null;
    if (grAt) { pickable = null; yardAt = null; }
    var puAt = (GG.Pulley && !grAt && !lvAt && !cdAt && !sgAt && !srAt && !mkAt && !partsAt && !mirrorAt && !torchAt && !soakAt && !mgAt && !dvAt && !btAt && !rpAt && !crAt && !pepAt && !tubAt && !teleAt && !heliAt && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Pulley.near(P) : null;
    if (puAt && GG.Critters.catchableNear(P, 34)) puAt = null;
    if (puAt && pickable && pickable === GG.Orchard.wanted) puAt = null;
    if (puAt) { pickable = null; yardAt = null; }
    var cnAt = (GG.Changes && !puAt && !grAt && !lvAt && !cdAt && !sgAt && !srAt && !mkAt && !partsAt && !mirrorAt && !torchAt && !soakAt && !mgAt && !dvAt && !btAt && !rpAt && !crAt && !pepAt && !tubAt && !teleAt && !heliAt && !pendAt && !balAt && !layAt && !cabAt && !glovAt && !meltAt && !soilAt && !sporeAt && !choiceAt && !bandAt && !compassAt && !prismAt && !bottleAt && !beanAt && !mossAt && !windAt && !sockAt && !barkAt && !beakAt && !compAt && !stashAt && !artAt && !featherAt && !gallAt && !cloudAt && !evgAt && !lichAt && !pelAt && !camAt && !winterAt && !ringAt && !towerAt && !nestAt && !shadowAt && !holeAt && !depthAt && !bathAt && !sledAt && !owlAt && !coneAt && !brushAt && !iceAt && !feedAt && !driftAt && !leafAt && !rockAt && !tracksAt && !dipAt && !underAt && !hotelAt && !sheetAt && !bedAt && !scope && !board && !fishing && !atDoor && !atCave && !lookAt &&
      !GG.Friends.busy && !GG.Friends.riding) ? GG.Changes.near(P) : null;
    if (cnAt && GG.Critters.catchableNear(P, 34)) cnAt = null;
    if (cnAt && pickable && pickable === GG.Orchard.wanted) cnAt = null;
    if (cnAt) { pickable = null; yardAt = null; }
    lastPickable = pickable;
    var castable = !fishing && !atDoor ? Fi.castTarget(P) : null;
    /* v1.20: fetch at Dog's Paradise */
    if (GG.Fetch) GG.Fetch.update(dt, P);
    var fetchable = !fishing && !castable && !atDoor && GG.Fetch ? GG.Fetch.offer(P) : false;
    var lensable = !fishing && !castable && !fetchable && !atDoor && !GG.Friends.busy && GG.Flakes ? GG.Flakes.ready() : false;   // v1.36
    var angelable = !fishing && !castable && !fetchable && !lensable && !atDoor && !GG.Friends.busy && !GG.Friends.riding && GG.Snow ? GG.Snow.angelReady(P) : false;   // v1.38
    updateFishButton(fishing, !!castable, fetchable, lensable, angelable);
    var friendly = updateFriendButton(P);
    if (fishing) friendly = null;

    /* while the line is out, a tap anywhere on the water is the catch tap,
       rather than a walk that pulls the line in */
    if (fishing && tap) { GG.Input.clearTarget(); GG.Input.action2Pressed = true; }
    if (sceneLock > 0) { sceneLock -= dt; GG.Input.actionPressed = false; }

    if (GG.Input.action3Pressed) {
      if (!GG.Friends.busy && friendly) GG.Friends.begin(P);
    } else if (GG.Input.action2Pressed || (fishing && GG.Input.actionPressed)) {
      if (fishing) Fi.tap();
      else if (castable) Fi.cast(P);
      else if (fetchable) { GG.Input.clearTarget(); GG.Fetch.throwBall(P); }
      else if (lensable) GG.Flakes.catchOne();   // v1.36: a snowflake on her mitten
      else if (angelable) GG.Snow.makeAngel(P);   // v1.38: a snow angel
    } else if (GG.Input.actionPressed) {
      if (atDoor) { enterHouse(); return; }
      if (atCave) {
        if (brush && !brush.used) {
          GG.UI.toast('Wipe your boots on the brush first \u2014 it is just down the path.', 2600);
          return;
        }
        enterCave(); return;
      }
      if (lookAt) { lookAtCreature(lookAt); return; }
      if (scope) { useTelescope(scope); return; }
      if (board) { wantScope = null; GG.Input.clearTarget(); GG.Sfx.click(); GG.Favours.open(); return; }
      if (bedAt) { GG.Beds.act(bedAt); return; }
      if (sheetAt) { GG.MothSheet.act(); return; }
      if (hotelAt) { GG.Hotel.act(); return; }
      if (underAt) { GG.Under.act(underAt); return; }
      if (dipAt) { GG.Dip.act(); return; }
      if (tracksAt) { GG.Tracks.act(tracksAt); return; }
      if (rockAt) { GG.Rocks.act(rockAt); return; }
      if (leafAt) { GG.Leaves.act(leafAt); return; }
      if (driftAt) { GG.Snow.act(driftAt); return; }
      if (feedAt) { GG.FeederWatch.act(feedAt); return; }
      if (iceAt) { GG.IcePond.act(iceAt); return; }
      if (brushAt) { GG.Brush.act(brushAt); return; }
      if (coneAt) { GG.ConeFeeder.act(coneAt); return; }
      if (owlAt) { GG.OwlProwl.act(owlAt); return; }
      if (sledAt) { GG.Sledge.act(sledAt); return; }
      if (bathAt) { GG.WinterBath.act(bathAt); return; }
      if (depthAt) { GG.SnowDepth.act(depthAt); return; }
      if (holeAt) { GG.UnderSnow.act(holeAt); return; }
      if (shadowAt) { GG.Shadow.act(shadowAt); return; }
      if (nestAt) { GG.Nests.act(nestAt); return; }
      if (towerAt) { GG.SeedTower.act(towerAt); return; }
      if (ringAt) { GG.Rings.act(ringAt); return; }
      if (winterAt) { GG.WinterPlans.act(winterAt); return; }
      if (camAt) { GG.TrailCam.act(camAt); return; }
      if (pelAt) { GG.Pellets.act(pelAt); return; }
      if (lichAt) { GG.Lichens.act(lichAt); return; }
      if (evgAt) { GG.Evergreens.act(evgAt); return; }
      if (cloudAt) { GG.Clouds.act(cloudAt); return; }
      if (gallAt) { GG.Galls.act(gallAt); return; }
      if (featherAt) { GG.Feathers.act(featherAt); return; }
      if (artAt) { GG.IceArt.act(artAt); return; }
      if (stashAt) { GG.Stash.act(stashAt); return; }
      if (compAt) { GG.Compost.act(compAt); return; }
      if (beakAt) { GG.Beaks.act(beakAt); return; }
      if (barkAt) { GG.Bark.act(barkAt); return; }
      if (sockAt) { GG.Socks.act(sockAt); return; }
      if (windAt) { GG.Wind.act(windAt); return; }
      if (mossAt) { GG.Moss.act(mossAt); return; }
      if (beanAt) { GG.Bean.act(beanAt); return; }
      if (bottleAt) { GG.Bottle.act(bottleAt); return; }
      if (prismAt) { GG.Prism.act(prismAt); return; }
      if (compassAt) { GG.Compass.act(compassAt); return; }
      if (bandAt) { GG.Band.act(bandAt); return; }
      if (choiceAt) { GG.Choice.act(choiceAt); return; }
      if (sporeAt) { GG.Spores.act(sporeAt); return; }
      if (soilAt) { GG.Soil.act(soilAt); return; }
      if (meltAt) { GG.Melt.act(meltAt); return; }
      if (glovAt) { GG.Blubber.act(glovAt); return; }
      if (cabAt) { GG.Cabbage.act(cabAt); return; }
      if (layAt) { GG.Layers.act(layAt); return; }
      if (balAt) { GG.Balloon.act(balAt); return; }
      if (pendAt) { GG.Pendulum.act(pendAt); return; }
      if (heliAt) { GG.Heli.act(heliAt); return; }
      if (teleAt) { GG.Tele.act(teleAt); return; }
      if (tubAt) { GG.Tub.act(tubAt); return; }
      if (pepAt) { GG.Pepper.act(pepAt); return; }
      if (crAt) { GG.Chroma.act(crAt); return; }
      if (rpAt) { GG.Ramp.act(rpAt); return; }
      if (btAt) { GG.Bulb.act(btAt); return; }
      if (dvAt) { GG.Dissolve.act(dvAt); return; }
      if (mgAt) { GG.Magnet.act(mgAt); return; }
      if (soakAt) { GG.Soak.act(soakAt); return; }
      if (torchAt) { GG.Torch.act(torchAt); return; }
      if (mirrorAt) { GG.Mirror.act(mirrorAt); return; }
      if (partsAt) { GG.Parts.act(partsAt); return; }
      if (mkAt) { GG.BugKey.act(mkAt); return; }
      if (srAt) { GG.ShapeRace.act(srAt); return; }
      if (sgAt) { GG.States.act(sgAt); return; }
      if (cdAt) { GG.Circuits.act(cdAt); return; }
      if (lvAt) { GG.Lever.act(lvAt); return; }
      if (grAt) { GG.Gears.act(grAt); return; }
      if (puAt) { GG.Pulley.act(puAt); return; }
      if (cnAt) { GG.Changes.act(cnAt); return; }
      if (yardAt) { visitYard(yardAt); return; }
      if (pickable) { pickFruit(pickable); return; }
      if (GG.Friends.busy) GG.UI.toast('Keep still — no net for this one', 1800);
      else if (GG.Friends.riding) GG.UI.toast('Not from up here — get down first', 1800);
      else if (P.startSwing()) { swingChecked = false; swingPeak = null; }
    }
    if (P.swinging() && !swingChecked) {
      var pr = P.swingProgress();
      if (pr > 0.16 && pr < 0.8) {
        var got = GG.Critters.tryCatch(P);
        if (got) { swingChecked = true; onCatch(got); }
        /* where the net reached furthest, for judging what she swung at */
        if (!swingPeak && pr >= 0.3) swingPeak = P.netPoint();
      }
      if (pr >= 0.8) { swingChecked = true; onSwingMiss(P, swingPeak || P.netPoint()); }
    }

    var fishResult = Fi.update(dt, P);
    if (fishResult) onFishResult(fishResult);

    GG.Critters.update(dt, P);

    var stung = GG.Critters.checkSting(P);
    if (stung) onSting(stung);
    if (hurtFlash > 0) hurtFlash -= dt;
    updateRain(dt);

    cam.x = GG.clamp(P.x - GG.view.w / 2, 0, W.W - GG.view.w);
    cam.y = GG.clamp(P.y - GG.view.h / 2 - 12, 0, W.H - GG.view.h);
    if (W.W < GG.view.w) cam.x = (W.W - GG.view.w) / 2;
    if (W.H < GG.view.h) cam.y = (W.H - GG.view.h) / 2;

    /* The door and the lava tube both get a proper button - v1.15, Guin:
       "Button for enrty". The cave's label used to be set and then written
       straight over by NET a few lines later, every frame. */
    var caveReady = atCave && !(brush && !brush.used);
    GG.UI.prompt(atDoor ? 'Tap to go inside'
      : (atCave ? (caveReady ? 'Tap to go into the lava tube' : 'Wipe your boots on the brush first')
        : (lookAt ? 'Look \u2014 but this one is not for catching'
          : (scope ? (starsOut() ? 'Tap to look through the telescope' : 'Tap to wait here until the stars come out')
            : (board ? 'Tap to read the Favour Board'
            : (bedAt ? GG.Beds.promptOf(bedAt)
            : (sheetAt ? GG.MothSheet.promptOf()
            : (hotelAt ? GG.Hotel.promptOf()
            : (underAt ? GG.Under.promptOf(underAt)
            : (dipAt ? GG.Dip.promptOf()
            : (tracksAt ? GG.Tracks.promptOf(tracksAt)
            : (rockAt ? GG.Rocks.promptOf(rockAt)
            : (leafAt ? GG.Leaves.promptOf(leafAt)
            : (driftAt ? GG.Snow.promptOf(driftAt)
            : (feedAt ? GG.FeederWatch.promptOf()
            : (iceAt ? GG.IcePond.promptOf()
            : (brushAt ? GG.Brush.promptOf(brushAt)
            : (coneAt ? GG.ConeFeeder.promptOf(coneAt)
            : (owlAt ? GG.OwlProwl.promptOf()
            : (sledAt ? GG.Sledge.promptOf()
            : (bathAt ? GG.WinterBath.promptOf()
            : (depthAt ? GG.SnowDepth.promptOf()
            : (holeAt ? GG.UnderSnow.promptOf()
            : (shadowAt ? GG.Shadow.promptOf()
            : (nestAt ? GG.Nests.promptOf(nestAt)
            : (towerAt ? GG.SeedTower.promptOf()
            : (ringAt ? GG.Rings.promptOf(ringAt)
            : (winterAt ? GG.WinterPlans.promptOf()
            : (camAt ? GG.TrailCam.promptOf()
            : (pelAt ? GG.Pellets.promptOf()
            : (lichAt ? GG.Lichens.promptOf()
            : (evgAt ? GG.Evergreens.promptOf(evgAt)
            : (cloudAt ? GG.Clouds.promptOf()
            : (gallAt ? GG.Galls.promptOf()
            : (featherAt ? GG.Feathers.promptOf()
            : (artAt ? GG.IceArt.promptOf()
            : (stashAt ? GG.Stash.promptOf()
            : (compAt ? GG.Compost.promptOf()
            : (beakAt ? GG.Beaks.promptOf()
            : (barkAt ? GG.Bark.promptOf()
            : (sockAt ? GG.Socks.promptOf()
            : (windAt ? GG.Wind.promptOf()
            : (mossAt ? GG.Moss.promptOf()
            : (beanAt ? GG.Bean.promptOf()
            : (bottleAt ? GG.Bottle.promptOf()
            : (prismAt ? GG.Prism.promptOf()
            : (compassAt ? GG.Compass.promptOf()
            : (bandAt ? GG.Band.promptOf()
            : (choiceAt ? GG.Choice.promptOf()
            : (sporeAt ? GG.Spores.promptOf()
            : (soilAt ? GG.Soil.promptOf()
            : (meltAt ? GG.Melt.promptOf()
            : (glovAt ? GG.Blubber.promptOf()
            : (cabAt ? GG.Cabbage.promptOf()
            : (layAt ? GG.Layers.promptOf()
            : (balAt ? GG.Balloon.promptOf()
            : (pendAt ? GG.Pendulum.promptOf()
            : (heliAt ? GG.Heli.promptOf()
            : (teleAt ? GG.Tele.promptOf()
            : (tubAt ? GG.Tub.promptOf()
            : (pepAt ? GG.Pepper.promptOf()
            : (crAt ? GG.Chroma.promptOf()
            : (rpAt ? GG.Ramp.promptOf()
            : (btAt ? GG.Bulb.promptOf()
            : (dvAt ? GG.Dissolve.promptOf()
            : (mgAt ? GG.Magnet.promptOf()
            : (soakAt ? GG.Soak.promptOf()
            : (torchAt ? GG.Torch.promptOf()
            : (mirrorAt ? GG.Mirror.promptOf()
            : (partsAt ? GG.Parts.promptOf()
            : (mkAt ? GG.BugKey.promptOf()
            : (srAt ? GG.ShapeRace.promptOf()
            : (sgAt ? GG.States.promptOf()
            : (cdAt ? GG.Circuits.promptOf()
            : (lvAt ? GG.Lever.promptOf()
            : (grAt ? GG.Gears.promptOf()
            : (puAt ? GG.Pulley.promptOf()
            : (cnAt ? GG.Changes.promptOf()
            : (yardAt ? GG.Yard.promptOf(yardAt)
              : (pickable ? pickPrompt(pickable) : null))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))));
    if (P.stun > 0) setActionLabel('OUCH', 'dizzy');
    else if (GG.Friends.busy) setActionLabel('\u2014', 'keep still');
    else if (GG.Friends.riding) setActionLabel('\u2014', 'riding');
    else if (fishing) setActionLabel('\u2014', 'fishing');
    else if (atDoor) setActionLabel('GO IN', 'door');
    else if (atCave) setActionLabel(caveReady ? 'GO IN' : 'BOOTS', caveReady ? 'lava tube' : 'brush first');
    else if (lookAt) setActionLabel('LOOK', 'don\u2019t catch');
    else if (scope) setActionLabel('STARS', starsOut() ? 'look up' : 'wait for dark');
    else if (board) setActionLabel('READ', GG.Favours.left() ? 'favours' : 'all done');
    else if (bedAt) { var bl = GG.Beds.labelOf(bedAt); setActionLabel(bl[0], bl[1]); }
    else if (sheetAt) { var ml = GG.MothSheet.labelOf(); setActionLabel(ml[0], ml[1]); }
    else if (hotelAt) { var hl = GG.Hotel.labelOf(); setActionLabel(hl[0], hl[1]); }
    else if (underAt) { var ul = GG.Under.labelOf(underAt); setActionLabel(ul[0], ul[1]); }
    else if (dipAt) { var dl = GG.Dip.labelOf(); setActionLabel(dl[0], dl[1]); }
    else if (tracksAt) { var tl = GG.Tracks.labelOf(); setActionLabel(tl[0], tl[1]); }
    else if (rockAt) { var rl = GG.Rocks.labelOf(); setActionLabel(rl[0], rl[1]); }
    else if (leafAt) { var ll = GG.Leaves.labelOf(leafAt); setActionLabel(ll[0], ll[1]); }
    else if (driftAt) { var sl = GG.Snow.labelOf(driftAt); setActionLabel(sl[0], sl[1]); }
    else if (feedAt) { var fl = GG.FeederWatch.labelOf(); setActionLabel(fl[0], fl[1]); }
    else if (iceAt) { var il = GG.IcePond.labelOf(); setActionLabel(il[0], il[1]); }
    else if (brushAt) { var brl = GG.Brush.labelOf(); setActionLabel(brl[0], brl[1]); }
    else if (coneAt) { var cfl = GG.ConeFeeder.labelOf(coneAt); setActionLabel(cfl[0], cfl[1]); }
    else if (owlAt) { var owl = GG.OwlProwl.labelOf(); setActionLabel(owl[0], owl[1]); }
    else if (sledAt) { var sll = GG.Sledge.labelOf(); setActionLabel(sll[0], sll[1]); }
    else if (bathAt) { var wbl = GG.WinterBath.labelOf(); setActionLabel(wbl[0], wbl[1]); }
    else if (depthAt) { var sdl = GG.SnowDepth.labelOf(); setActionLabel(sdl[0], sdl[1]); }
    else if (holeAt) { var usl = GG.UnderSnow.labelOf(); setActionLabel(usl[0], usl[1]); }
    else if (shadowAt) { var ssl = GG.Shadow.labelOf(); setActionLabel(ssl[0], ssl[1]); }
    else if (nestAt) { var nsl = GG.Nests.labelOf(); setActionLabel(nsl[0], nsl[1]); }
    else if (towerAt) { var stl = GG.SeedTower.labelOf(); setActionLabel(stl[0], stl[1]); }
    else if (ringAt) { var rgl = GG.Rings.labelOf(); setActionLabel(rgl[0], rgl[1]); }
    else if (winterAt) { var wpl = GG.WinterPlans.labelOf(); setActionLabel(wpl[0], wpl[1]); }
    else if (camAt) { var tcl = GG.TrailCam.labelOf(); setActionLabel(tcl[0], tcl[1]); }
    else if (pelAt) { var opl = GG.Pellets.labelOf(); setActionLabel(opl[0], opl[1]); }
    else if (lichAt) { var lcl = GG.Lichens.labelOf(); setActionLabel(lcl[0], lcl[1]); }
    else if (evgAt) { var evl = GG.Evergreens.labelOf(evgAt); setActionLabel(evl[0], evl[1]); }
    else if (cloudAt) { var cll = GG.Clouds.labelOf(); setActionLabel(cll[0], cll[1]); }
    else if (gallAt) { var gll = GG.Galls.labelOf(); setActionLabel(gll[0], gll[1]); }
    else if (featherAt) { var fel = GG.Feathers.labelOf(); setActionLabel(fel[0], fel[1]); }
    else if (artAt) { var ial = GG.IceArt.labelOf(); setActionLabel(ial[0], ial[1]); }
    else if (stashAt) { var sql = GG.Stash.labelOf(); setActionLabel(sql[0], sql[1]); }
    else if (compAt) { var cpl = GG.Compost.labelOf(); setActionLabel(cpl[0], cpl[1]); }
    else if (beakAt) { var bkl = GG.Beaks.labelOf(); setActionLabel(bkl[0], bkl[1]); }
    else if (barkAt) { var bxl = GG.Bark.labelOf(); setActionLabel(bxl[0], bxl[1]); }
    else if (sockAt) { var skl = GG.Socks.labelOf(); setActionLabel(skl[0], skl[1]); }
    else if (windAt) { var wdl = GG.Wind.labelOf(); setActionLabel(wdl[0], wdl[1]); }
    else if (mossAt) { var mol = GG.Moss.labelOf(); setActionLabel(mol[0], mol[1]); }
    else if (beanAt) { var bnl = GG.Bean.labelOf(); setActionLabel(bnl[0], bnl[1]); }
    else if (bottleAt) { var btl = GG.Bottle.labelOf(); setActionLabel(btl[0], btl[1]); }
    else if (prismAt) { var prl = GG.Prism.labelOf(); setActionLabel(prl[0], prl[1]); }
    else if (compassAt) { var cpl = GG.Compass.labelOf(); setActionLabel(cpl[0], cpl[1]); }
    else if (bandAt) { var bbl = GG.Band.labelOf(); setActionLabel(bbl[0], bbl[1]); }
    else if (choiceAt) { var pbl = GG.Choice.labelOf(); setActionLabel(pbl[0], pbl[1]); }
    else if (sporeAt) { var sprl = GG.Spores.labelOf(); setActionLabel(sprl[0], sprl[1]); }
    else if (soilAt) { var sjl = GG.Soil.labelOf(); setActionLabel(sjl[0], sjl[1]); }
    else if (meltAt) { var mrl = GG.Melt.labelOf(); setActionLabel(mrl[0], mrl[1]); }
    else if (glovAt) { var bgl = GG.Blubber.labelOf(); setActionLabel(bgl[0], bgl[1]); }
    else if (cabAt) { var cbl = GG.Cabbage.labelOf(); setActionLabel(cbl[0], cbl[1]); }
    else if (layAt) { var lyl = GG.Layers.labelOf(); setActionLabel(lyl[0], lyl[1]); }
    else if (balAt) { var bll = GG.Balloon.labelOf(); setActionLabel(bll[0], bll[1]); }
    else if (pendAt) { var pdl = GG.Pendulum.labelOf(); setActionLabel(pdl[0], pdl[1]); }
    else if (heliAt) { var hdl = GG.Heli.labelOf(); setActionLabel(hdl[0], hdl[1]); }
    else if (teleAt) { var tpl = GG.Tele.labelOf(); setActionLabel(tpl[0], tpl[1]); }
    else if (tubAt) { var tbl = GG.Tub.labelOf(); setActionLabel(tbl[0], tbl[1]); }
    else if (pepAt) { var ppl = GG.Pepper.labelOf(); setActionLabel(ppl[0], ppl[1]); }
    else if (crAt) { var crl = GG.Chroma.labelOf(); setActionLabel(crl[0], crl[1]); }
    else if (rpAt) { var rpl = GG.Ramp.labelOf(); setActionLabel(rpl[0], rpl[1]); }
    else if (btAt) { var btl = GG.Bulb.labelOf(); setActionLabel(btl[0], btl[1]); }
    else if (dvAt) { var dvl = GG.Dissolve.labelOf(); setActionLabel(dvl[0], dvl[1]); }
    else if (mgAt) { var mgl = GG.Magnet.labelOf(); setActionLabel(mgl[0], mgl[1]); }
    else if (soakAt) { var soakl = GG.Soak.labelOf(); setActionLabel(soakl[0], soakl[1]); }
    else if (torchAt) { var torchl = GG.Torch.labelOf(); setActionLabel(torchl[0], torchl[1]); }
    else if (mirrorAt) { var mirrorl = GG.Mirror.labelOf(); setActionLabel(mirrorl[0], mirrorl[1]); }
    else if (partsAt) { var partsl = GG.Parts.labelOf(); setActionLabel(partsl[0], partsl[1]); }
    else if (mkAt) { var mkl = GG.BugKey.labelOf(); setActionLabel(mkl[0], mkl[1]); }
    else if (srAt) { var srl = GG.ShapeRace.labelOf(); setActionLabel(srl[0], srl[1]); }
    else if (sgAt) { var sgl = GG.States.labelOf(); setActionLabel(sgl[0], sgl[1]); }
    else if (cdAt) { var cdl = GG.Circuits.labelOf(); setActionLabel(cdl[0], cdl[1]); }
    else if (lvAt) { var lvl = GG.Lever.labelOf(); setActionLabel(lvl[0], lvl[1]); }
    else if (grAt) { var grl = GG.Gears.labelOf(); setActionLabel(grl[0], grl[1]); }
    else if (puAt) { var pul = GG.Pulley.labelOf(); setActionLabel(pul[0], pul[1]); }
    else if (cnAt) { var cnl = GG.Changes.labelOf(); setActionLabel(cnl[0], cnl[1]); }
    else if (yardAt) setActionLabel('VISIT', GG.Yard.shortName(yardAt));
    else if (pickable) {
      var pf = GG.FRUIT_BY_ID[pickable.fruit];
      setActionLabel('PICK', pf ? pf.name.toLowerCase() : 'fruit');
    } else setActionLabel('NET', 'tap');
  }

  function drawWorld(t) {
    var W = GG.World, P = GG.Player;
    W.drawGround(ctx, cam, GG.view.w, GG.view.h);
    if (GG.Snow) GG.Snow.drawCover(ctx, cam, GG.view.w, GG.view.h);   // v1.35: snow on the ground
    canvas._vw = GG.view.w;
    W.drawWater(ctx, cam, t, GG.view.w, GG.view.h);
    GG.Fishing.drawShadows(ctx, cam, t);
    if (GG.IcePond) GG.IcePond.draw(ctx, cam, GG.view.w, GG.view.h);   // v1.42: ice at the pond's edge
    if (GG.ConeFeeder) GG.ConeFeeder.drawGround(ctx, cam, GG.view.w, GG.view.h);   // v1.45: pine cones under the pines
    W.drawBridge(ctx, cam, t);
    W.drawProps(ctx, cam, GG.view.w, GG.view.h, t, 'flat');
    if (GG.Sledge) GG.Sledge.drawGround(ctx, cam, GG.view.w, GG.view.h, t);   // v1.47: the sledge waiting at the top of the slope, over the grass
    if (GG.UnderSnow) GG.UnderSnow.drawGround(ctx, cam, GG.view.w, GG.view.h, t);   // v1.50: holes in the deep snow
    if (GG.FX) { GG.FX.update(t, cam, GG.view.w, GG.view.h); GG.FX.drawGround(ctx, cam, t, GG.view.w, GG.view.h); }   // v1.20 art
    if (GG.Polish) GG.Polish.drawGround(ctx, cam);   // v1.23: footstep puffs and ripples
    if (lastPickable && scene === 'world') GG.Orchard.drawTarget(ctx, cam, lastPickable, t);

    // everything that stands up gets sorted so Guin walks behind trees
    var list = W.sortedProps(cam, GG.view.w, GG.view.h);
    var drawables = _drawables;
    var n = 0, i;
    for (i = 0; i < list.length; i++) {
      var e = _pool[n] || (_pool[n] = { y: 0, p: null });
      e.y = list[i].y; e.p = list[i];
      drawables[n++] = e;
    }
    drawables.length = n;
    _playerEntry.y = P.y;
    drawables.push(_playerEntry);
    GG.Friends.collect(drawables, cam);
    if (GG.Yard) GG.Yard.collect(drawables, cam);   // v1.20: the habitats in the yard
    if (GG.Beds) GG.Beds.collect(drawables, cam);   // v1.25: her garden beds
    if (GG.Snow) GG.Snow.collect(drawables, cam);   // v1.35: her snowmen
    if (GG.ConeFeeder) GG.ConeFeeder.collect(drawables, cam);   // v1.45: her pine cone feeders
    if (GG.SnowDepth) GG.SnowDepth.collect(drawables, cam);   // v1.49: the snow board and measuring stick
    if (GG.Shadow) GG.Shadow.collect(drawables, cam);         // v1.53: the noon shadow stick
    if (GG.Nests) GG.Nests.collect(drawables, cam);           // v1.54: old nests in the winter trees
    if (GG.SeedTower) GG.SeedTower.collect(drawables, cam);   // v1.56: the seed tower
    if (GG.WinterPlans) GG.WinterPlans.collect(drawables, cam);   // v1.58: winter plans
    if (GG.TrailCam) GG.TrailCam.collect(drawables, cam);         // v1.59: the trail camera
    if (GG.Pellets) GG.Pellets.collect(drawables, cam);           // v1.60: owl pellets
    if (GG.Lichens) GG.Lichens.collect(drawables, cam);           // v1.61: the lichen stone
    if (GG.Evergreens) GG.Evergreens.collect(drawables, cam);     // v1.62: the evergreen trail's tags
    if (GG.Clouds) GG.Clouds.collect(drawables, cam);             // v1.63: the picnic blanket
    if (GG.Galls) GG.Galls.collect(drawables, cam);               // v1.64: the goldenrod galls
    if (GG.Feathers) GG.Feathers.collect(drawables, cam);         // v1.65: the feather in Bird Town
    if (GG.IceArt) GG.IceArt.collect(drawables, cam);             // v1.66: the ice art table
    if (GG.Stash) GG.Stash.collect(drawables, cam);               // v1.67: the squirrel's stump
    if (GG.Compost) GG.Compost.collect(drawables, cam);           // v1.68: the compost bin
    if (GG.Beaks) GG.Beaks.collect(drawables, cam);           // v1.69: the beak buffet
    if (GG.Bark) GG.Bark.collect(drawables, cam);             // v1.70: bark rubbings
    if (GG.Socks) GG.Socks.collect(drawables, cam);           // v1.71: the sock walk
    if (GG.Wind) GG.Wind.collect(drawables, cam);             // v1.72: the wind watch
    if (GG.Moss) GG.Moss.collect(drawables, cam);             // v1.73: the water bear hunt
    if (GG.Bean) GG.Bean.collect(drawables, cam);             // v1.74: the bean jar
    if (GG.Bottle) GG.Bottle.collect(drawables, cam);         // v1.75: the cone in a bottle
    if (GG.Prism) GG.Prism.collect(drawables, cam);           // v1.76: the rainbow maker
    if (GG.Compass) GG.Compass.collect(drawables, cam);       // v1.77: the leaf compass
    if (GG.Band) GG.Band.collect(drawables, cam);             // v1.78: the bottle band
    if (GG.Choice) GG.Choice.collect(drawables, cam);         // v1.79: the pill bug choice box
    if (GG.Spores) GG.Spores.collect(drawables, cam);         // v1.80: spore prints
    if (GG.Soil) GG.Soil.collect(drawables, cam);         // v1.81: the soil jar
    if (GG.Melt) GG.Melt.collect(drawables, cam);         // v1.82: the ice melt race
    if (GG.Blubber) GG.Blubber.collect(drawables, cam);   // v1.83: the blubber glove
    if (GG.Cabbage) GG.Cabbage.collect(drawables, cam);   // v1.84: the cabbage colour test
    if (GG.Layers) GG.Layers.collect(drawables, cam);   // v1.85: the density tower
    if (GG.Balloon) GG.Balloon.collect(drawables, cam);   // v1.87: the static balloon
    if (GG.Pendulum) GG.Pendulum.collect(drawables, cam);   // v1.88: the pendulum race
    if (GG.Heli) GG.Heli.collect(drawables, cam);   // v1.89: the helicopter drop
    if (GG.Tele) GG.Tele.collect(drawables, cam);   // v1.92: the cup telephone
    if (GG.Tub) GG.Tub.collect(drawables, cam);   // v1.93: the sink or float tub
    if (GG.Pepper) GG.Pepper.collect(drawables, cam);   // v1.94: the pepper dish
    if (GG.Chroma) GG.Chroma.collect(drawables, cam);   // v1.96: the colour detective
    if (GG.Ramp) GG.Ramp.collect(drawables, cam);   // v1.98: the ramp race
    if (GG.Bulb) GG.Bulb.collect(drawables, cam);   // v1.99: the bulb tester
    if (GG.Dissolve) GG.Dissolve.collect(drawables, cam);   // v1.100: will it dissolve?
    if (GG.Magnet) GG.Magnet.collect(drawables, cam);   // v1.101: the magnet test
    if (GG.Soak) GG.Soak.collect(drawables, cam);   // v1.102: the soak test
    if (GG.Torch) GG.Torch.collect(drawables, cam);   // v1.103: the torch test
    if (GG.Mirror) GG.Mirror.collect(drawables, cam);   // v1.104: the mirror puzzle
    if (GG.Parts) GG.Parts.collect(drawables, cam);   // v1.105: parts of a plant
    if (GG.BugKey) GG.BugKey.collect(drawables, cam);   // v1.106: the minibeast key
    if (GG.ShapeRace) GG.ShapeRace.collect(drawables, cam);   // v1.108: the shape race
    if (GG.States) GG.States.collect(drawables, cam);   // v1.109: solid, liquid or gas
    if (GG.Circuits) GG.Circuits.collect(drawables, cam);   // v1.110: the circuit detective
    if (GG.Lever) GG.Lever.collect(drawables, cam);   // v1.111: the lever lift
    if (GG.Gears) GG.Gears.collect(drawables, cam);   // v1.112: the gear train
    if (GG.Pulley) GG.Pulley.collect(drawables, cam);   // v1.113: the pulley lift
    if (GG.Changes) GG.Changes.collect(drawables, cam);   // v1.114: can it change back?
    drawables.sort(byY);
    var seen = false, hidden = false, ply = P.y - GG.Friends.rideLift();
    for (var j = 0; j < drawables.length; j++) {
      var d = drawables[j];
      if (d.player) {
        seen = true;
        P.draw(ctx, P.x - cam.x, ply - cam.y, t);
      } else if (d.friend) {
        GG.Friends.drawEntry(ctx, d, cam, t);
      } else if (d.yard) {
        GG.YardArt.drawEntry(ctx, d, cam, t);
      } else if (d.bed) {
        GG.Beds.drawEntry(ctx, d, cam, t);
      } else if (d.snowman) {
        GG.Snow.drawEntry(ctx, d, cam);
      } else if (d.cone) {
        GG.ConeFeeder.drawEntry(ctx, d, cam, t);
      } else if (d.sdepth) {
        GG.SnowDepth.drawEntry(ctx, d, cam);
      } else if (d.shadowStick) {
        GG.Shadow.drawEntry(ctx, d, cam);
      } else if (d.seedTower) {
        GG.SeedTower.drawEntry(ctx, d, cam, t);
      } else if (d.winterBoard) {
        GG.WinterPlans.drawEntry(ctx, d, cam);
      } else if (d.trailCam) {
        GG.TrailCam.drawEntry(ctx, d, cam, t);
      } else if (d.pellets) {
        GG.Pellets.drawEntry(ctx, d, cam);
      } else if (d.lichens) {
        GG.Lichens.drawEntry(ctx, d, cam);
      } else if (d.evergreen) {
        GG.Evergreens.drawEntry(ctx, d, cam);
      } else if (d.clouds) {
        GG.Clouds.drawEntry(ctx, d, cam);
      } else if (d.galls) {
        GG.Galls.drawEntry(ctx, d, cam);
      } else if (d.feather) {
        GG.Feathers.drawEntry(ctx, d, cam);
      } else if (d.iceArt) {
        GG.IceArt.drawEntry(ctx, d, cam);
      } else if (d.stash) {
        GG.Stash.drawEntry(ctx, d, cam);
      } else if (d.compost) {
        GG.Compost.drawEntry(ctx, d, cam);
      } else if (d.beaks) {
        GG.Beaks.drawEntry(ctx, d, cam);
      } else if (d.bark) {
        GG.Bark.drawEntry(ctx, d, cam);
      } else if (d.socks) {
        GG.Socks.drawEntry(ctx, d, cam);
      } else if (d.wind) {
        GG.Wind.drawEntry(ctx, d, cam);
      } else if (d.moss) {
        GG.Moss.drawEntry(ctx, d, cam);
      } else if (d.bean) {
        GG.Bean.drawEntry(ctx, d, cam);
      } else if (d.bottle) {
        GG.Bottle.drawEntry(ctx, d, cam);
      } else if (d.prism) {
        GG.Prism.drawEntry(ctx, d, cam);
      } else if (d.compass) {
        GG.Compass.drawEntry(ctx, d, cam);
      } else if (d.band) {
        GG.Band.drawEntry(ctx, d, cam);
      } else if (d.pillbox) {
        GG.Choice.drawEntry(ctx, d, cam);
      } else if (d.spores) {
        GG.Spores.drawEntry(ctx, d, cam);
      } else if (d.soiljar) {
        GG.Soil.drawEntry(ctx, d, cam);
      } else if (d.meltrace) {
        GG.Melt.drawEntry(ctx, d, cam);
      } else if (d.blubber) {
        GG.Blubber.drawEntry(ctx, d, cam);
      } else if (d.cabbage) {
        GG.Cabbage.drawEntry(ctx, d, cam);
      } else if (d.layers) {
        GG.Layers.drawEntry(ctx, d, cam);
      } else if (d.balloon) {
        GG.Balloon.drawEntry(ctx, d, cam);
      } else if (d.pendulum) {
        GG.Pendulum.drawEntry(ctx, d, cam);
      } else if (d.heli) {
        GG.Heli.drawEntry(ctx, d, cam);
      } else if (d.tele) {
        GG.Tele.drawEntry(ctx, d, cam);
      } else if (d.tub) {
        GG.Tub.drawEntry(ctx, d, cam);
      } else if (d.pepper) {
        GG.Pepper.drawEntry(ctx, d, cam);
      } else if (d.chroma) {
        GG.Chroma.drawEntry(ctx, d, cam);
      } else if (d.ramp) {
        GG.Ramp.drawEntry(ctx, d, cam);
      } else if (d.bulb) {
        GG.Bulb.drawEntry(ctx, d, cam);
      } else if (d.dissolve) {
        GG.Dissolve.drawEntry(ctx, d, cam);
      } else if (d.magnet) {
        GG.Magnet.drawEntry(ctx, d, cam);
      } else if (d.soak) {
        GG.Soak.drawEntry(ctx, d, cam);
      } else if (d.torch) {
        GG.Torch.drawEntry(ctx, d, cam);
      } else if (d.mirror) {
        GG.Mirror.drawEntry(ctx, d, cam);
      } else if (d.parts) {
        GG.Parts.drawEntry(ctx, d, cam);
      } else if (d.bugkey) {
        GG.BugKey.drawEntry(ctx, d, cam);
      } else if (d.shaperace) {
        GG.ShapeRace.drawEntry(ctx, d, cam);
      } else if (d.states) {
        GG.States.drawEntry(ctx, d, cam);
      } else if (d.circuits) {
        GG.Circuits.drawEntry(ctx, d, cam);
      } else if (d.lever) {
        GG.Lever.drawEntry(ctx, d, cam);
      } else if (d.gears) {
        GG.Gears.drawEntry(ctx, d, cam);
      } else if (d.pulley) {
        GG.Pulley.drawEntry(ctx, d, cam);
      } else if (d.changes) {
        GG.Changes.drawEntry(ctx, d, cam);
      } else if (d.nest) {
        /* see-through with its tree, when she is behind it */
        var nt = d.nest.t;
        GG.Nests.drawEntry(ctx, d, cam, seen && TALL[nt.type] && Math.abs(nt.x - P.x) < nt.r * 0.95 && nt.y - ply < nt.r * 2.4 && nt.y > ply);
      } else {
        var p = d.p, fn = GG.Props[p.type];
        if (!fn) continue;
        /* v1.19: a big crown standing in front of her goes see-through, so
           she never loses sight of herself under a tree */
        var ghost = seen && TALL[p.type] && Math.abs(p.x - P.x) < p.r * 0.95 &&
          p.y - ply < p.r * 2.4 && p.y > ply;
        if (ghost) { ctx.save(); ctx.globalAlpha = 0.6; hidden = true; }
        fn(ctx, p.x - cam.x, p.y - cam.y, p.r, t, p.seed, p.col || p.label, p);
        if (ghost) ctx.restore();
      }
    }
    /* and if she is under leaves, a faint copy of her on top, so she can
       always see where she is */
    if (hidden) {
      ctx.save(); ctx.globalAlpha = 0.5;
      P.draw(ctx, P.x - cam.x, ply - cam.y, t);
      ctx.restore();
    }
    GG.Friends.drawHearts(ctx, cam);
    if (GG.Brush) GG.Brush.draw(ctx, cam);   // v1.43: snow falling off a brushed plant
    if (GG.OwlProwl) GG.OwlProwl.draw(ctx, cam, t);   // v1.46: the owls high in their pine, over the crowns in front
    if (GG.Fetch) GG.Fetch.draw(ctx, cam, t);   // v1.20: the tennis ball
    GG.Orchard.drawSparkles(ctx, cam, P, t, GG.view.w, GG.view.h);
    GG.Orchard.drawPops(ctx, cam);
    GG.Critters.draw(ctx, cam, t);
    GG.Fishing.draw(ctx, cam, t, P);
    if (GG.FX) GG.FX.draw(ctx, cam, t, GG.view.w, GG.view.h);   // v1.20 art: petals, fluff, leaves

    /* v1.20 art: the light of the hour - multiplied (a clear blue night,
       a warm golden evening), a thin wash over it, then what shines */
    var grade = GG.Time.grade();
    if (GG.Polish) { GG.Polish.drawOver(ctx, cam); GG.Polish.drawClouds(ctx, cam, GG.view.w, GG.view.h, grade.night, GG.Time.rain || GG.Time.snow); }   // v1.23
    if (grade.mul) {
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = grade.mul;
      ctx.fillRect(0, 0, GG.view.w, GG.view.h);
      ctx.globalCompositeOperation = 'source-over';
    }
    if (grade.over) {
      ctx.fillStyle = grade.over;
      ctx.fillRect(0, 0, GG.view.w, GG.view.h);
    }
    if (GG.FX) GG.FX.drawLights(ctx, cam, t, grade.night, GG.view.w, GG.view.h);
    if (GG.YardArt) GG.YardArt.drawLights(ctx, cam, t, grade.night);   // v1.20 yard: string lights, lanterns
    if (GG.MothSheet) GG.MothSheet.drawLit(ctx, cam, t, grade.night);   // v1.26: the lit moth sheet
    drawRain();
    if (GG.Snow) GG.Snow.drawFlakes(ctx, grade.night);   // v1.35
    if (GG.Polish) GG.Polish.drawVignette(ctx, GG.view.w, GG.view.h);   // v1.23
    if (hurtFlash > 0) {
      ctx.fillStyle = 'rgba(255,70,70,' + (0.34 * (hurtFlash / 0.55)).toFixed(3) + ')';
      ctx.fillRect(0, 0, GG.view.w, GG.view.h);
    }
  }

  /* ---------- house scene ---------- */
  var _blockedHouse = function (x, y, r) { return GG.House.blocked(x, y, r); };
  var HOUSE_VERB = { door: ['GO OUT', 'back outside'], bed: ['SLEEP', 'have a nap'],
    book: ['READ', 'the books'], terrarium: ['TANKS', 'my tanks'], shop: ['OPEN', 'decorations'],
    decorate: ['<span class="hd-verb">DECORATE</span>', 'my home'] };
  function updateHouse(dt) {
    var H = GG.House, P = GG.Player;
    GG.Time.update(dt);
    if (GG.Snow) GG.Snow.update(dt);   // v1.35: snow days
    if (GG.Flakes) GG.Flakes.update(dt);   // v1.36
    GG.Input.blockedFn = _blockedHouse;
    if (sceneLock > 0) { sceneLock -= dt; GG.Input.actionPressed = false; }
    /* v1.20: if she has just put something solid down where she stands,
       step her out onto clear floor */
    if (H.blocked(P.x, P.y, P.rad)) { var fr = H.freeNear(P.x, P.y, P.rad); P.x = fr.x; P.y = fr.y; }
    P.update(dt, function (x, y, r) { return H.blocked(x, y, r); });

    /* the friend who is with her comes indoors too, and the ones waiting at
       home potter about the room */
    GG.Friends.update(dt, P, 'house');
    GG.Friends.stepCompanion(dt, P);
    GG.Friends.stepHome(dt);

    var spot = H.nearest(P.x, P.y);
    GG.UI.prompt(spot ? spot.label : null);
    var verb = spot && (HOUSE_VERB[spot.id] || ['OPEN', spot.label.toLowerCase()]);
    setActionLabel(verb ? verb[0] : '\u2014', verb ? verb[1] : 'walk around');

    if (GG.Input.actionPressed && spot) {
      GG.Sfx.click();
      if (spot.id === 'door') { leaveHouse(); return; }
      if (spot.id === 'book') GG.Book.open();
      if (spot.id === 'terrarium') GG.Terrarium.open();
      if (spot.id === 'shop') GG.Shop.open();
      if (spot.id === 'bed') sleep();
      if (spot.id === 'decorate') GG.HomeDecor.open();
    }

    cam.x = GG.clamp(P.x - GG.view.w / 2, 0, H.W - GG.view.w);
    cam.y = GG.clamp(P.y - GG.view.h / 2 - 10, 0, H.H - GG.view.h);
    if (H.W < GG.view.w) cam.x = (H.W - GG.view.w) / 2;
    if (H.H < GG.view.h) cam.y = (H.H - GG.view.h) / 2;
  }

  function drawHouse(t) {
    var g = ctx.createLinearGradient(0, 0, 0, GG.view.h);
    g.addColorStop(0, '#40311f'); g.addColorStop(1, '#241a11');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, GG.view.w, GG.view.h);
    GG.House.draw(ctx, cam, t);

    /* Guin, her friend and anybody waiting at home, sorted back to front */
    var indoors = [{ y: GG.Player.y, player: true }];
    GG.Friends.collect(indoors, cam);
    GG.Friends.collectHome(indoors, cam);
    GG.House.collect(indoors);            // v1.20: her things on the floor, and the paint pots
    indoors.sort(function (a, b) { return a.y - b.y; });
    for (var i = 0; i < indoors.length; i++) {
      var e = indoors[i];
      if (e.player) GG.Player.draw(ctx, GG.Player.x - cam.x, GG.Player.y - cam.y, t);
      else if (e.homeItem) GG.House.drawEntry(ctx, e, cam, t);
      else GG.Friends.drawEntry(ctx, e, cam, t);
    }
    if (GG.Time.isDark()) {
      ctx.fillStyle = 'rgba(30,34,80,0.24)';
      ctx.fillRect(0, 0, GG.view.w, GG.view.h);
      GG.House.drawGlows(ctx, cam);
    }
  }

  function enterHouse() {
    GG.Sfx.door();
    GG.Friends.loadHome();
    GG.Critters.calmAll();
    GG.Fishing.reset();
    $('btn-fish').classList.add('hidden');
    $('btn-friend').classList.add('hidden');
    setScene('house');
    GG.Player.reset(GG.House.START.x, GG.House.START.y);
    GG.UI.prompt(null);
    if (!GG.Save.data.seenHouseTip) {
      GG.Save.data.seenHouseTip = true; GG.Save.save();
      setTimeout(function () { GG.UI.toast('Walk up to the bookshelf, the tanks or the bed, then tap the big button', 3200); }, 500);
    }
  }
  function leaveHouse() {
    GG.Sfx.door();
    GG.Friends.homeList = [];
    setScene('world');
    GG.Player.reset(GG.World.DOOR.x, GG.World.DOOR.y + 92);
    GG.UI.prompt(null);
  }
  function sleep() {
    var T = GG.Time;
    T.minutes = 7 * 60; T.day++;
    T.rain = false; T.rainTimer = GG.rand(160, 320);
    GG.Save.data.clock = T.minutes; GG.Save.data.day = T.day;
    GG.Save.save();
    GG.UI.toast('You had a lovely nap. It is day ' + T.day + '!', 2400);
    GG.Sfx.night();
  }

  /* ---------- the lava tube ---------- */
  var _blockedCave = function (x, y, r) { return GG.Cave.blocked(x, y, r); };
  function updateCave(dt) {
    var C = GG.Cave, P = GG.Player;
    GG.Time.update(dt);
    if (GG.Snow) GG.Snow.update(dt);   // v1.35: snow days
    if (GG.Flakes) GG.Flakes.update(dt);   // v1.36
    GG.Input.blockedFn = _blockedCave;
    if (sceneLock > 0) { sceneLock -= dt; GG.Input.actionPressed = false; }
    P.update(dt, function (x, y, r) { return C.blocked(x, y, r); });

    /* She stops herself. Nobody stops her. */
    if (C.checkBats(P.x, P.y)) {
      GG.UI.toast('You turn your light away. The bats are asleep \u2014 we walk quietly here.', 3400);
    }

    GG.Critters.update(dt, P);
    var stung = GG.Critters.checkSting(P);
    if (stung) onSting(stung);

    var spot = C.nearest(P.x, P.y);
    var lookC = spot ? null : GG.Critters.nearestLookOnly(P, 78);
    GG.UI.prompt(spot ? spot.label : (lookC ? 'Look \u2014 but this one is not for catching' : null));
    if (spot) setActionLabel('GO OUT', 'back outside');
    else if (lookC) setActionLabel('LOOK', 'don\u2019t catch');
    else setActionLabel('NET', 'tap');

    if (GG.Input.actionPressed) {
      if (spot) { leaveCave(); return; }
      if (lookC) { lookAtCreature(lookC); return; }
      if (P.startSwing()) swingChecked = false;
    }
    if (P.swinging() && !swingChecked) {
      var pr = P.swingProgress();
      if (pr > 0.16 && pr < 0.8) {
        var got = GG.Critters.tryCatch(P);
        if (got) { swingChecked = true; onCatch(got); }
      }
      if (pr >= 0.8) swingChecked = true;
    }

    cam.x = GG.clamp(P.x - GG.view.w / 2, 0, C.W - GG.view.w);
    cam.y = GG.clamp(P.y - GG.view.h / 2 - 10, 0, C.H - GG.view.h);
    if (C.W < GG.view.w) cam.x = (C.W - GG.view.w) / 2;
    if (C.H < GG.view.h) cam.y = (C.H - GG.view.h) / 2;
  }

  function drawCave(t) {
    var C = GG.Cave, P = GG.Player;
    ctx.fillStyle = '#0a0908';
    ctx.fillRect(0, 0, GG.view.w, GG.view.h);
    C.draw(ctx, cam, t, P.x, P.y);
    GG.Critters.draw(ctx, cam, t);
    P.draw(ctx, P.x - cam.x, P.y - cam.y, t);
    C.drawDark(ctx, cam, P.x, P.y);
  }

  function enterCave() {
    GG.Sfx.door();
    GG.Critters.clear();
    GG.Critters.room = GG.Cave.room;
    GG.Cave.turned = 0;
    GG.Friends.dismount('cave');   // the horse waits outside
    GG.Fishing.reset();
    $('btn-fish').classList.add('hidden');
    $('btn-friend').classList.add('hidden');
    setScene('cave');
    GG.Player.reset(GG.Cave.START.x, GG.Cave.START.y);
    GG.UI.prompt(null);
    if (!GG.Save.data.seenCaveTip) {
      GG.Save.data.seenCaveTip = true; GG.Save.save();
      setTimeout(function () {
        GG.UI.toast('Nothing grows in the dark. Everything in here was carried in.', 3600);
      }, 900);
    }
  }
  function leaveCave() {
    GG.Sfx.door();
    GG.Critters.room = null;
    GG.Critters.clear();
    setScene('world');
    GG.Player.reset(GG.World.caveMouth.x + 10, GG.World.caveMouth.y + 100);
    GG.UI.prompt(null);
  }

  /* ---------- bees ---------- */
  function onSwingMiss(P, at) {
    var net = at || P.netPoint();
    /* swinging at the one she must not catch teaches, it does not punish */
    var forbidden = GG.Critters.lookOnlyUnderNet(P, net);
    if (forbidden) { lookAtCreature(forbidden); return; }
    var cross = GG.Critters.angerNear(net.x, net.y, 66);
    var hive = GG.World.hive;
    var end = P.netPoint();   /* close up, the net can reach past the hive */
    if (hive && Math.min(GG.dist(net.x, net.y, hive.x, hive.y - 14),
      GG.dist(end.x, end.y, hive.x, hive.y - 14)) < 46) {
      cross += GG.Critters.stirHive(hive.x, hive.y - 16);
    }
    if (cross) beeWarning();
  }

  function beeWarning() {
    if (!GG.Save.data.seenBeeTip) {
      GG.Save.data.seenBeeTip = true;
      GG.Save.save();
      GG.UI.toast('Uh oh - you made a bee cross. Run away!', 2600);
    } else {
      GG.UI.toast('An angry bee is chasing you!', 1500);
    }
  }

  function onSting(def) {
    GG.Player.sting();
    hurtFlash = 0.55;
    GG.Sfx.ouch();
    GG.Save.data.stings = (GG.Save.data.stings || 0) + 1;
    GG.Save.save();
    GG.UI.toast(GG.stingLine(def), 4200);
  }

  /* ---------- fishing ---------- */
  function onFishResult(r) {
    if (r.kind === 'catch' && r.def) {
      var def = r.def;
      if (def.isJunk) {
        GG.Save.data.sparkles += def.value;
        GG.Save.save();
        GG.UI.refreshHud();
        GG.Sfx.catchSmall();
        GG.UI.showCatch(def, false, def.value);
        return;
      }
      var isNew = GG.Save.addFish(def.id);
      var reward = def.value + (isNew ? def.value * 2 : 0);
      GG.Save.data.sparkles += reward;
      GG.Save.save();
      GG.UI.refreshHud();
      if (isNew) GG.Sfx.catchNew(); else GG.Sfx.catchSmall();
      GG.UI.showCatch(def, isNew, reward);
      if (GG.Favours) GG.Favours.note('fish', def);   // v1.22
      return;
    }
    if (r.kind === 'early') GG.UI.toast('Too soon! Wait for the bobber to go under.', 2200);
    else if (r.kind === 'lost') GG.UI.toast('It got away! Tap the moment you see the !', 2400);
    else if (r.kind === 'nothing') GG.UI.toast('Nothing is biting here. Try casting somewhere else.', 2200);
    else if (r.kind === 'moved') GG.UI.toast('You walked away, so the line came in.', 2000);
  }

  /* ---------- look, don't catch ---------- */
  /* One creature in the whole garden is never caught. Meeting her is what
     opens her page in the Bug Book, and the warning comes with it. */
  /* Once per creature: after she has looked, that one goes back to what it
     was doing and the LOOK button stops offering it (v1.15 - Guin: "You can
     spam look at uncatchable bugs make it so you can only do it once for
     each bug"). A new one of the same kind can still be met. */
  function lookAtCreature(b) {
    var def = b.def || b;
    if (b.def) b.looked = true;
    var isNew = GG.Save.addSeen(def.id);
    GG.UI.refreshHud();
    if (isNew) GG.Sfx.warn(); else GG.Sfx.click();
    GG.UI.showWarning(def, isNew);
  }

  /* ---------- picking fruit ---------- */
  function pickFruit(plant) {
    var res = GG.Orchard.pick(plant);
    if (!res) return;
    GG.Orchard.pop(res.def, plant.x, plant.y - 10);
    if (res.unlocked) GG.Sfx.unlocked(); else GG.Sfx.pick();
    GG.UI.refreshHud();
    GG.UI.showFruit(res);
    if (GG.Favours) GG.Favours.note('pick', res.def);   // v1.22
  }
  /* v1.25: picking from her own garden beds */
  function bedPicked(res) {
    GG.Orchard.pop(res.def, res.x, res.y);
    if (GG.Beds) GG.Beds.sparkle(GG.Beds.SPOTS.reduce(function (a, s) {
      return Math.abs(s.x - res.x) < Math.abs(a.x - res.x) ? s : a;
    }).i, 6);
    if (res.unlocked) GG.Sfx.unlocked(); else GG.Sfx.pick();
    GG.UI.refreshHud();
    GG.UI.showFruit(res);
    if (GG.Favours) GG.Favours.note('pick', res.def);
  }

  /* ---------- catching ---------- */
  function onCatch(def) {
    var isNew = GG.Save.addCatch(def.id);
    var reward = def.value + (isNew ? def.value * 2 : 0);
    GG.Save.data.sparkles += reward;
    GG.Save.save();
    GG.UI.refreshHud();
    if (isNew) GG.Sfx.catchNew(); else GG.Sfx.catchSmall();
    GG.UI.showCatch(def, isNew, reward);
    if (GG.Polish) { var np = GG.Player.netPoint(); if (np) GG.Polish.burst(np.x, np.y, GG.RARITY_COLORS && GG.RARITY_COLORS[def.rarity]); }   // v1.23
    if (GG.Favours) GG.Favours.note('bug', def);   // v1.22
  }

  /* ---------- little map ---------- */
  /* The land and water never change, so they are painted once and kept
     (v1.19: re-sampling 83,000 cells every time the menu opened froze it
     for half a second). */
  var _mapBase = null, _mapDots = null;
  /* v1.91.1: and the picture the map is painted from goes too */
  if (GG.UI && GG.UI.whenFreed) GG.UI.whenFreed['screen-menu'] = function () { if (_mapBase) { _mapBase.width = _mapBase.height = 1; } _mapBase = null; };
  function drawMinimap() {
    var cv = $('minimap'); if (!cv) return;
    var W = GG.World;
    /* v1.91.1: the map lets go of its drawing when the menu closes */
    if (cv.width !== 640 || cv.height !== 480) { cv.width = 640; cv.height = 480; }
    if (!_mapBase) {
      _mapBase = document.createElement('canvas');
      _mapBase.width = cv.width; _mapBase.height = cv.height;
      paintMapBase(_mapBase.getContext('2d'), cv.width / W.W, cv.height / W.H);
    }
    var c = cv.getContext('2d');
    c.clearRect(0, 0, cv.width, cv.height);
    c.drawImage(_mapBase, 0, 0);
    var sx = cv.width / W.W, sy = cv.height / W.H;
    drawMapMarks(c, sx, sy);
  }
  function paintMapBase(c, sx, sy) {
    var W = GG.World;
    /* v1.20: sunnier, candier colours - every place still its own colour */
    var COLS = { meadow: '#a8e878', garden: '#ffc4dc', forest: '#4ea455', pond: '#b4ea92',
      hill: '#ebdfa6', orchard: '#cdf07c', riverbank: '#9de48a', beach: '#fdeab6',
      shore: '#dcd3bd', desert: '#ebcb8c', mountain: '#b8b2a8', taiga: '#4b8c57',
      tundra: '#e3eadb', rainforest: '#3a8c43', glade: '#f5df62',
      badlands: '#cdae86', savanna: '#ead07c', swamp: '#7fa062', bamboo: '#98c85f',
      cherry: '#ffd0e4', birdtown: '#b6ee8a', farmyard: '#e8cf8c',
      dogpark: '#c8f79a', mesa: '#e6d592' };
    var WCOL = { 1: '#4cc0f2', 2: '#9fe8f8', 3: '#62cdf2', 4: '#5ccabf', 5: '#2f9be6', 6: '#8aeedd', 7: '#5aa892' };
    var cw = c.canvas.width, ch = c.canvas.height;
    var step = 20;
    /* v1.90.1: one dot for each 20 px square of the world, written straight
       into a little picture and then stretched over the map, instead of
       eighty thousand little rectangles painted one at a time (which made
       the Garden Menu take about half a second to open the first time, and
       again each time she came back to the game) */
    var nx = Math.ceil(W.W / step), ny = Math.ceil(W.H / step);
    var raw = document.createElement('canvas');
    raw.width = cw; raw.height = ch;
    var r = raw.getContext('2d');
    var dots = document.createElement('canvas');
    dots.width = nx; dots.height = ny;
    var dc = dots.getContext('2d'), img = dc && dc.createImageData ? dc.createImageData(nx, ny) : null;
    if (img && img.data && img.data.length === nx * ny * 4 && _mapDots && _mapDots.mask === W.mask && _mapDots.ix.length === nx * ny) {
      /* the colours were worked out before, for this same world: kept as
         plain numbers (which colour each dot is), which a phone cannot
         spoil the way it can a picture */
      var D = _mapDots, pd = img.data;
      for (var di = 0; di < D.ix.length; di++) { var pc = D.pal[D.ix[di]]; pd[di * 4] = pc[0]; pd[di * 4 + 1] = pc[1]; pd[di * 4 + 2] = pc[2]; pd[di * 4 + 3] = 255; }
      dc.putImageData(img, 0, 0);
      r.imageSmoothingEnabled = false;
      r.drawImage(dots, 0, 0, nx * step * sx, ny * step * sy);
    } else if (img && img.data && img.data.length === nx * ny * 4) {
      var rgb = {}, px = img.data, pal = [], ix = new Uint8Array(nx * ny);
      var toRGB = function (hex) {
        if (!rgb[hex]) { rgb[hex] = [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)]; rgb[hex].i = pal.length; pal.push(rgb[hex]); }
        return rgb[hex];
      };
      for (var gy = 0; gy < ny; gy++) {
        for (var gx = 0; gx < nx; gx++) {
          var X = gx * step + 10, Y = gy * step + 10, k = W.waterKind(X, Y);
          var q = toRGB(k ? WCOL[k] : (COLS[W.biomeAt(X, Y)] || '#a8e878')), o = (gy * nx + gx) * 4;
          px[o] = q[0]; px[o + 1] = q[1]; px[o + 2] = q[2]; px[o + 3] = 255; ix[o >> 2] = q.i;
        }
      }
      if (W.mask && pal.length < 256) _mapDots = { mask: W.mask, ix: ix, pal: pal };
      dc.putImageData(img, 0, 0);
      r.imageSmoothingEnabled = false;
      r.drawImage(dots, 0, 0, nx * step * sx, ny * step * sy);
    } else {
      for (var y = 0; y < W.H; y += step) {
        for (var x = 0; x < W.W; x += step) {
          var k2 = W.waterKind(x + 10, y + 10);
          r.fillStyle = k2 ? WCOL[k2] : (COLS[W.biomeAt(x + 10, y + 10)] || '#a8e878');
          r.fillRect(x * sx, y * sy, step * sx + 1, step * sy + 1);
        }
      }
    }
    dots.width = dots.height = 1;
    /* a touch of blur rounds off the staircase edges between places */
    c.drawImage(raw, 0, 0);
    if ('filter' in c) { c.filter = 'blur(1.1px)'; c.drawImage(raw, 0, 0); c.filter = 'none'; }
    raw.width = raw.height = 1;
    /* sunlight from the top left, a soft shade round the edges */
    var g = c.createRadialGradient(cw * 0.25, ch * 0.1, 10, cw * 0.4, ch * 0.3, cw * 0.9);
    g.addColorStop(0, 'rgba(255,255,230,0.28)'); g.addColorStop(0.6, 'rgba(255,255,230,0)'); g.addColorStop(1, 'rgba(30,60,20,0.16)');
    c.fillStyle = g; c.fillRect(0, 0, cw, ch);
  }
  function drawMapMarks(c, sx, sy) {
    var W = GG.World;
    function mapLabel(c, text, x, y, fill, edge) {
      c.lineJoin = 'round';
      c.strokeStyle = edge; c.lineWidth = 5.5;
      c.strokeText(text, x, y);
      c.fillStyle = fill;
      c.fillText(text, x, y);
    }
    var FONT = '600 20px "Fredoka", "Nunito", "Trebuchet MS", sans-serif';
    c.font = FONT;
    c.textAlign = 'center';
    [['Hills', 3500, 1330], ['Meadow', 6250, 3170], ['Woods', 6500, 1250], ['Orchard', 5560, 2380],
     ['Pond', 3820, 2980], ['Garden', 4720, 2790], ['Stream', 4200, 2290],
     ['River', 5350, 2980], ['Inlet', 6380, 3520], ['Beach', 5700, 3780],
     ['Tidepools', 7320, 3090], ['The Sea', 7100, 4020],
     ['Desert', 1900, 2780], ['Ridge', 2760, 2980], ['Taiga', 4000, 740],
     ['Tundra', 4000, 260], ['Glade', 5900, 1680], ['Rainforest', 7450, 2500],
     ['Scablands', 700, 1700], ['Savanna', 620, 3900], ['Marsh', 3500, 3560],
     ['Bamboo', 4450, 1800], ['Cherry', 6300, 2800], ['Bird Town', 4380, 1380],
     ['Farmyard', 4420, 3200], ['Dog’s Paradise', 3700, 2100], ['Mesa', 880, 2330]].forEach(function (p) {
      mapLabel(c, p[0], p[1] * sx, p[2] * sy, '#ffffff', 'rgba(38,78,34,0.78)');
    });
    /* home: a little cottage with a red roof */
    var hx = W.HOUSE.x * sx, hy = W.HOUSE.y * sy;
    c.lineJoin = 'round';
    c.fillStyle = '#fffaf0'; c.strokeStyle = '#ffffff'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(hx - 11, hy - 6); c.lineTo(hx, hy - 16); c.lineTo(hx + 11, hy - 6); c.lineTo(hx + 8, hy - 6);
    c.lineTo(hx + 8, hy + 5); c.lineTo(hx - 8, hy + 5); c.lineTo(hx - 8, hy - 6); c.closePath();
    c.stroke(); c.fill();
    c.fillStyle = '#e8504a';
    c.beginPath(); c.moveTo(hx - 12, hy - 5); c.lineTo(hx, hy - 16); c.lineTo(hx + 12, hy - 5); c.closePath(); c.fill();
    c.fillStyle = '#9a6034'; c.fillRect(hx - 2.5, hy - 2, 5, 7);
    /* landmarks - the places you go INTO, or across, drawn as little
       pictures so she can find them again (v1.15) */
    var cm = W.caveMouth;
    if (cm) {
      var cx0 = cm.x * sx, cy0 = cm.y * sy + 4;
      c.fillStyle = '#8a8378';
      c.beginPath(); c.ellipse(cx0, cy0, 19, 15, 0, Math.PI, 0); c.lineTo(cx0 + 19, cy0 + 5); c.lineTo(cx0 - 19, cy0 + 5); c.closePath(); c.fill();
      c.strokeStyle = '#ffffff'; c.lineWidth = 2.5; c.stroke();
      c.fillStyle = '#1c1612';
      c.beginPath(); c.ellipse(cx0, cy0 + 3, 10, 10, 0, Math.PI, 0); c.lineTo(cx0 + 10, cy0 + 5); c.lineTo(cx0 - 10, cy0 + 5); c.closePath(); c.fill();
      c.font = FONT;
      mapLabel(c, 'Lava Tube', cx0, cy0 + 24, '#fff2a8', 'rgba(60,36,20,0.85)');
    }
    var br = W.bridge;
    if (br) {
      c.save();
      c.translate(br.x * sx, br.y * sy);
      c.rotate(Math.atan2(br.dy, br.dx));
      c.fillStyle = '#c98a4e'; c.fillRect(-14, -6, 28, 12);
      c.strokeStyle = '#ffffff'; c.lineWidth = 2.5; c.strokeRect(-14, -6, 28, 12);
      c.strokeStyle = '#8a5a2c'; c.lineWidth = 1.5;
      for (var pl = -7; pl <= 7; pl += 7) { c.beginPath(); c.moveTo(pl, -5); c.lineTo(pl, 5); c.stroke(); }
      c.restore();
    }
    /* v1.21: the telescopes, each a little gold star on a dark blue dot */
    (W.telescopes || []).forEach(function (tp) {
      var tx = tp.x * sx, ty = tp.y * sy;
      c.fillStyle = '#26347c';
      c.beginPath(); c.arc(tx, ty, 11, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#ffffff'; c.lineWidth = 2.5; c.stroke();
      c.fillStyle = '#ffe36e';
      c.beginPath();
      for (var sp = 0; sp < 10; sp++) {
        var sa = -Math.PI / 2 + sp * Math.PI / 5, sr = sp % 2 ? 3.2 : 7.5;
        c.lineTo(tx + Math.cos(sa) * sr, ty + Math.sin(sa) * sr);
      }
      c.closePath(); c.fill();
    });
    /* v1.34.2: today's finds still waiting - a twinkle for each fallen
       leaf (green), interesting rock (gold) and patch of tracks (brown)
       she has not worked out yet today, so she knows where to go looking */
    function twinkle(x, y, col) {
      c.beginPath();
      for (var q = 0; q < 8; q++) {
        var qa = -Math.PI / 2 + q * Math.PI / 4, qr = q % 2 ? 4.5 : 12;
        c.lineTo(x + Math.cos(qa) * qr, y + Math.sin(qa) * qr);
      }
      c.closePath();
      c.lineJoin = 'round'; c.strokeStyle = '#ffffff'; c.lineWidth = 3; c.stroke();
      c.fillStyle = col; c.fill();
    }
    [[GG.Leaves, '#3f9a3a', 'leafOf'], [GG.Rocks, '#e0a20c', 'rockOf'], [GG.Tracks, '#8a5a2c', 'kindOf']].forEach(function (k) {
      var M = k[0];
      if (!M || !M.list || !M.doneToday || !M[k[2]]) return;
      M.list().forEach(function (p) { if (M[k[2]](p) && !M.doneToday(p)) twinkle(p.x * sx, p.y * sy, k[1]); });
    });
    /* v1.90: the things to do near the house still waiting today (the same
       ones Things to do today lists first), each a teal dot with a little
       white sparkle, so she can see where to go next */
    (GG.Today && GG.Today.waiting ? GG.Today.waiting() : []).forEach(function (w) {
      var q = { x: w.x * sx, y: w.y * sy };
      c.beginPath(); c.arc(q.x, q.y, 9, 0, Math.PI * 2);
      c.fillStyle = '#22a890'; c.fill();
      c.lineWidth = 2.5; c.strokeStyle = '#ffffff'; c.stroke();
      c.fillStyle = '#ffffff';
      c.beginPath();
      for (var sp4 = 0; sp4 < 8; sp4++) {
        var a4 = -Math.PI / 2 + sp4 * Math.PI / 4, r4 = sp4 % 2 ? 1.6 : 5.2;
        c.lineTo(q.x + Math.cos(a4) * r4, q.y + Math.sin(a4) * r4);
      }
      c.closePath(); c.fill();
    });
    /* Guin: a pink dot in a soft pink glow */
    var gx = GG.Player.x * sx, gy = GG.Player.y * sy;
    c.fillStyle = 'rgba(255,95,146,0.28)';
    c.beginPath(); c.arc(gx, gy, 15, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ff4f8a';
    c.beginPath(); c.arc(gx, gy, 8, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke();
  }

  /* ---------- title animation ---------- */
  function titleAnim() {
    /* v1.20: the whole title screen is a little living garden - a sky with
       a turning sun and drifting clouds, rolling hills, swaying trees and
       flowers, bugs looping about and Cookie trotting along the bottom.
       The still parts (sky, hills) are painted once per size and reused. */
    var cv = $('title-canvas');
    if (!cv) return;
    var scr = $('screen-title');
    var c = cv.getContext('2d');
    var bugs = [];
    var picks = ['monarch', 'blue_butterfly', 'ladybug', 'firefly', 'bumblebee', 'swallowtail', 'dragonfly', 'luna_moth'];
    picks.forEach(function (id, i) {
      var def = GG.BUG_BY_ID[id];
      if (def) bugs.push({ def: def, fx: 0.12 + (i % 4) * 0.25, fy: 0.3 + (i % 3) * 0.085, ph: i * 1.3, sp: 0.45 + (i % 3) * 0.18 });
    });
    var dog = GG.ANIMAL_BY_ID && GG.ANIMAL_BY_ID.cookie;
    var W = 0, H = 0, dpr = 1, sky = null, hills = null, cloud = null, running = false;
    var motes = [];
    for (var m = 0; m < 16; m++) motes.push({ x: Math.random(), y: Math.random(), s: 0.4 + Math.random() * 0.8, ph: Math.random() * 6 });
    var FLW = ['#ff8fb8', '#ffd84a', '#c3a8ff', '#ffffff', '#ff9a5c'];

    function layer() {
      var l = document.createElement('canvas');
      l.width = Math.round(W * dpr); l.height = Math.round(H * dpr);
      var x = l.getContext('2d'); x.scale(dpr, dpr);
      return { cv: l, c: x };
    }
    function hillY(base, amp, f, ph, x) { return base + Math.sin(x / W * Math.PI * f + ph) * amp; }
    function hill(x2, base, amp, f, ph, col) {
      x2.fillStyle = col;
      x2.beginPath(); x2.moveTo(0, H);
      for (var x = 0; x <= W + 8; x += 8) x2.lineTo(x, hillY(base, amp, f, ph, x));
      x2.lineTo(W, H); x2.closePath(); x2.fill();
    }
    function build() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = scr.clientWidth || 412; H = scr.clientHeight || 860;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      /* sky */
      var s = layer(); sky = s.cv;
      var g = s.c.createLinearGradient(0, 0, 0, H * 0.7);
      g.addColorStop(0, '#5fc6f7'); g.addColorStop(0.55, '#aee6ff'); g.addColorStop(1, '#fff3cf');
      s.c.fillStyle = g; s.c.fillRect(0, 0, W, H);
      var sg = s.c.createRadialGradient(W - 34, 44, 10, W - 34, 44, Math.max(W, H) * 0.55);
      sg.addColorStop(0, 'rgba(255,250,200,0.85)'); sg.addColorStop(1, 'rgba(255,250,200,0)');
      s.c.fillStyle = sg; s.c.fillRect(0, 0, W, H);
      /* hills, far to near, with flowers dotted in the grass */
      var h = layer(); hills = h.cv; var x2 = h.c;
      hill(x2, H * 0.61, 16, 2.3, 0.4, '#a9e59a');
      hill(x2, H * 0.69, 20, 1.6, 2.2, '#7fd464');
      var rnd = GG.mulberry32 ? GG.mulberry32(20260926) : Math.random;
      for (var i = 0; i < W * 0.22; i++) {
        var fx = rnd() * W, fy = hillY(H * 0.69, 20, 1.6, 2.2, fx) + 6 + rnd() * (H * 0.1);
        x2.fillStyle = FLW[(rnd() * FLW.length) | 0];
        x2.beginPath(); x2.arc(fx, fy, 1.6 + rnd() * 1.4, 0, 6.2832); x2.fill();
      }
      hill(x2, H * 0.8, 14, 1.2, 4.1, '#5ec44b');
      var hg = x2.createLinearGradient(0, H * 0.78, 0, H);
      hg.addColorStop(0, 'rgba(255,255,255,0.18)'); hg.addColorStop(0.2, 'rgba(255,255,255,0)'); hg.addColorStop(1, 'rgba(20,90,20,0.18)');
      x2.fillStyle = hg; x2.fillRect(0, H * 0.76, W, H * 0.24);
      /* little grass tufts, three blades each */
      x2.lineCap = 'round'; x2.lineWidth = 1.8;
      for (var k = 0; k < W * 0.09; k++) {
        var gx = rnd() * W, gy = hillY(H * 0.8, 14, 1.2, 4.1, gx) + 14 + rnd() * (H * 0.16);
        x2.strokeStyle = rnd() < 0.5 ? 'rgba(60,150,50,0.55)' : 'rgba(150,235,120,0.8)';
        x2.beginPath();
        x2.moveTo(gx - 3, gy - 5); x2.lineTo(gx, gy); x2.lineTo(gx, gy - 7);
        x2.moveTo(gx, gy); x2.lineTo(gx + 3, gy - 5);
        x2.stroke();
      }
      /* one puffy cloud, drawn once and reused */
      var cl = document.createElement('canvas');
      cl.width = Math.round(150 * dpr); cl.height = Math.round(70 * dpr);
      var cc = cl.getContext('2d'); cc.scale(dpr, dpr);
      var puffs = [[40, 44, 22], [68, 33, 28], [98, 40, 24], [122, 50, 16], [24, 52, 14], [60, 54, 16], [92, 55, 15]];
      cc.fillStyle = '#d7efff';
      puffs.forEach(function (p) { cc.beginPath(); cc.arc(p[0], p[1] + 3, p[2], 0, 6.2832); cc.fill(); });
      cc.fillStyle = '#ffffff';
      puffs.forEach(function (p) { cc.beginPath(); cc.arc(p[0], p[1], p[2], 0, 6.2832); cc.fill(); });
      cloud = cl;
    }

    var start = performance.now();
    function frame(now) {
      if (scr.classList.contains('hidden')) {
        running = false;
        /* v1.84.1: once she is in the garden the title's pictures (the
           screen-sized sky, hills and the title's own drawing, about 16 MB
           on a phone and more on a tablet) let go of their memory. W = 0
           means they are all painted again if the title ever shows again. */
        if (sky) sky.width = sky.height = 1;
        if (hills) hills.width = hills.height = 1;
        sky = hills = cloud = null; W = H = 0;
        cv.width = cv.height = 1;
        return;
      }
      if ((scr.clientWidth && scr.clientWidth !== W) || (scr.clientHeight && scr.clientHeight !== H) || !sky) build();
      var t = (now - start) / 1000;
      if (GG.stampFrame) GG.stampFrame();   // v1.25.3: the title's flowers and trees get their pictures too
      /* v1.49.1: and the garden's first ground gets painted while she is
         here, a step a frame, only while the title is keeping up */
      if (now - _titleLast < 34) warmStart();
      _titleLast = now;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.drawImage(sky, 0, 0);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* the sun, turning */
      var sx = W - 34, sy = 44;
      c.fillStyle = 'rgba(255,236,120,0.45)';
      c.beginPath();
      for (var r = 0; r < 12; r++) {
        var a0 = t * 0.2 + r * 0.5236;
        c.moveTo(sx, sy); c.arc(sx, sy, 110, a0, a0 + 0.2); c.closePath();
      }
      c.fill();
      c.fillStyle = '#ffe45c'; c.beginPath(); c.arc(sx, sy, 34 + Math.sin(t * 2) * 1.5, 0, 6.2832); c.fill();
      c.fillStyle = '#fff6a8'; c.beginPath(); c.arc(sx - 8, sy - 8, 14, 0, 6.2832); c.fill();
      /* clouds drift right and wrap round */
      for (var q = 0; q < 3; q++) {
        var cw = 150 * (0.7 + q * 0.2);
        var cx = ((t * (8 + q * 5) + q * W * 0.45) % (W + cw)) - cw;
        c.globalAlpha = 0.85 - q * 0.1;
        c.drawImage(cloud, cx, H * (0.2 + q * 0.09) - 30, cw, cw * 0.47);
      }
      c.globalAlpha = 1;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.drawImage(hills, 0, 0);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* trees at the sides, swaying */
      GG.Props.tree(c, 26, H * 0.74, 40, t, 0.3);
      if (GG.Props.appleTree) GG.Props.appleTree(c, W - 22, H * 0.72, 36, t, 0.8);
      else GG.Props.tree(c, W - 22, H * 0.72, 36, t, 0.8);
      /* floating pollen twinkles */
      for (var mi = 0; mi < motes.length; mi++) {
        var mo = motes[mi];
        var my = ((mo.y - t * 0.025 * mo.s) % 1 + 1) % 1;
        var mx = mo.x + Math.sin(t * 0.7 + mo.ph) * 0.02;
        c.globalAlpha = 0.35 + 0.35 * Math.sin(t * 3 + mo.ph);
        c.fillStyle = '#fffbe0';
        c.beginPath(); c.arc(mx * W, my * H * 0.8, 2 + mo.s * 1.5, 0, 6.2832); c.fill();
      }
      c.globalAlpha = 1;
      /* bugs looping about in the open sky */
      for (var b = 0; b < bugs.length; b++) {
        var gb = bugs[b];
        var ax = Math.min(W * 0.2, 90), ay = H * 0.05;
        var x = gb.fx * W + Math.sin(t * gb.sp + gb.ph) * ax;
        var y = gb.fy * H + Math.cos(t * gb.sp * 1.4 + gb.ph) * ay;
        var ang = Math.atan2(-Math.sin(t * gb.sp * 1.4 + gb.ph) * ay * gb.sp * 1.4,
                             Math.cos(t * gb.sp + gb.ph) * ax * gb.sp);
        GG.BugArt.draw(c, gb.def, x, y, 1.45, ang, t + gb.ph);
      }
      /* Cookie trotting back and forth along the bottom */
      if (dog && GG.AnimalArt) {
        var span = W + 120, period = span / 46;
        var ph = (t % (period * 2)) / period;
        var goingLeft = ph > 1;
        var dx = goingLeft ? (2 - ph) * span - 60 : ph * span - 60;
        var fs = GG.animalFit ? GG.animalFit(dog, 56) : 1;
        GG.AnimalArt.shadow(c, dx, H - 24, 20, 0.18);
        GG.AnimalArt.draw(c, dog, dx, H - 24 - Math.abs(Math.sin(t * 7)) * 2, fs, goingLeft, t, 1, null);
      }
      /* a row of flowers along the very bottom */
      var n = Math.ceil(W / 30);
      for (var f = 0; f < n; f++) {
        var fxp = 8 + f * 30 + (f % 2) * 6, fyp = H - 4 - (f % 3) * 6;
        if (f % 4 === 1 && GG.Props.tulip) GG.Props.tulip(c, fxp, fyp, 10, t, f * 0.7, FLW[f % 5]);
        else GG.Props.flower(c, fxp, fyp, 10, t, f * 0.7, FLW[f % 5]);
      }
      requestAnimationFrame(frame);
    }
    function go() {
      if (running) return;
      running = true;
      requestAnimationFrame(frame);
    }
    /* coming back to the title (after a guest visit, say) starts it again */
    if (window.MutationObserver) {
      new MutationObserver(function () { if (!scr.classList.contains('hidden')) go(); })
        .observe(scr, { attributes: true, attributeFilter: ['class'] });
    }
    go();
  }

  /* v1.49.1: the ground (and its snow) where she will stand when she
     presses Play, painted a step at a time while the title shows */
  var _warmDone = false, _titleLast = 0;
  function warmStart() {
    var W = GG.World, P = GG.Player;
    if (started || _warmDone || !W || !W.warmAhead || !W.mask || !P) return;
    var vw = GG.view.w, vh = GG.view.h;
    if (!(vw > 0) || !(vh > 0)) return;
    var c0 = { x: GG.clamp(P.x - vw / 2, 0, W.W - vw), y: GG.clamp(P.y - vh / 2 - 12, 0, W.H - vh) };
    var busy = W.warmAhead(c0, vw, vh) || !!(GG.Snow && GG.Snow.warm && GG.Snow.warm(c0, vw, vh));
    /* v1.61.1: and, alongside, the pictures of the plants and stones in
       that view, so the first frames in the garden only stamp them */
    if (W.warmSprites && W.warmSprites(c0, vw, vh, GG.matOf ? GG.matOf(ctx).a : 0)) busy = true;
    /* v1.65.1: and, from the title's third frame (after the plants above
       have put the props in order), one a frame, the lists the first moment
       in the garden would otherwise make all at once. Each depends only on
       the date or on the world's props, and is made again by itself if they
       change, so every answer is exactly what it would have been. */
    /* v1.67.1: a step that returns true has more to do, and is called
       again next frame */
    if (++_titleN > 2 && _cacheStep < WARM_CACHES.length) { if (WARM_CACHES[_cacheStep](W) !== true) _cacheStep++; busy = true; }
    if (!busy) _warmDone = true;
  }
  var _cacheStep = 0, _titleN = 0, WARM_CACHES = [
    function () { if (GG.Sun && GG.Sun.today) GG.Sun.today(); },
    function () { if (GG.Sun && GG.Sun.noon) GG.Sun.noon(); },
    function (W) { if (GG.houseBins) GG.houseBins(W); },
    function (W) { if (GG.houseSolid) GG.houseSolid(W); },
    /* v1.78.1: the snowdrifts and the frozen pond, worked out here rather
       than while the garden loads, so the title shows sooner. Each is kept
       once made, and made from the same things as before, so each comes out
       exactly as it did (and, should she press Play first, the drifts are
       made the first time they are wanted, as they always could be). */
    /* v1.80.1: each now a few rows a frame, so neither makes one frame of
       the title slow; a step that returns true is called again */
    function (W) { return !!(GG.Snow && GG.Snow.warmDrifts && !GG.Snow.drifts && W.props && GG.Snow.season && GG.Snow.season() && GG.Snow.warmDrifts()); },
    function () { return !!(GG.IcePond && GG.IcePond.warmGrid && GG.Snow && GG.Snow.season && GG.Snow.season() && GG.IcePond.warmGrid()); },
    /* v1.67.1: the place at each spot round the house, a few ms a frame */
    function (W) { return !!(GG.warmRingBiome && GG.warmRingBiome(W, 4)); },
    /* v1.71.1: and the places of the things to do that the first moment in
       the garden would otherwise work out all at once, one a frame, in the
       order it would. Each is kept until the props change (or, for the
       owl pellets, the day), so every one is exactly where it would be. */
    function () { if (GG.UnderSnow && GG.UnderSnow.holes) GG.UnderSnow.holes(); },
    function () { if (GG.Shadow && GG.Shadow.where) GG.Shadow.where(); },
    /* v1.82.1: and the flowers on the shadow stick's tape taken away here,
       in a frame of its own, not on the first frame in the garden (it looks
       once for each build of the island) */
    function () { if (GG.Shadow && GG.Shadow.where && GG.Shadow.clearAround) GG.Shadow.clearAround(); },
    /* v1.81.1: one kind of nest a frame (a step that returns true is called again) */
    function () { return !!(GG.Nests && GG.Nests.warmAll && GG.Snow && GG.Snow.season && GG.Snow.season() && GG.Nests.warmAll()); },
    function () { if (GG.SeedTower && GG.SeedTower.where) GG.SeedTower.where(); },
    function () { if (GG.WinterPlans && GG.WinterPlans.where) GG.WinterPlans.where(); },
    function () { if (GG.TrailCam && GG.TrailCam.where) GG.TrailCam.where(); },
    function () { if (GG.Pellets && GG.Pellets.spot) GG.Pellets.spot(); },
    function () { if (GG.Lichens && GG.Lichens.spot) GG.Lichens.spot(); },
    function () { if (GG.Clouds && GG.Clouds.spot) GG.Clouds.spot(); },
    function () { if (GG.Galls && GG.Galls.spot) GG.Galls.spot(); },
    /* v1.72.1: the three evergreens, the big tree by the house and the
       stumps, kept the same way */
    function () { if (GG.Evergreens && GG.Evergreens.trees) GG.Evergreens.trees(); },
    function () { if (GG.ConeFeeder && GG.ConeFeeder.tree) GG.ConeFeeder.tree(); },
    /* v1.82.1: and, in season, the list of pines she can find cones under,
       which the first frame in the garden would otherwise make */
    function () { if (GG.ConeFeeder && GG.ConeFeeder.pines && GG.ConeFeeder.season && GG.ConeFeeder.season()) GG.ConeFeeder.pines(); },
    function () { if (GG.Rings && GG.Rings.ensure) GG.Rings.ensure(); },
    /* v1.83.1: and the pictures of her garden beds */
    function () { if (GG.Beds && GG.Beds.warmPics) GG.Beds.warmPics(); },
    /* v1.72.1: and her own picture, standing, at the size the garden draws
       her, which the first frame in the garden would otherwise draw */
    function () {
      var PA = GG.PlayerArt, P = GG.Player;
      if (PA && PA.sprite && GG.playerLook && P) PA.sprite(GG.playerLook(), P.dir || 'down', -1, false, PA._deviceScale(ctx), false);
    },
    /* v1.101.1: the list of far spots round the house that ten of the
       things to do share (util.js, GG.outerRing), made in a moment of its
       own; it was made in the middle of the first of them to look there,
       which made that the slowest moment of the title */
    function () { if (GG.outerRing) GG.outerRing(); },
    /* v1.110.1: and the other shared lists the widest-looking tables use
       (the far spots, the further spots, and the props out to 2040 and
       2740 px), each in a moment of its own; then what each spot they
       search is like, a few hundred spots a moment (util.js,
       GG.warmSpots). The tables that used to make the slowest moments of
       the title (the soak test, plant parts, the circuit detective) find
       these ready, and so stand exactly where they would have. */
    function () { if (GG.farRing) GG.farRing(); },
    function () { if (GG.fartherRing) GG.fartherRing(); },
    function (W) { if (GG.houseBins) GG.houseBins(W, true); },
    function (W) { if (GG.houseBins) GG.houseBins(W, 2); },
    function (W) { return !!(GG.warmSpots && GG.warmSpots(W, 400)); },
    /* v1.79.1: and last, one a frame, where each of the things to do round
       the house will stand (util.js, GG.prefindStations). Each still shows
       only after its own few seconds in the garden, as before; it is just
       already worked out by then, from the very same things, so it stands
       exactly where it would have. */
    function () { return !!(GG.prefindStations && GG.prefindStations()); }
  ];

  /* ---------- loop ---------- */
  var _workAvg = 8;   // v1.67.1: a running average of a frame's work, in ms
  function loop(now) {
    requestAnimationFrame(loop);
    /* v1.93.1: a screen that refreshes 120 times a second (or more) asks
       for a new picture every 8 ms or so. The garden only needs one about
       every 16 ms to look smooth, so a frame that comes less than 9.5 ms
       after the last one is skipped, and the next one simply takes the
       whole time since. A screen that refreshes 60 or 90 times a second
       never has a frame that close, so nothing changes there. */
    var _gap = now - lastTime;
    if (_gap > 0 && _gap < 9.5) return;
    var _frameT0 = performance.now();
    GG.frameNo = (GG.frameNo | 0) + 1;   // v1.106.1: for the sums kept once a frame (GG.stationStamp)
    var dt = Math.min(0.05, (now - lastTime) / 1000 || 0);
    lastTime = now;
    if (!started) return;
    /* v1.33.2: a phone that wipes the screen's drawing while the game is
       away also forgets the zoom, and the garden then came back drawn tiny
       in one corner (Guin's screenshot). Every half second, check the zoom
       is still set, and the size still matches the screen; mend it if not. */
    if (++_zoomCheck >= 30) { _zoomCheck = 0; checkScreen(); }

    var paused = GG.UI.anyOpen();
    /* v1.60.1: toasts held for the What's new card are let go if the card
       has somehow not come up after a little while of play */
    if (GG.UI._hold && !paused && (GG.UI._holdT -= dt) <= 0) GG.UI.releaseToasts();
    GG.Input.beginFrame();
    if (paused) { GG.Input.x = GG.Input.y = 0; GG.Input.mag = 0; GG.Input.actionPressed = false; }
    else elapsed += dt;

    if (!paused) {
      if (scene === 'world') updateWorld(dt);
      else if (scene === 'house') updateHouse(dt);
      else if (scene === 'cave') updateCave(dt);

      saveTimer -= dt;
      if (saveTimer <= 0) {
        saveTimer = 8;
        GG.Save.data.clock = GG.Time.minutes;
        GG.Save.data.day = GG.Time.day;
        GG.Save.save();
      }
    }

    /* While a panel or a card is open the garden is frozen, so it is drawn
       once and then left alone - no point painting the same picture sixty
       times a second underneath a book (v1.19). */
    if (!paused || !_pausedDrawn) {
      _pausedDrawn = paused;
      ctx.save();
      /* v1.48.1: out in the world the ground is painted over every pixel
         of the screen, and every piece of it is solid, so wiping the
         screen clean first was a whole screen's work thrown away */
      if (scene !== 'world' || GG.World.W < GG.view.w || GG.World.H < GG.view.h) ctx.clearRect(0, 0, GG.view.w, GG.view.h);
      /* one tick per frame, so unused pictures can be told from used (v1.24.5);
         indoors and in the cave too since v1.25.3 */
      if (GG.stampFrame) GG.stampFrame();
      if (scene === 'world') drawWorld(elapsed);
      else if (scene === 'house') drawHouse(elapsed);
      else if (scene === 'cave') drawCave(elapsed);
      drawMoveTarget(elapsed);
      ctx.restore();
    }
    /* paint the next patch of ground before she walks onto it */
    /* v1.65.1: not on a frame that has already had a lot to do (the very
       first one in the garden, say): the ground ahead waits a frame.
       v1.67.1: "a lot" is measured against this phone's usual frame: more
       than twice its running average (and at least 12 ms), or 30 ms. A
       slow phone, whose every frame is busy, still paints ahead as before. */
    var _work = performance.now() - _frameT0;
    var _spare = _work < Math.min(30, Math.max(12, _workAvg * 2));
    _workAvg += (Math.min(_work, 50) - _workAvg) * 0.05;
    if (!paused && scene === 'world' && GG.World.prewarm && dt < 0.034 && _spare) {
      var pdx = lastCamX === null ? 0 : cam.x - lastCamX, pdy = lastCamY === null ? 0 : cam.y - lastCamY;
      lastCamX = cam.x; lastCamY = cam.y;
      GG.World.prewarm(cam, GG.view.w, GG.view.h, pdx, pdy);
    }

    setText($('chip-time'), (GG.view.cssW < 400 ? '' : 'Day ' + GG.Time.day + ' · ') + GG.Time.label() +
      (GG.Time.rain ? ' ☔' : (GG.Time.snow ? ' ❄' : '')));
    var placeNow = scene === 'house' ? 'Home'
      : (scene === 'cave' ? 'The Lava Tube' : GG.World.placeName(GG.Player.x, GG.Player.y));
    setText($('chip-place'), placeNow);
    parkNotice(placeNow);

    /* the sound of the place she is in */
    if (GG.Audio.ready()) {
      GG.Music.setMood(GG.Music.moodForNow(scene));
      GG.Ambience.update(dt, scene, GG.Player.x, GG.Player.y);
      if (paused !== _wasPaused) { _wasPaused = paused; GG.Audio.duck(paused); }
    }
  }
  var _wasPaused = false;

  /* what the prompt calls the thing she is about to pick (v1.18) */
  function pickPrompt(plant) {
    var d = plant && GG.FRUIT_BY_ID[plant.fruit];
    var k = d && d.kind;
    return k === 'flower' ? 'Tap to pick a flower'
      : (k === 'veg' ? 'Tap to pick the vegetable'
        : (k === 'berry' ? 'Tap to pick the berries' : 'Tap to pick the fruit'));
  }

  /* The notice board at Dog's Paradise: every time she walks in, one thing
     worth knowing about how dogs play (v1.18). Checked against Byosiere et
     al. 2016 on the play bow, Bekoff on fair play, Cornell's vet school on
     the zoomies, and the ASPCA on grapes and onions. */
  GG.DOGPARK_FACTS = [
    'Dog\u2019s Paradise! When a dog drops its front end down with its bottom in the air, that is a play bow. It means: let\u2019s play!',
    'Dog\u2019s Paradise! Big dogs often play gently with little ones, and even roll over and let them win. Scientists call it self-handicapping.',
    'Dog\u2019s Paradise! A dog racing round in wild circles has the zoomies. Vets call them frenetic random activity periods, and they are perfectly normal.',
    'Dog\u2019s Paradise! Never share grapes, raisins or onions with a dog. They are poisonous to dogs.',
    'Dog\u2019s Paradise! Always ask a dog\u2019s person before you say hello, and leave dogs that are eating or sleeping alone.'
  ];
  /* v1.20: Guin asked for a Mesa. The sign at the foot of the trail says
     what a mesa is and how to be safe on one. Checked against the USGS and
     NPS on mesas and buttes, and Washington State Parks on Steamboat Rock. */
  GG.MESA_FACTS = [
    'The Mesa! Mesa is the Spanish word for table. It is a hill with steep sides and a flat top, like a giant table.',
    'The Mesa! A hard layer of rock on top, called the caprock, keeps the softer rock underneath from wearing away.',
    'The Mesa! Stay on the trail and well back from the edge. Cliff edges can crumble.',
    'The Mesa! As rain and wind wear a mesa away it gets smaller. A small one with a narrow top is called a butte.',
    'The Mesa! Rattlesnakes rest in rock cracks here. Never put your hands where you cannot see, and bring plenty of water.'
  ];
  var _lastPlace = '', _parkFact = 0, _parkAt = -1e9, _mesaFact = 0, _mesaAt = -1e9;
  function parkNotice(place) {
    if (place === _lastPlace) return;
    var was = _lastPlace;
    _lastPlace = place;
    if (!was) return;
    var now = performance.now();
    if (place === 'The Mesa') {
      if (now - _mesaAt < 30000) return;
      _mesaAt = now;
      GG.UI.toast(GG.MESA_FACTS[_mesaFact++ % GG.MESA_FACTS.length], 5200);
      return;
    }
    if (place !== 'Dog\u2019s Paradise') return;
    if (now - _parkAt < 30000) return;   // not again just for stepping out and back
    _parkAt = now;
    GG.UI.toast(GG.DOGPARK_FACTS[_parkFact++ % GG.DOGPARK_FACTS.length], 5200);
  }

  /* ---------- "update ready" on the title screen ---------- */
  var swReg = null, updateAsked = false, updateReady = false, updateRaf = 0;

  function drawUpdateIcon() {
    var cv = $('update-icon');
    if (!cv) return;
    var c = cv.getContext('2d');
    var start = performance.now();
    cancelAnimationFrame(updateRaf);
    function frame(now) {
      var bar = $('update-bar');
      if (!bar || bar.hidden) return;
      var t = (now - start) / 1000;
      c.clearRect(0, 0, cv.width, cv.height);
      c.fillStyle = 'rgba(242,185,60,0.22)';
      c.beginPath(); c.arc(44, 44, 34 + Math.sin(t * 2) * 2, 0, Math.PI * 2); c.fill();
      GG.BugArt.draw(c, GG.BUG_BY_ID.monarch, 44, 44, 2.4, -Math.PI / 2, t);
      updateRaf = requestAnimationFrame(frame);
    }
    updateRaf = requestAnimationFrame(frame);
  }

  function showUpdate() {
    if (updateReady) return;
    updateReady = true;
    /* v1.100.1: still on the title with nothing else open, a new version is
       put in straight away (the page starts again on it), since nothing is
       lost there; once she is playing it waits for the Update button. At
       most once every two minutes, in case the new version will not take. */
    if (!started && GG.UI.openPanels.every(function (p) { return p === 'screen-title'; }) && autoUpdateOk()) { applyUpdate(null, true); return; }
    var bar = $('update-bar');
    if (bar) { bar.hidden = false; drawUpdateIcon(); }
    var mb = $('menu-update');
    if (mb) mb.hidden = false;
    GG.Sfx.coin();
    if (started) GG.UI.toast('An update is ready! It is in the menu.', 3200);
  }

  function autoUpdateOk() {
    try {
      var t = +(window.sessionStorage.getItem('gg-auto-update') || 0);
      if (Date.now() - t < 120000) return false;
      window.sessionStorage.setItem('gg-auto-update', String(Date.now()));
      return true;
    } catch (e) { return false; }
  }

  function applyUpdate(btn, quiet) {
    if (!quiet) {
      GG.Sfx.click();
      GG.Save.data.clock = GG.Time.minutes;
      GG.Save.data.day = GG.Time.day;
      GG.Save.save();
    }
    updateAsked = true;
    if (btn) { btn.textContent = 'Updating\u2026'; btn.disabled = true; }
    if (swReg && swReg.waiting) swReg.waiting.postMessage({ type: 'SKIP_WAITING' });
    else location.reload();
    setTimeout(function () { location.reload(); }, 4000);   // safety net
  }

  function setupUpdates() {
    var bar = $('update-bar');
    if (bar) {
      $('btn-update').addEventListener('click', function () { applyUpdate($('btn-update')); });
      $('btn-update-later').addEventListener('click', function () {
        GG.Sfx.click(); bar.hidden = true;
      });
    }
    var mb = $('menu-update');
    if (mb) mb.addEventListener('click', function () { applyUpdate(mb); });

    if (!('serviceWorker' in navigator) || location.protocol.indexOf('http') !== 0) return;

    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (updateAsked) location.reload();
    });

    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        swReg = reg;
        var hadController = !!navigator.serviceWorker.controller;
        if (reg.waiting && hadController) showUpdate();
        reg.addEventListener('updatefound', function () {
          var w = reg.installing;
          if (!w) return;
          w.addEventListener('statechange', function () {
            if (w.state === 'installed' && navigator.serviceWorker.controller && reg.waiting) showUpdate();
          });
        });
        function check() { reg.update().catch(function () {}); }
        document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
        setInterval(check, 15 * 60 * 1000);
      }).catch(function () {});
    });
  }

  GG.debugShowUpdate = showUpdate;   // used by the tests
  GG.debugSetScene = setScene;       // used by the tests
  GG.debugScene = function () { return scene; };

  /* ---------- start ---------- */
  function startGame() {
    if (started) {
      GG.UI.close('screen-title');
      return;
    }
    startSound();
    /* v1.20: a garden with no character yet makes one first (a new game, a
       save from before v1.20 - prefilled as Guin - or a friend's visit) */
    if (GG.CharSelect && GG.CharSelect.needed()) {
      if (!GG.CharSelect.isOpen()) GG.CharSelect.open(function () { startGame(); });
      return;
    }
    started = true;
    GG.UI.close('screen-title');
    setScene('world');
    checkNews();
    if (GG.Favours) GG.Favours.start();   // v1.22: today's favours, and the rank already earned
    if (!GG.Save.data.seenIntro) {
      GG.Save.data.seenIntro = true; GG.Save.save();
      setTimeout(function () { GG.UI.toast('Tap where you want to go, or slide your thumb anywhere to walk', 3200); }, 600);
      setTimeout(function () { GG.UI.toast('Tap NET to swing at a bug', 2800); }, 3800);
    }
  }


  /* ---------- settings ---------- */
  var SLIDERS = [['set-music', 'music'], ['set-amb', 'ambience'], ['set-sfx', 'sfx']];

  function refreshSettings() {
    var st = GG.Save.data.settings || (GG.Save.data.settings = GG.Save.readSettings());
    SLIDERS.forEach(function (p) {
      var pct = Math.round((st[p[1]] || 0) * 100);
      $(p[0]).value = pct;
      $(p[0] + '-val').textContent = GG.Save.data.muted ? 'off' : pct + '%';
      $(p[0]).disabled = !!GG.Save.data.muted;
    });
    $('set-mute').textContent = GG.Save.data.muted ? 'Turn sound back on' : 'Turn all sound off';
    $('set-version').textContent = 'Guin\u2019s Garden version ' + (GG.VERSION || '1.0');
    var guest = GG.Save.isGuest();
    $('guest-banner').hidden = !guest;
    $('danger-note').textContent = guest
      ? 'This clears the guest garden only. Guin\u2019s garden is in a different place and is not touched.'
      : 'Starting again forgets every bug and fish, every tank and all your sparkles. There is no way to get them back.';
    hideResetStep2();
  }

  function hideResetStep2() {
    $('reset-step2').hidden = true;
    $('set-reset').hidden = false;
    $('reset-yes').classList.remove('arming');
    clearTimeout(_holdTimer);
  }

  var _holdTimer = null;

  function openSettings() {
    refreshSettings();
    GG.UI.open('screen-settings');
  }

  function wireSettings() {
    SLIDERS.forEach(function (p) {
      $(p[0]).addEventListener('input', function () {
        var v = GG.clamp(parseInt(this.value, 10) / 100, 0, 1);
        GG.Save.data.settings[p[1]] = v;
        $(p[0] + '-val').textContent = Math.round(v * 100) + '%';
        GG.Save.writeSettings();
        GG.Audio.applyVolumes();
      });
      /* a little taste of the level when she lets go */
      $(p[0]).addEventListener('change', function () {
        if (p[1] === 'sfx') GG.Sfx.coin();
      });
    });

    $('set-mute').addEventListener('click', function () {
      GG.Save.data.muted = !GG.Save.data.muted;
      GG.Save.save();
      GG.Audio.applyVolumes();
      if (!GG.Save.data.muted) { GG.Sfx.unlock(); GG.Sfx.click(); startSound(); }
      refreshSettings();
    });

    $('set-whatsnew').addEventListener('click', function () {
      GG.Sfx.click();
      showNews(GG.CHANGELOG.slice(0, 1), true);
    });

    /* Starting over is deliberately awkward: a button, then a question,
       then three seconds of holding the pink one down. */
    $('set-reset').addEventListener('click', function () {
      GG.Sfx.click();
      $('reset-count').textContent = String(GG.Save.totalSpecies() + GG.Save.totalFish());
      $('reset-q').innerHTML = GG.Save.isGuest()
        ? 'Clear this guest garden?'
        : 'Are you sure? There are <span id="reset-count">' +
          (GG.Save.totalSpecies() + GG.Save.totalFish()) + '</span> bugs and fish in the books.';
      $('reset-step2').hidden = false;
      $('set-reset').hidden = true;
    });
    $('reset-no').addEventListener('click', function () { GG.Sfx.click(); hideResetStep2(); });

    var yes = $('reset-yes');
    function armStart(e) {
      if (e && e.preventDefault) e.preventDefault();
      yes.classList.add('arming');
      clearTimeout(_holdTimer);
      _holdTimer = setTimeout(function () {
        yes.classList.remove('arming');
        GG.Save.reset();
        location.reload();
      }, 3000);
    }
    function armStop() {
      yes.classList.remove('arming');
      clearTimeout(_holdTimer);
    }
    yes.addEventListener('mousedown', armStart);
    yes.addEventListener('touchstart', armStart, { passive: false });
    ['mouseup', 'mouseleave', 'touchend', 'touchcancel'].forEach(function (ev) {
      yes.addEventListener(ev, armStop);
    });
    /* a plain click does nothing on its own - it has to be held */
    yes.addEventListener('click', function (e) { e.preventDefault(); });
  }

  /* ---------- what's new ---------- */
  var NEWS_FULL = 3;
  function showNews(entries, manual) {
    if (!entries || !entries.length) {
      if (manual) GG.UI.toast('You are on the newest version');
      return;
    }
    $('news-title').textContent = manual ? 'What\u2019s new' : 'The garden has grown!';
    var body = $('news-body');
    body.innerHTML = '';
    function full(e) {
      body.appendChild(GG.el('div', 'newsver', 'Version ' + e.v + ' \u00b7 ' + e.title));
      e.lines.forEach(function (l) {
        var d = GG.el('div', 'newsline');
        d.innerHTML = '<b>&#10022;</b> ' + l;
        body.appendChild(d);
      });
    }
    /* v1.66.1: after a long gap, three in full and a short list of the rest.
       v1.99.1: the three in full are the newest new things (the versions
       ending in .0), so a speed-up does not take the place of something
       new to do; the speed-ups and fixes are counted underneath. Only when
       there are fewer than three new things do the newest fixes fill in,
       after them. */
    if (entries.length <= NEWS_FULL + 1) { entries.forEach(full); }
    else {
      var isNew = function (e) { return String(e.v).split('.')[2] === '0'; };
      var shown = entries.filter(isNew).slice(0, NEWS_FULL), k;
      for (k = 0; k < entries.length && shown.length < NEWS_FULL; k++) if (shown.indexOf(entries[k]) < 0 && !isNew(entries[k])) shown.push(entries[k]);
      shown.forEach(full);
      var small = 0;
      var box = GG.el('div', 'newsmore');
      box.appendChild(GG.el('div', 'newsver', 'Also new since you last played'));
      entries.forEach(function (e) {
        if (shown.indexOf(e) >= 0) return;
        if (!isNew(e)) { small++; return; }
        box.appendChild(GG.el('div', 'newsbrief', 'Version ' + e.v.replace(/\.0$/, '') + ' \u00b7 ' + e.title));
      });
      if (small) box.appendChild(GG.el('div', 'newsbrief quiet',
        'and ' + small + (small === 1 ? ' speed-up or fix' : ' speed-ups and fixes')));
      var more = GG.el('button', 'btn small', 'Show everything');
      more.id = 'news-more';
      more.addEventListener('click', function () {
        body.innerHTML = '';
        entries.forEach(full);
        body.scrollTop = 0;
      });
      box.appendChild(more);
      body.appendChild(box);
    }
    GG.UI.open('screen-news');
    newsAnim();
  }

  function newsAnim() {
    var cv = $('news-art'); if (!cv) return;
    if (cv.width !== 640 || cv.height !== 180) { cv.width = 640; cv.height = 180; }   // v1.91.1: freed when the card closes
    var c = cv.getContext('2d');
    var start = performance.now();
    var picks = ['monarch', 'firefly', 'dragonfly', 'ladybug', 'hermit_crab', 'sea_star']
      .map(function (id) { return GG.BUG_BY_ID[id]; }).filter(Boolean);
    cancelAnimationFrame(newsAnim._raf);
    function frame(now) {
      if ($('screen-news').classList.contains('hidden')) return;
      var t = (now - start) / 1000;
      var g = c.createLinearGradient(0, 0, 0, cv.height);
      g.addColorStop(0, '#cfeeff'); g.addColorStop(1, '#9ed98a');
      c.fillStyle = g; c.fillRect(0, 0, cv.width, cv.height);
      c.fillStyle = '#8ac462';
      c.beginPath();
      c.moveTo(0, 132); c.quadraticCurveTo(cv.width / 2, 112, cv.width, 132);
      c.lineTo(cv.width, cv.height); c.lineTo(0, cv.height); c.closePath(); c.fill();
      picks.forEach(function (def, i) {
        var x = 60 + i * ((cv.width - 120) / Math.max(1, picks.length - 1));
        var y = 82 + Math.sin(t * 1.6 + i * 1.1) * 22;
        GG.BugArt.draw(c, def, x, y, 2.4, -Math.PI / 2, t + i);
      });
      newsAnim._raf = requestAnimationFrame(frame);
    }
    newsAnim._raf = requestAnimationFrame(frame);
  }

  /* Show the card once, the first time a newer build is opened. */
  function checkNews() {
    var seen = GG.Save.data.version;
    GG.Save.data.version = GG.VERSION;
    GG.Save.save();
    if (!seen) return;                                  // a brand new garden
    if (GG.cmpVersion(seen, GG.VERSION) >= 0) return;   // already up to date
    var list = GG.changesSince(seen);
    /* v1.60.1: any toast in the meantime waits until the card is closed */
    if (list.length) { GG.UI.holdToasts(); setTimeout(function () { showNews(list, false); }, 700); }
  }

  /* ---------- letting a friend play ---------- */
  function refreshGuestChrome() {
    var guest = GG.Save.isGuest();
    $('chip-guest').hidden = !guest;
    $('chip-guest').textContent = guest
      ? (GG.Save.data.guestName || 'Guest') + '\u2019s visit'
      : '';
    $('menu-endguest').hidden = !guest;
    $('btn-guest').textContent = guest ? 'Back to Guin\u2019s garden' : 'Let a friend play';
    $('title-sub').textContent = guest
      ? 'a friend is visiting'
      : 'a gentle bug catching adventure';
  }

  function wireGuest() {
    $('btn-guest').addEventListener('click', function () {
      GG.Sfx.click();
      if (GG.Save.isGuest()) { endGuest(); return; }
      $('guest-name').value = '';
      GG.UI.open('screen-guest');
    });
    $('guest-start').addEventListener('click', function () {
      GG.Sfx.click();
      var name = ($('guest-name').value || '').trim().slice(0, 14) || 'Friend';
      GG.Save.startGuest(name);
      GG.UI.close('screen-guest');
      restartInto();
      GG.UI.toast('Welcome, ' + name + '! This garden is all yours.', 3200);
    });
    $('menu-endguest').addEventListener('click', function () {
      GG.Sfx.click();
      if (window.confirm('Finish the visit? The guest garden is cleared, and Guin\u2019s comes back exactly as she left it.')) {
        endGuest();
      }
    });
  }

  function endGuest() {
    GG.Save.endGuest();
    restartInto();
    GG.UI.toast('Welcome back, ' + (GG.playerName ? GG.playerName() : 'Guin') + '!', 2600);
  }

  /* Reload the world for whichever save slot is now loaded. */
  function restartInto() {
    GG.Time.minutes = GG.Save.data.clock;
    GG.Time.day = GG.Save.data.day;
    GG.Critters.clear();
    GG.Fishing.reset();
    GG.Fishing.swimmers.length = 0;
    GG.Friends.clear();
    GG.Player.reset(GG.World.DOOR.x, GG.World.DOOR.y + 100);
    GG.Friends.loadCompanion();
    GG.UI.refreshHud();
    refreshGuestChrome();
    if (GG.Sky && GG.Sky.isOpen()) GG.Sky.close();
    ['screen-menu', 'screen-settings', 'screen-book', 'screen-terrarium', 'screen-shop'].forEach(function (id) {
      GG.UI.close(id);
    });
    if (!started) { started = true; GG.UI.close('screen-title'); }
    setScene('world');
  }

  /* ---------- starting the sound ---------- */
  function startSound() {
    GG.Sfx.unlock();
    GG.Audio.applyVolumes();
    GG.Music.start();
    GG.Ambience.start();
  }

  function boot() {
    canvas = $('game');
    ctx = canvas.getContext('2d');
    if (GG.watchMatrix) GG.watchMatrix(ctx);   // v1.43.1: the plants ask for its matrix without making a new one each time
    /* A guest visit survives a reload, so nobody is dumped into Guin's
       garden halfway through their turn. */
    GG.Save.setSlot(GG.Save.rememberedSlot());
    GG.Save.load();
    GG.Time.minutes = GG.Save.data.clock;
    GG.Time.day = GG.Save.data.day;
    GG.World.build();
    GG.Orchard.assign();
    GG.Player.reset(GG.World.DOOR.x, GG.World.DOOR.y + 100);
    GG.Friends.loadCompanion();
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', function () { setTimeout(resize, 250); });

    GG.Input.init($('app'), $('stick'), $('knob'), $('btn-a'), $('btn-fish'), $('btn-friend'));
    GG.UI.init();
    if (GG.Sky) GG.Sky.init();   // v1.21
    if (GG.MoonDiary) GG.MoonDiary.init();   // v1.55: the Moon diary, in the night sky
    if (GG.Favours) GG.Favours.init();   // v1.22
    if (GG.Beds) { GG.Beds.init(); GG.Beds.onPick = bedPicked; }   // v1.25
    if (GG.MothSheet) GG.MothSheet.init();   // v1.26
    if (GG.Hotel) GG.Hotel.init();   // v1.29
    if (GG.Under) GG.Under.init();   // v1.27: logs and stones to look under
    if (GG.Dip) GG.Dip.init();   // v1.30: pond dipping
    if (GG.Tracks) GG.Tracks.init();   // v1.32: animal tracks
    if (GG.Rocks) GG.Rocks.init();   // v1.33: rock hounding
    if (GG.Leaves) GG.Leaves.init();   // v1.34: leaf detective
    if (GG.Twigs) GG.Twigs.init();     // v1.52: winter twigs
    if (GG.FeederWatch) GG.FeederWatch.init();   // v1.41: Feeder Watch
    if (GG.IcePond) GG.IcePond.init();   // v1.42: under the ice
    if (GG.ConeFeeder) GG.ConeFeeder.init();   // v1.45: pine cone feeders
    if (GG.Sledge) GG.Sledge.init();   // v1.47: sledging
    if (GG.WinterBath) GG.WinterBath.init();   // v1.48: the bird bath in winter
    if (GG.SnowDepth) GG.SnowDepth.init();   // v1.49: measuring the snow
    if (GG.Shadow) GG.Shadow.init();         // v1.53: the noon shadow stick
    if (GG.Nests) GG.Nests.init();           // v1.54: old nests in the winter trees
    if (GG.SeedTower) GG.SeedTower.init();   // v1.56: the seed tower
    if (GG.Rings) GG.Rings.init();           // v1.57: tree rings on the stumps
    if (GG.WinterPlans) GG.WinterPlans.init();   // v1.58: winter plans
    if (GG.TrailCam) GG.TrailCam.init();         // v1.59: the trail camera
    if (GG.Pellets) GG.Pellets.init();           // v1.60: owl pellets
    if (GG.Lichens) GG.Lichens.init();           // v1.61: the lichen stone
    if (GG.Evergreens) GG.Evergreens.init();     // v1.62: the evergreen trail
    if (GG.Clouds) GG.Clouds.init();             // v1.63: cloud spotting
    if (GG.Galls) GG.Galls.init();               // v1.64: the gall detective
    if (GG.Feathers) GG.Feathers.init();         // v1.65: the feather finder
    if (GG.IceArt) GG.IceArt.init();             // v1.66: ice suncatchers
    if (GG.Stash) GG.Stash.init();               // v1.67: the squirrel's stash
    if (GG.Compost) GG.Compost.init();           // v1.68: the compost heap
    if (GG.Beaks) GG.Beaks.init();           // v1.69: the beak buffet
    if (GG.Bark) GG.Bark.init();             // v1.70: bark rubbings
    if (GG.Socks) GG.Socks.init();           // v1.71: the sock walk
    if (GG.Wind) GG.Wind.init();             // v1.72: the wind watch
    if (GG.Moss) GG.Moss.init();             // v1.73: the water bear hunt
    if (GG.Bean) GG.Bean.init();             // v1.74: the bean jar
    if (GG.Bottle) GG.Bottle.init();         // v1.75: the cone in a bottle
    if (GG.Prism) GG.Prism.init();           // v1.76: the rainbow maker
    if (GG.Compass) GG.Compass.init();       // v1.77: the leaf compass
    if (GG.Band) GG.Band.init();             // v1.78: the bottle band
    if (GG.Choice) GG.Choice.init();         // v1.79: the pill bug choice box
    if (GG.Spores) GG.Spores.init();         // v1.80: spore prints
    if (GG.Soil) GG.Soil.init();         // v1.81: the soil jar
    if (GG.Melt) GG.Melt.init();         // v1.82: the ice melt race
    if (GG.Blubber) GG.Blubber.init();   // v1.83: the blubber glove
    if (GG.Cabbage) GG.Cabbage.init();   // v1.84: the cabbage colour test
    if (GG.Layers) GG.Layers.init();   // v1.85: the density tower
    if (GG.Balloon) GG.Balloon.init();   // v1.87: the static balloon
    if (GG.Pendulum) GG.Pendulum.init();   // v1.88: the pendulum race
    if (GG.Heli) GG.Heli.init();   // v1.89: the helicopter drop
    if (GG.Tele) GG.Tele.init();   // v1.92: the cup telephone
    if (GG.Tub) GG.Tub.init();   // v1.93: the sink or float tub
    if (GG.Pepper) GG.Pepper.init();   // v1.94: the pepper dish
    if (GG.Chroma) GG.Chroma.init();   // v1.96: the colour detective
    if (GG.Ramp) GG.Ramp.init();   // v1.98: the ramp race
    if (GG.Bulb) GG.Bulb.init();   // v1.99: the bulb tester
    if (GG.Dissolve) GG.Dissolve.init();   // v1.100: will it dissolve?
    if (GG.Magnet) GG.Magnet.init();   // v1.101: the magnet test
    if (GG.Soak) GG.Soak.init();   // v1.102: the soak test
    if (GG.Torch) GG.Torch.init();   // v1.103: the torch test
    if (GG.Mirror) GG.Mirror.init();   // v1.104: the mirror puzzle
    if (GG.Parts) GG.Parts.init();   // v1.105: parts of a plant
    if (GG.BugKey) GG.BugKey.init();   // v1.106: the minibeast key
    if (GG.ShapeRace) GG.ShapeRace.init();   // v1.108: the shape race
    if (GG.States) GG.States.init();   // v1.109: solid, liquid or gas
    if (GG.Circuits) GG.Circuits.init();   // v1.110: the circuit detective
    if (GG.Lever) GG.Lever.init();   // v1.111: the lever lift
    if (GG.Gears) GG.Gears.init();   // v1.112: the gear train
    if (GG.Pulley) GG.Pulley.init();   // v1.113: the pulley lift
    if (GG.Changes) GG.Changes.init();   // v1.114: can it change back?
    if (GG.Today) GG.Today.init();   // v1.86: things to do today, in the Garden Menu
    if (GG.Notebook) GG.Notebook.init();   // v1.95: my science notebook, in the Garden Menu
    if (GG.Quiz) GG.Quiz.init();   // v1.97: the quiz of the day, in the notebook
    if (GG.UnderSnow) GG.UnderSnow.init();   // v1.50: life under the snow
    if (GG.Snow) GG.Snow.init();   // v1.35: snow days
    if (GG.Flakes) GG.Flakes.init();   // v1.36: the snowflake lens
    GG.UI.openPanels.push('screen-title');
    GG.UI.refreshHud();
    GG.Terrarium.initEvents();
    titleAnim();

    $('btn-play').addEventListener('click', function () { GG.Sfx.click(); startGame(); });
    /* v1.20: "My character", on the title and in the Garden Menu */
    if ($('btn-char')) $('btn-char').addEventListener('click', function () {
      GG.Sfx.click(); startSound();
      GG.CharSelect.open(function () { startGame(); });
    });
    if ($('menu-char')) $('menu-char').addEventListener('click', function () {
      GG.Sfx.click(); GG.UI.close('screen-menu'); GG.CharSelect.open();
    });
    $('btn-howto').addEventListener('click', function () { GG.Sfx.click(); GG.UI.open('screen-help'); });
    $('btn-settings').addEventListener('click', function () { GG.Sfx.click(); startSound(); openSettings(); });
    /* v1.19 (David): the Garden Menu gets out of the way when Settings or
       How to play opens, rather than sitting on top of it */
    $('menu-settings').addEventListener('click', function () { GG.Sfx.click(); GG.UI.close('screen-menu'); openSettings(); });
    wireSettings();
    wireGuest();
    /* v1.20: a visiting friend makes a character of their own (runs after
       wireGuest's handler has started the guest garden) */
    $('guest-start').addEventListener('click', function () {
      if (GG.CharSelect && GG.Save.isGuest() && GG.CharSelect.needed()) GG.CharSelect.open();
    });
    refreshGuestChrome();
    $('btn-menu').addEventListener('click', function () {
      GG.Sfx.click();
      var found = 0, total = 0;
      (GG.Book.BOOKS || []).forEach(function (b) { found += b.found(); total += b.list().length; });
      $('menu-progress').textContent = found + ' of ' + total + ' pages in your Critter Compendium';
      $('menu-place').textContent = 'Day ' + GG.Time.day + ' · ' + GG.Time.phaseName() +
        ' · ✦ ' + GG.Save.data.sparkles;
      if ($('map-me')) $('map-me').textContent = GG.playerName ? GG.playerName() : 'Guin';
      /* v1.96.1: how many of the things to do near the house are still
         waiting today, on the button for the list */
      var tdb = $('menu-today'), tdn = GG.Today && GG.Today.waiting ? GG.Today.waiting().length : 0;
      if (tdb) tdb.textContent = tdn ? 'Things to do today (' + tdn + ' waiting)' : 'Things to do today';
      GG.UI.open('screen-menu');
      drawMinimap();
    });
    $('menu-book').addEventListener('click', function () { GG.Sfx.click(); GG.UI.close('screen-menu'); GG.Book.open(); });
    $('menu-help').addEventListener('click', function () { GG.Sfx.click(); GG.UI.close('screen-menu'); GG.UI.open('screen-help'); });

    GG.UI.onCatchClosed = function () { swingChecked = true; };
    GG.UI.onWarningClosed = function () { swingChecked = true; };
    GG.Friends.onFriend = function (def, isNew, reward) {
      GG.UI.showFriend(def, isNew, reward);
      if (GG.Favours) GG.Favours.note('friend', def);   // v1.22
    };

    /* v1.33.1: the pictures kept outside the save - the ground, the trees
       and plants, the girl's poses - all painted again, fresh, when asked */
    GG.onFreshPictures(function () {
      var W = GG.World;
      if (W) { if (W.chunks) W.chunks.clear(); W._stampCache = null; W._spare = null; W._job = null; W._dapple = null; }
      if (GG.House) GG.House._cache = null;
      if (GG.Tracks && GG.Tracks._pics) GG.Tracks._pics.clear();
      if (GG.Rocks && GG.Rocks._pics) GG.Rocks._pics.clear();
      if (GG.Leaves && GG.Leaves._pics) GG.Leaves._pics.clear();
      if (GG.Yard && GG.Yard.list) GG.Yard.list.forEach(function (e) { e.key = null; });
      if (GG.YardArt) GG.YardArt._glow = null;
      if (GG.PlayerArt && GG.PlayerArt.invalidate) GG.PlayerArt.invalidate();
      _mapBase = null;
      _pausedDrawn = false;
    });

    document.addEventListener('visibilitychange', function () {
      if (GG.Audio && GG.Audio.pause) GG.Audio.pause(document.hidden);   // v1.34.1
      if (document.hidden) {
        GG.Save.data.clock = GG.Time.minutes;
        GG.Save.data.day = GG.Time.day;
        GG.Save.save();
      } else {
        lastTime = performance.now();
        resize();   // v1.33.2: the zoom and the size, set afresh
        /* v1.33.1: back from the background. A phone may have spoiled the
           pictures it kept while the game was away (Guin's bamboo grove
           came back as coloured static), so paint them all again. */
        GG.freshPictures();
      }
    });
    /* v1.33.1: the phone lost the screen's drawing (its graphics were
       reset): the kept pictures went with it, so paint them all again */
    canvas.addEventListener('contextlost', function () { GG.freshPictures(); });
    /* v1.33.2: a restored drawing has lost its zoom too - without this the
       garden was drawn small in the top corner with dark all round it */
    canvas.addEventListener('contextrestored', function () { resize(); GG.freshPictures(); });
    window.addEventListener('pageshow', function (e) { if (e.persisted) { resize(); GG.freshPictures(); } });

    requestAnimationFrame(function (t) { lastTime = t; loop(t); });

    setupUpdates();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window.GG = window.GG || {});
