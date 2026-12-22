/* Guin's Garden - v1.189: Rain, snow, freezing rain or hail?

   A little weather window on a stand: a cloud on a wire over a tiny
   puddle and a snowy patch. Each day three cards come up, one at a time,
   out of twelve: warm all the way down, melted on the way, too heavy to
   float, cold all the way down, beautiful shapes, frosty graupel,
   freezing as it lands, a thin cold layer at the bottom, icy roads,
   carried upwards, as big as a golf ball, and layers of ice. She says
   whether it is rain, snow, freezing rain or hail. Then it falls from the
   cloud, and the strip at the side shows where the air is above or below
   freezing on the way down.
   Every fact was checked (December 2026):
   - NOAA NESDIS SciJinks, "What Is Precipitation?": rain falls when
     temperatures in the air and at the surface are above freezing (0 C);
     it can start as water droplets or ice crystals in a cloud but always
     falls as liquid water; snow falls when all the air between the cloud
     and the surface is below freezing, and snowflakes have unique and
     beautiful shapes; freezing rain falls like rain, but freezes as soon
     as it touches the ground: it starts as ice crystals that melt in a
     layer of above-freezing air, and a thin layer of below-freezing air at
     the surface freezes the drops when they land; hail is balls of ice
     that can even put dents in cars, made in thunderstorm clouds: water
     droplets are pushed upward, where it is colder, and freeze, and the
     hailstones grow as more droplets freeze onto them; graupel is a
     frosty kind of snow, made when snow crystals in the cloud collide
     with very cold water droplets, which freeze loosely onto them.
   - NOAA NESDIS SciJinks, "What Makes It Rain?": clouds are made of water
     droplets, which grow, and when they get too heavy to stay in the
     cloud they fall to Earth as rain.
   - National Weather Service, Amarillo, "Winter Precipitation Types":
     with a deep melting layer above the surface and a shallow freezing
     layer just above it, the snowflake melts completely and there is not
     enough time for the drops to freeze, so they freeze on contact with
     the surface, which can make conditions very hazardous.
   - NOAA National Severe Storms Laboratory, "Severe Weather 101: Hail
     Basics": hail is solid ice that forms inside thunderstorm updrafts,
     when raindrops are carried upward; hailstones grow as drops of water
     freeze onto them; they can have layers of clear and cloudy ice; a
     golf ball sized hailstone is 1 3/4 inches (about 4.4 cm) across.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.precip = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, oval = GG.dr.ell0;
  var TAU = Math.PI * 2;
  var WAIT = 3525;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var WARM = '#f0a050', COLD = '#5a9ae0';
  var KINDS = [
    { id: 'rain', name: 'Rain', short: 'Rain', secret: 'Lands as water' },
    { id: 'snow', name: 'Snow', short: 'Snow', secret: 'Cold all the way' },
    { id: 'freezing', name: 'Freezing rain', short: 'Freezing rain', secret: 'Freezes as it lands' },
    { id: 'hail', name: 'Hail', short: 'Hail', secret: 'Ice from a storm' }
  ];
  /* the air on the way down for each kind, from the cloud to the ground:
     a list of [how far down it reaches, warm?] */
  var AIR = {
    rain: [[1, true]],
    snow: [[1, false]],
    freezing: [[0.2, false], [0.84, true], [1, false]],
    hail: [[0.4, false], [1, true]]
  };
  /* look: what the picture shows before she answers */
  var CARDS = [
    { id: 'warm', k: 'rain', name: 'Warm all the way', look: 'strip', ask: 'The air is above freezing all the way from the cloud down to the ground.',
      says: 'Rain! When the air and the ground are above freezing, it falls as drops of water.' },
    { id: 'melted', k: 'rain', name: 'Melted on the way', look: 'melt', ask: 'It starts as ice crystals in the cloud, melts in warm air, and the ground is warm too.',
      says: 'Rain! Rain can start as ice crystals in a cloud, but it always lands as liquid water.' },
    { id: 'heavy', k: 'rain', name: 'Too heavy to float', look: 'droplets', ask: 'On a warm day, water droplets in a cloud grow until they are too heavy to stay up.',
      says: 'Rain! Clouds are made of tiny water droplets. When they grow too heavy to stay in the cloud, they fall as rain.' },
    { id: 'cold', k: 'snow', name: 'Cold all the way', look: 'strip', ask: 'All the air between the cloud and the ground is below freezing.',
      says: 'Snow! Snow falls when all the air from the cloud to the ground is below freezing.' },
    { id: 'shapes', k: 'snow', name: 'Beautiful shapes', look: 'flake', ask: 'Look closely at each piece that lands and you can see its own beautiful shape.',
      says: 'Snow! Look closely at snowflakes and you can see their beautiful shapes.' },
    { id: 'graupel', k: 'snow', name: 'Frosty graupel', look: 'graupel', ask: 'Ice crystals in the cloud bump into very cold drops of water, which freeze loosely onto them.',
      says: 'Snow! That is graupel, a frosty kind of snow, with the drops frozen loosely onto the crystals.' },
    { id: 'lands', k: 'freezing', name: 'Freezes as it lands', look: 'branch', ask: 'It falls like rain, but as soon as it touches the cold ground it turns to ice.',
      says: 'Freezing rain! It falls like rain, but freezes as soon as it touches the ground.' },
    { id: 'thin', k: 'freezing', name: 'A thin cold layer', look: 'strip', ask: 'Ice crystals melt in a deep layer of warm air, but a thin layer just above the ground is below freezing.',
      says: 'Freezing rain! The drops have no time to freeze in the thin cold layer, so they freeze when they land.' },
    { id: 'icy', k: 'freezing', name: 'Icy roads', look: 'road', ask: 'Drops of water freeze the moment they land on roads and paths, and make them dangerous.',
      says: 'Freezing rain! The drops freeze on contact with the ground, which can make roads and paths very dangerous.' },
    { id: 'updraft', k: 'hail', name: 'Carried upwards', look: 'storm', ask: 'In a thunderstorm, strong winds carry raindrops up high where it is colder, and they freeze.',
      says: 'Hail! Hail forms inside thunderstorms, when raindrops are carried up into colder air and freeze.' },
    { id: 'golf', k: 'hail', name: 'Big as a golf ball', look: 'stones', ask: 'Balls of ice fall from a storm cloud, some as big as a golf ball and able to dent a car.',
      says: 'Hail! Hailstones grow as more water freezes onto them. A golf ball sized one is about 4.4 centimetres across.' },
    { id: 'layers', k: 'hail', name: 'Layers of ice', look: 'cut', ask: 'Cut in half, a ball of ice shows rings of clear ice and cloudy ice.',
      says: 'Hail! Hailstones can have layers of clear and cloudy ice inside.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'rain', q: 'When does rain fall?',
      opts: ['When the air and the ground are above freezing', 'Only at night', 'When the air is below freezing all the way down'], right: 0,
      why: 'Rain falls when the air and the ground are above freezing, 0 degrees Celsius.' },
    { id: 'snow', q: 'When does snow fall?',
      opts: ['When all the air down to the ground is below freezing', 'Only on mountains', 'When the ground is warm'], right: 0,
      why: 'Snow falls when all the air from the cloud to the ground is below freezing.' },
    { id: 'freezing', q: 'What happens to freezing rain when it lands?',
      opts: ['It turns to ice', 'It bounces like a ball', 'It turns into snow'], right: 0,
      why: 'Freezing rain falls like rain, but freezes as soon as it touches the cold ground.' },
    { id: 'hail', q: 'Where does hail form?',
      opts: ['In thunderstorm clouds', 'On cold ground', 'In rivers'], right: 0,
      why: 'Hail forms inside thunderstorm clouds, where strong winds carry raindrops up into colder air.' },
    { id: 'grow', q: 'How do hailstones grow bigger?',
      opts: ['More water freezes onto them', 'They melt together', 'They pick up dust'], right: 0,
      why: 'Hailstones grow as more drops of water freeze onto them, until they fall.' },
    { id: 'clouds', q: 'What are clouds made of?',
      opts: ['Tiny drops of water or ice', 'Smoke', 'Cotton wool'], right: 0,
      why: 'Clouds are made of tiny water droplets, or ice crystals when it is cold enough.' },
    { id: 'start', q: 'Rain can start in the cloud as...',
      opts: ['Ice crystals', 'Hailstones', 'Grains of sand'], right: 0,
      why: 'Rain can start as water droplets or ice crystals in a cloud, but it always lands as liquid water.' },
    { id: 'graupel', q: 'What is graupel?',
      opts: ['A frosty kind of snow', 'A kind of rainbow', 'A very big, heavy hailstone'], right: 0,
      why: 'Graupel is a frosty kind of snow, made when very cold drops of water freeze loosely onto snow crystals.' }
  ];
  GG.PRECIP_FACTS = [
    'Rain, snow, freezing rain and hail are all water falling from clouds. Which one comes depends on how warm or cold the air is on the way down.',
    'Rain falls when the air and the ground are above freezing, 0 degrees Celsius. It can start as ice crystals in a cloud, but it always lands as water.',
    'Clouds are made of tiny water droplets. When they grow too heavy to stay in the cloud, they fall to Earth as rain.',
    'Snow falls when all the air between the cloud and the ground is below freezing.',
    'Freezing rain falls like rain, but freezes as soon as it touches the cold ground. It can make roads and paths very dangerous.',
    'Hail forms inside thunderstorm clouds, when raindrops are carried up into colder air and freeze. Hailstones grow as more water freezes onto them.',
    'Hailstones can be big enough to dent a car. A golf ball sized one is about 4.4 centimetres across.',
    'Cut in half, a hailstone can show layers of clear ice and cloudy ice.',
    'Graupel is a frosty kind of snow, made when very cold drops of water freeze loosely onto snow crystals.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('precip', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  /* white words on a dark band, so they read on snow as well as sky */
  function label(c, s, x, y, mw) {
    cfont(c, '800 16px Nunito, sans-serif');
    var w = Math.min(c.measureText(s).width, mw || 300) + 18;
    c.fillStyle = 'rgba(20,30,44,0.62)';
    c.beginPath(); c.roundRect ? c.roundRect(x - w / 2, y - 12, w, 24, 12) : c.rect(x - w / 2, y - 12, w, 24); c.fill();
    c.fillStyle = '#ffffff'; c.fillText(s, x, y + 1, mw || 300);
  }
  function cloud(c, x, y, w, dark) {
    c.fillStyle = dark ? '#5a6070' : '#e8ecf2';
    oval(c, x, y, w * 0.5, w * 0.15); oval(c, x - w * 0.22, y - w * 0.06, w * 0.22, w * 0.13);
    oval(c, x + w * 0.08, y - w * 0.09, w * 0.26, w * 0.16); oval(c, x + w * 0.3, y - w * 0.03, w * 0.18, w * 0.1);
  }
  function drop(c, x, y, s, col) {
    c.fillStyle = col || '#4a90d8';
    c.beginPath(); c.moveTo(x, y - s * 1.6);
    c.quadraticCurveTo(x + s, y - s * 0.2, x, y + s);
    c.quadraticCurveTo(x - s, y - s * 0.2, x, y - s * 1.6); c.fill();
  }
  function flake(c, x, y, r, col) {
    nib(c, col || '#ffffff', Math.max(1, r * 0.18));
    for (var i = 0; i < 6; i++) {
      var a = i * Math.PI / 3, ex = x + Math.cos(a) * r, ey = y + Math.sin(a) * r;
      sline(c, x, y, ex, ey);
      var bx = x + Math.cos(a) * r * 0.55, by = y + Math.sin(a) * r * 0.55;
      sline(c, bx, by, bx + Math.cos(a + 0.7) * r * 0.3, by + Math.sin(a + 0.7) * r * 0.3);
      sline(c, bx, by, bx + Math.cos(a - 0.7) * r * 0.3, by + Math.sin(a - 0.7) * r * 0.3);
    }
  }
  function stone(c, x, y, r, fill) {
    c.fillStyle = fill || '#eef4fa'; circ(c, x, y, r);
    nib(c, 'rgba(120,150,180,0.8)', Math.max(1, r * 0.12)); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.9)'; circ(c, x - r * 0.35, y - r * 0.35, r * 0.28);
  }
  /* the strip at the side of the window: warm and cold air on the way down */
  function strip(c, k, x, y0, y1, a) {
    var L = AIR[k], top = y0;
    c.save(); c.globalAlpha *= a;
    for (var i = 0; i < L.length; i++) {
      var bot = y0 + (y1 - y0) * L[i][0];
      rect(c, L[i][1] ? WARM : COLD, x, top, 22, bot - top);
      top = bot;
    }
    nib(c, 'rgba(255,255,255,0.8)', 2); c.strokeRect(x, y0, 22, y1 - y0);
    c.restore();
  }
  function sky(c, storm) {
    var g = c.createLinearGradient(0, 40, 0, 300);
    g.addColorStop(0, storm ? '#3a4458' : '#8aa4c0'); g.addColorStop(1, storm ? '#6a7488' : '#c4d4e4');
    c.fillStyle = g; c.fillRect(10, 40, 400, 296);
  }
  function groundOf(c, k, t) {
    /* grass, a puddle, a snowy patch or a glaze of ice */
    c.fillStyle = k === 'snow' ? '#f4f8fc' : '#5a8a46'; c.fillRect(10, 300, 400, 36);
    if (k === 'rain') { c.fillStyle = 'rgba(80,140,210,0.7)'; oval(c, 260, 314, 60, 8); }
    if (k === 'freezing') { c.fillStyle = 'rgba(210,235,255,' + (0.4 + 0.5 * clamp(t / 2, 0, 1)) + ')'; c.fillRect(10, 298, 400, 6); }
  }
  /* things falling from the cloud, t seconds in */
  function falling(c, k, t) {
    for (var i = 0; i < 18; i++) {
      var x = 70 + (i * 53) % 300, sp = k === 'hail' ? 150 : k === 'snow' ? 50 : 120;
      var y = 120 + ((t * sp + i * 37) % 180), land = y > 292;
      if (k === 'snow') { flake(c, x + Math.sin(t * 2 + i) * 6, Math.min(y, 296), 7); continue; }
      if (k === 'hail') {
        var b = land ? 296 - Math.abs(Math.sin((y - 292) * 0.2)) * 10 : y;
        stone(c, x, b, 6); continue;
      }
      if (k === 'freezing' && y > 270) { drop(c, x, Math.min(y, 294), 5, '#cfe6fa'); continue; }
      if (y > 296) continue;
      drop(c, x, y, 5);
    }
  }

  /* draws a card's picture; t is the time into the run */
  function scene(c, C, t, play) {
    c.fillStyle = '#24303e'; c.fillRect(0, 0, CW, CH);
    rect(c, '#b8c4d0', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineCap = 'round'; c.lineJoin = 'round';
    var storm = C.k === 'hail', e = play ? clamp((t - 0.3) / 0.6, 0, 1) : 0;
    sky(c, storm);
    groundOf(c, play ? C.k : (C.look === 'road' || C.look === 'branch' ? 'freezing' : 'none'), play ? t : 2);
    if (!play) {
      switch (C.look) {
        case 'strip':
          cloud(c, 200, 100, 200, false);
          strip(c, C.k, 360, 110, 300, 1);
          label(c, 'below freezing', 130, 160, 160); label(c, 'above freezing', 130, 250, 160);
          rect(c, COLD, 42, 153, 14, 14); rect(c, WARM, 42, 243, 14, 14);
          break;
        case 'melt':
          cloud(c, 210, 100, 220, false);
          rect(c, 'rgba(240,160,80,0.35)', 10, 176, 400, 124);
          for (var i = 0; i < 5; i++) { flake(c, 120 + i * 45, 148, 10, '#ffffff'); drop(c, 120 + i * 45, 250, 7); }
          nib(c, 'rgba(255,255,255,0.8)', 2); for (i = 0; i < 5; i++) sline(c, 120 + i * 45, 166, 120 + i * 45, 228);
          break;
        case 'droplets':
          cloud(c, 210, 140, 300, false);
          for (i = 0; i < 24; i++) { c.fillStyle = 'rgba(70,140,210,0.8)'; circ(c, 100 + (i * 41) % 220, 110 + (i * 23) % 60, 2 + (i % 4)); }
          break;
        case 'flake': flake(c, 210, 180, 80, '#ffffff'); break;
        case 'graupel':
          flake(c, 210, 180, 60, '#ffffff');
          for (i = 0; i < 14; i++) { var a = i * 0.9, r = 20 + (i * 13) % 40; c.fillStyle = '#eaf2fa'; circ(c, 210 + Math.cos(a) * r, 180 + Math.sin(a) * r, 6); }
          break;
        case 'branch':
          nib(c, '#5a3a22', 10); sline(c, 30, 220, 390, 190);
          nib(c, 'rgba(210,235,255,0.85)', 4); sline(c, 30, 214, 390, 184);
          for (i = 0; i < 8; i++) { c.fillStyle = 'rgba(210,235,255,0.9)'; c.beginPath(); c.moveTo(60 + i * 44, 224 - i * 3.6); c.lineTo(66 + i * 44, 224 - i * 3.6); c.lineTo(63 + i * 44, 248 - i * 3.6); c.fill(); }
          for (i = 0; i < 6; i++) drop(c, 80 + i * 50, 100 + (i % 3) * 24, 7);
          break;
        case 'road':
          c.fillStyle = '#4a4a52'; c.beginPath(); c.moveTo(150, 300); c.lineTo(270, 300); c.lineTo(410, 336); c.lineTo(10, 336); c.fill();
          c.fillStyle = 'rgba(210,235,255,0.55)'; c.beginPath(); c.moveTo(150, 300); c.lineTo(270, 300); c.lineTo(410, 336); c.lineTo(10, 336); c.fill();
          for (i = 0; i < 6; i++) drop(c, 80 + i * 50, 120 + (i % 3) * 34, 7);
          break;
        case 'storm':
          cloud(c, 210, 118, 320, true);
          nib(c, 'rgba(255,255,255,0.75)', 4);
          for (i = 0; i < 3; i++) { var ax = 150 + i * 60; sline(c, ax, 250, ax, 160); sline(c, ax, 160, ax - 10, 174); sline(c, ax, 160, ax + 10, 174); }
          break;
        case 'stones':
          cloud(c, 210, 112, 300, true);
          stone(c, 140, 250, 10); stone(c, 210, 240, 22); stone(c, 280, 262, 7); stone(c, 330, 250, 14);
          break;
        case 'cut':
          for (i = 5; i >= 1; i--) { c.fillStyle = i % 2 ? '#f4f8fc' : '#c4d8ec'; circ(c, 210, 180, i * 18); }
          break;
      }
    } else {
      /* the cloud, what falls from it, and the air on the way down */
      cloud(c, 200, storm ? 112 : 96, storm ? 300 : 220, storm);
      if (storm) { nib(c, 'rgba(255,255,255,' + 0.6 * e + ')', 3); for (var j = 0; j < 2; j++) { var ux = 150 + j * 120; sline(c, ux, 200, ux, 130); sline(c, ux, 130, ux - 8, 142); sline(c, ux, 130, ux + 8, 142); } }
      c.save(); c.globalAlpha = e; falling(c, C.k, t); c.restore();
      strip(c, C.k, 380, 110, 300, e);
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, C.k === 'rain' ? 'warm all the way down' : C.k === 'snow' ? 'cold all the way down' : C.k === 'freezing' ? 'it freezes as it lands' : 'up and down in a thunderstorm', 190, 318, 330);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side */
  function icon(c, id, x, y) {
    if (id === 'rain') drop(c, x, y + 2, 6);
    else if (id === 'snow') flake(c, x, y, 9, '#6a8ab0');
    else if (id === 'freezing') { drop(c, x, y - 1, 5, '#4a90d8'); rect(c, '#8ec2ec', x - 10, y + 7, 20, 4); }
    else stone(c, x, y, 8, '#c4d6ea');
  }
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which is it?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 140 + i * 46, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 430, y - 20, 156, 40);
      icon(c, K.id, 451, y);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 16px Nunito, sans-serif'); c.fillText(K.short, 526, y + 1, 110);
    }
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var PQ = GG.Precip = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, precip: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 116, -1180, -300, 5, true, 2); },
    labelOf: function () { return ['WEATHER', 'weather window']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out what falls from the cloud on each card' : 'Tap to look at today\u2019s weather cards';
    },

    /* ---------- in the world ---------- */
    /* a little window on a stand: a cloud on a wire over a tiny puddle and
       a snowy patch. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#5a4a3a'; c.fillRect(-17, -46, 34, 30);
        c.fillStyle = '#a8c4dc'; c.fillRect(-15, -44, 30, 26);
        c.fillStyle = '#eef2f8'; c.beginPath(); c.ellipse(-2, -38, 9, 4, 0, 0, TAU); c.ellipse(4, -40, 6, 4, 0, 0, TAU); c.fill();
        c.fillStyle = '#4a90d8'; c.fillRect(-8, -32, 1.6, 4); c.fillRect(-2, -30, 1.6, 4); c.fillRect(4, -33, 1.6, 4);
        c.fillStyle = '#5a8a46'; c.fillRect(-15, -22, 30, 4);
        c.fillStyle = 'rgba(80,140,210,0.9)'; c.fillRect(-12, -22, 10, 2);
        c.fillStyle = '#f4f8fc'; c.fillRect(2, -23, 11, 3);
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('pq-stage');
      var c = GG.dr.ctx(this, v, cv), now = Date.now();
      if (!c) return;
      var t = GG.dr.cardAt(this, v, now, RUN, HOLD, cardOf, order), C = v._C;
      if (t === null) return;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      if (play) effect(c, C, f);
      else { c.fillStyle = '#f0b030'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 508, 180); }
      c.restore();
      if (t >= RUN) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      GG.dr.cardLabel(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      GG.dr.topCards(c, order(), C, G, v, 'k', 12, 152);
    }
  };
  GG.pickTable(PQ, {
    key: 'precip', pre: 'pq', per: PER_DAY, order: order, qs: QS, facts: GG.PRECIP_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Water falls from clouds in different ways. Which one comes depends on how warm or cold the air is on the way down, and hail comes from thunderstorms. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it rain, snow, freezing rain or hail?';
    },
    run: 'Watch it fall\u2026', more: 'And a question about what falls from clouds:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the weather window: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(PQ, { key: 'precip', pre: 'pq', hint: 'Near here there is a little weather window. Is each card rain, snow, freezing rain or hail?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
