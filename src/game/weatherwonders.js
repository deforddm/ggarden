/* Guin's Garden - v1.444: Petrichor, virga, sunshower or diamond dust?

   A board of four small wonders of the weather: petrichor, virga,
   sunshowers and diamond dust. Each day three cards come up, each about
   one of them, and she says which it is about. On the board on the right,
   the card's one happens in its little window: rain falls on dry ground
   and its earthy smell drifts up in tiny bubbles; streaks of rain fall
   from a cloud and fade away before they reach the ground; rain falls in
   sunshine and a rainbow shows; or tiny ice crystals glitter in a clear,
   cold sky.

   Sources (Wikipedia, Petrichor, Virga, Sunshower and Diamond dust):
   - petrichor: the earthy scent often noticed when rain falls on dry soil
     or rock; named by the Australian researchers Isabel Joy Bear and
     Richard Grenfell Thomas in a 1964 paper in Nature, from two Greek
     words, one meaning rock or stone; the human nose is particularly
     sensitive to geosmin, an earthy-smelling substance made by tiny
     living things, and can detect it at a few parts per trillion;
     raindrops hitting the ground trap air bubbles, which rise and burst
     and carry it into the air;
   - virga: a streak or shaft of rain or snow that evaporates or sublimates
     before reaching the ground; from the Latin virga, a rod, branch or
     twig; very common in deserts; in 2008 NASA's Phoenix lander found
     snow virga falling from clouds on Mars, and on Venus rain dries up
     before it reaches the hot ground;
   - sunshowers: rain falling while the sun is shining, as the wind blows
     raindrops from a faraway cloud into clear sky, or the sun shines in
     under a passing shower's cloud; with the sun low enough, they often
     bring a rainbow; called the fox's wedding in Japan and a monkey's
     wedding in South Africa;
   - diamond dust: a cloud of tiny ice crystals right down at the ground,
     forming under clear or nearly clear skies when it is below freezing;
     seen most often in Antarctica and the Arctic; it often brings haloes
     and sun dogs; it glitters like tiny diamonds flashing in the air; over
     70 per cent of what fell at Plateau Station, Antarctica, in 1967 was
     diamond dust.
   (The kinds of rain and snow board has graupel, and the sky light board
   has sun dogs; no board has these four, so this board keeps to them.)

   Other files: index.html (#screen-weatherwonders), css/style.css
   (#xz-stage), src/data/changelog.js and the notebook's topic list (Weather
   and ice, with weather wonders). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(52,72,104,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 11175;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'pet', name: 'Petrichor', short: 'Petrichor', secret: 'A smell after rain' },
    { id: 'vir', name: 'Virga', short: 'Virga', secret: 'Rain that never lands' },
    { id: 'sun', name: 'Sunshower', short: 'Sunshower', secret: 'Rain in sunshine' },
    { id: 'dia', name: 'Diamond dust', short: 'Diamond dust', secret: 'Glittering ice' }
  ];
  var CARDS = [
    { id: 'drysoil', k: 'pet', name: 'On dry soil', ask: 'It is the earthy smell you often notice when rain falls on dry soil or rock.',
      says: 'Petrichor! Our noses can pick up even a tiny trace of one of its smells.' },
    { id: 'named1964', k: 'pet', name: 'Named in 1964', ask: 'Two Australian scientists, Isabel Joy Bear and Richard Thomas, gave it its name in 1964.',
      says: 'Petrichor! Part of its name comes from the Greek for stone.' },
    { id: 'tinybubbles', k: 'pet', name: 'Tiny bubbles', ask: 'Raindrops hitting the ground trap tiny bubbles of air, which rise and burst and carry it into the air.',
      says: 'Petrichor! That is one way the smell reaches you.' },
    { id: 'goneonway', k: 'vir', name: 'Gone on the way down', ask: 'It is rain or snow falling from a cloud that dries up into the air before it reaches the ground.',
      says: 'Virga! It can be seen as streaks below a cloud.' },
    { id: 'latintwig', k: 'vir', name: 'Latin for twig', ask: 'Its name is a Latin word that can mean a rod, a branch or a twig.',
      says: 'Virga! It is very common in deserts.' },
    { id: 'snowmars', k: 'vir', name: 'Snow on Mars', ask: 'In 2008, NASA\u2019s Phoenix lander saw snow falling like this from clouds on Mars.',
      says: 'Virga! On Venus, rain dries up like this before it reaches the hot ground.' },
    { id: 'rainandsun', k: 'sun', name: 'Rain and sun at once', ask: 'Rain falls while the sun is shining.',
      says: 'Sunshower! The wind can blow raindrops from a faraway cloud into clear sky.' },
    { id: 'lookrainbow', k: 'sun', name: 'Look for a rainbow', ask: 'When the sun is low enough in the sky, this often brings a rainbow.',
      says: 'Sunshower! The sun can shine in under a passing shower\u2019s cloud.' },
    { id: 'foxwedding', k: 'sun', name: 'A fox\u2019s wedding', ask: 'In Japan it is called the fox\u2019s wedding.',
      says: 'Sunshower! In South Africa it is called a monkey\u2019s wedding.' },
    { id: 'tinyice', k: 'dia', name: 'Tiny ice crystals', ask: 'It is a cloud of tiny ice crystals, right down at the ground.',
      says: 'Diamond dust! It forms only when it is below freezing.' },
    { id: 'clearsky', k: 'dia', name: 'From a clear sky', ask: 'It usually forms when the sky is clear, or nearly clear, and it glitters like tiny diamonds.',
      says: 'Diamond dust! It often brings haloes and sun dogs.' },
    { id: 'over70', k: 'dia', name: 'Over 70 per cent', ask: 'At Plateau Station in Antarctica in 1967, over 70 per cent of what fell from the sky fell as this.',
      says: 'Diamond dust! It is seen most often in Antarctica and the Arctic.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'smellq', q: 'What is petrichor?',
      opts: ['A smell after rain', 'A kind of cloud', 'A cold wind'], right: 0,
      why: 'Petrichor is the earthy smell often noticed when rain falls on dry soil or rock.' },
    { id: 'namedq', q: 'In which year did two Australian scientists name petrichor?',
      opts: ['1964', '1864', '2014'], right: 0,
      why: 'Isabel Joy Bear and Richard Thomas named it in 1964.' },
    { id: 'virgaq', q: 'What happens to virga before it reaches the ground?',
      opts: ['It dries up into the air', 'It turns into hailstones', 'It freezes into ice'], right: 0,
      why: 'Virga is rain or snow that dries up into the air before it reaches the ground.' },
    { id: 'marsq', q: 'On which planet did NASA\u2019s Phoenix lander see snow falling as virga?',
      opts: ['Mars', 'Venus', 'Jupiter'], right: 0,
      why: 'In 2008, the Phoenix lander saw snow virga falling from clouds on Mars.' },
    { id: 'sunq', q: 'What is a sunshower?',
      opts: ['Rain while the sun shines', 'A very bright, hot day', 'A shower of falling stars'], right: 0,
      why: 'A sunshower is rain falling while the sun is shining.' },
    { id: 'foxq', q: 'In Japan, what is a sunshower called?',
      opts: ['The fox\u2019s wedding', 'The rabbit\u2019s party', 'The bird\u2019s song'], right: 0,
      why: 'In Japan a sunshower is called the fox\u2019s wedding.' },
    { id: 'iceq', q: 'What is diamond dust made of?',
      opts: ['Tiny ice crystals', 'Real diamonds', 'Grains of sand'], right: 0,
      why: 'Diamond dust is a cloud of tiny ice crystals, right down at the ground.' },
    { id: 'skyq', q: 'What sort of sky does diamond dust usually form under?',
      opts: ['A clear sky', 'A stormy sky', 'A foggy sky'], right: 0,
      why: 'Diamond dust usually forms under a clear, or nearly clear, sky.' }
  ];
  GG.WEATHERWONDERS_FACTS = [
    'Petrichor, virga, sunshowers and diamond dust are four small wonders of the weather.',
    'Petrichor is the earthy smell often noticed when rain falls on dry soil or rock.',
    'Two Australian scientists, Isabel Joy Bear and Richard Thomas, named petrichor in 1964, partly from the Greek for stone.',
    'When raindrops hit the ground, they trap tiny bubbles of air, which rise and burst and carry the smell of petrichor into the air.',
    'Virga is rain or snow that dries up into the air before it reaches the ground, and it can be seen as streaks below a cloud.',
    'Virga is a Latin word that can mean a rod, a branch or a twig, and virga is very common in deserts.',
    'In 2008, NASA\u2019s Phoenix lander saw snow falling as virga from clouds on Mars.',
    'A sunshower is rain falling while the sun is shining, and when the sun is low enough it often brings a rainbow.',
    'In Japan a sunshower is called the fox\u2019s wedding, and in South Africa a monkey\u2019s wedding.',
    'Diamond dust is a cloud of tiny ice crystals right down at the ground, which glitter like tiny diamonds flashing in the air.',
    'Diamond dust usually forms under a clear sky when it is below freezing, and it often brings haloes and sun dogs.',
    'Diamond dust is seen most often in Antarctica and the Arctic, and at Plateau Station in Antarctica in 1967, over 70 per cent of what fell from the sky was diamond dust.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#7fb6e6', SKY1 = '#cfe6f8', GREY0 = '#8a96a8', GREY1 = '#b8c2d0', SOIL = '#b08a5e', SOILD = '#8a6842', SOILL = '#c8a478',
    DROP = '#5a9ad8', DROPL = '#a8d0f4', CLOUD = '#eef2f8', CLOUDD = '#c4ccd8', SUN = '#ffe27a', SUNL = '#fff6c8',
    SNOW = '#f4f8fc', SNOWD = '#d4e0ec', ICE0 = '#5a8ed0', ICE1 = '#b8d8f4', MARS0 = '#d8a878', MARS1 = '#e8c8a0', MARSG = '#b8643c', MARSGD = '#94502e',
    SMELL = 'rgba(170,200,150,', BOW = ['#e86a6a', '#f4a04a', '#f4d84a', '#7cc46a', '#5aa0e0', '#7a7ad8', '#b07ad8'];
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  /* a little steady wobble, the same each time, from a number */
  function jit(n) { var s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  /* a soft cloud, w across, its middle at (x, y) */
  function cloud(c, x, y, w, col, under) {
    var h = w * 0.34;
    c.fillStyle = under || CLOUDD; ell(c, x, y + h * 0.18, w * 0.5, h * 0.42);
    c.fillStyle = col || CLOUD;
    ell(c, x - w * 0.22, y + h * 0.02, w * 0.26, h * 0.42); ell(c, x + w * 0.2, y - h * 0.02, w * 0.28, h * 0.46);
    ell(c, x - w * 0.02, y - h * 0.22, w * 0.24, h * 0.5); ell(c, x, y + h * 0.12, w * 0.46, h * 0.3);
  }
  /* a raindrop falling, its foot at (x, y), s big */
  function drop(c, x, y, s, col) {
    c.fillStyle = col || DROP;
    c.beginPath(); c.moveTo(x, y - 6 * s); c.quadraticCurveTo(x + 2.4 * s, y - 1.6 * s, x + 2.2 * s, y - 0.4 * s);
    c.arc(x, y - 0.6 * s, 2.2 * s, 0, Math.PI); c.quadraticCurveTo(x - 2.4 * s, y - 1.6 * s, x, y - 6 * s); c.closePath(); c.fill();
  }
  /* dry ground from y down, w across from x, with a few cracks */
  function dryGround(c, x, y, w, h, s) {
    c.fillStyle = SOIL; c.fillRect(x, y, w, h);
    c.fillStyle = SOILL; c.fillRect(x, y, w, Math.max(1, h * 0.06));
    nib(c, SOILD, Math.max(0.8, 1.4 * (s || 1)));
    for (var i = 0; i < 7; i++) {
      var px = x + jit(i * 3.1) * w, py = y + 4 + jit(i * 1.7) * (h - 8), a = jit(i * 5.3) * TAU, L = (8 + jit(i) * 14) * (s || 1);
      c.beginPath(); c.moveTo(px, py); c.lineTo(px + Math.cos(a) * L, py + Math.sin(a) * L * 0.5); c.lineTo(px + Math.cos(a + 0.7) * L * 1.6, py + Math.sin(a + 0.7) * L * 0.6); c.stroke();
    }
  }
  /* tiny bubbles and a faint earthy curl rising from (x, y), u (0 to 1) of
     the way up a rise of h, fading as they go */
  function smell(c, x, y, h, u, s, seed) {
    var S = s || 1, k = seed || 1;
    for (var i = 0; i < 4; i++) {
      var v = (u + i / 4) % 1, a = (1 - v) * 0.85, px = x + Math.sin(v * 6 + i + k) * 4 * S, py = y - v * h;
      nib(c, 'rgba(236,244,230,' + (a * 0.9).toFixed(3) + ')', Math.max(0.6, 0.8 * S)); c.beginPath(); c.arc(px, py, (1.2 + jit(i + k) * 1.4) * S, 0, TAU); c.stroke();
    }
    var v2 = u % 1, a2 = (1 - v2) * 0.55;
    nib(c, SMELL + a2.toFixed(3) + ')', 1.6 * S);
    c.beginPath(); c.moveTo(x - 3 * S, y - v2 * h * 0.6);
    c.bezierCurveTo(x + 5 * S, y - v2 * h * 0.6 - 6 * S, x - 5 * S, y - v2 * h * 0.6 - 10 * S, x + 2 * S, y - v2 * h * 0.6 - 16 * S); c.stroke();
  }
  /* soft shafts of rain hanging from a cloud base at y0, curving a little
     as they fall and fading out by y1, across w from x; off (0 to 1) makes
     them sway and slide; wd is how wide each shaft is */
  function streaks(c, x, y0, y1, w, off, col, n, wd) {
    var N = n || 5, W = wd || 7;
    for (var i = 0; i < N; i++) {
      var px = x + (i + 0.5) * w / N + (jit(i * 2.3) - 0.5) * w / N * 0.5, L = (y1 - y0) * (0.65 + jit(i * 4.1) * 0.35);
      var sw = Math.sin(off * TAU + i * 1.7) * W * 0.4, v = (off + jit(i)) % 1;
      var g = c.createLinearGradient(0, y0, 0, y0 + L);
      g.addColorStop(0, col + '0.55)'); g.addColorStop(0.15 + 0.5 * v, col + '0.4)'); g.addColorStop(1, col + '0)');
      nib(c, g, W * (0.8 + jit(i * 3.3) * 0.5)); c.beginPath(); c.moveTo(px, y0 + 2);
      c.bezierCurveTo(px + 2, y0 + L * 0.35, px - W * 0.4 + sw, y0 + L * 0.7, px - W * 1.4 + sw, y0 + L); c.stroke();
    }
  }
  /* the sun, r across, at (x, y), with a soft glow */
  function sun(c, x, y, r) {
    var g = c.createRadialGradient(x, y, r * 0.6, x, y, r * 2.2);
    g.addColorStop(0, 'rgba(255,246,200,0.75)'); g.addColorStop(1, 'rgba(255,246,200,0)');
    c.fillStyle = g; circ(c, x, y, r * 2.2);
    c.fillStyle = SUN; circ(c, x, y, r);
    c.fillStyle = SUNL; circ(c, x - r * 0.25, y - r * 0.25, r * 0.5);
  }
  /* part of a rainbow, its middle at (x, y), r across the outer band, a
     strong (0 to 1) */
  function rainbow(c, x, y, r, a, bw) {
    if (a <= 0) return;
    var B = bw || r * 0.06;
    c.save(); c.globalAlpha *= clamp(a, 0, 1) * 0.8;
    BOW.forEach(function (col, i) { nib(c, col, B + 0.6); c.beginPath(); c.arc(x, y, r - i * B, Math.PI * 1.08, Math.PI * 1.92); c.stroke(); });
    c.restore();
  }
  /* a glint of ice: a small four-pointed sparkle at (x, y), s big, a bright */
  function glint(c, x, y, s, a) {
    if (a <= 0.02) return;
    c.save(); c.globalAlpha *= clamp(a, 0, 1);
    c.fillStyle = '#ffffff'; c.beginPath();
    c.moveTo(x, y - 4 * s); c.lineTo(x + 0.9 * s, y - 0.9 * s); c.lineTo(x + 4 * s, y); c.lineTo(x + 0.9 * s, y + 0.9 * s);
    c.lineTo(x, y + 4 * s); c.lineTo(x - 0.9 * s, y + 0.9 * s); c.lineTo(x - 4 * s, y); c.lineTo(x - 0.9 * s, y - 0.9 * s); c.closePath(); c.fill();
    c.fillStyle = 'rgba(200,230,255,0.9)'; circ(c, x, y, 0.8 * s);
    c.restore();
  }
  /* falling rain across (x, y) to (x + w, y + h), slid down by off */
  function rain(c, x, y, w, h, off, n, s, col) {
    var N = n || 10, S = s || 1;
    for (var i = 0; i < N; i++) {
      var px = x + jit(i * 3.7) * w, v = (off + jit(i * 1.9)) % 1, py = y + v * h;
      drop(c, px, py, S, col);
    }
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function sparkles(c, x, y, w, h, n, s, ph) {
    for (var i = 0; i < n; i++) glint(c, x + jit(i * 2.9) * w, y + jit(i * 6.1) * h, (0.6 + jit(i * 1.3) * 0.7) * (s || 1), ph === undefined ? 0.5 + jit(i * 4.4) * 0.5 : 0.5 + 0.5 * Math.sin((ph + jit(i * 3.3)) * TAU));
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'drysoil') {
      backdrop(c, 18, 54, 184, 140, GREY0, GREY1);
      cloud(c, 110, 84, 150, '#dfe4ec', '#b4bccb');
      rain(c, 26, 104, 168, 84, 0.3, 12, 1.4);
      dryGround(c, 18, 194, 184, 108, 1.4);
      for (i = 0; i < 3; i++) smell(c, 50 + i * 58, 196, 60, 0.15 + i * 0.27, 1.6, i + 1);
      tag(c, 'on dry soil', 110, 282);
    } else if (id === 'named1964') {
      backdrop(c, 18, 54, 184, 160, GREY0, GREY1);
      rain(c, 26, 150, 168, 60, 0.6, 9, 1.3);
      dryGround(c, 18, 214, 184, 88, 1.3);
      box(c, '1964', 110, 108, 80);
      tag(c, 'named in 1964', 110, 282);
    } else if (id === 'tinybubbles') {
      backdrop(c, 18, 54, 184, 170, GREY0, GREY1);
      drop(c, 110, 214, 4.6);
      c.fillStyle = 'rgba(90,154,216,0.35)'; ell(c, 110, 222, 40, 6);
      dryGround(c, 18, 224, 184, 78, 1.2);
      nib(c, 'rgba(236,244,230,0.95)', 2);
      [[78, 196, 5], [92, 170, 4], [128, 182, 6], [146, 150, 4.5], [70, 140, 3.5], [116, 120, 5], [100, 92, 3]].forEach(function (b) { c.beginPath(); c.arc(b[0], b[1], b[2], 0, TAU); c.stroke(); });
      tag(c, 'tiny bubbles', 110, 282);
    } else if (id === 'goneonway') {
      backdrop(c, 18, 54, 184, 200, SKY0, SKY1);
      cloud(c, 110, 96, 170, '#e2e8f0', '#aab6c6');
      streaks(c, 40, 116, 214, 140, 0.2, 'rgba(110,140,180,', 5, 12);
      dryGround(c, 18, 254, 184, 48, 1);
      tag(c, 'gone on the way down', 110, 282);
    } else if (id === 'latintwig') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      cloud(c, 84, 90, 120, '#e2e8f0', '#aab6c6');
      streaks(c, 34, 106, 196, 100, 0.5, 'rgba(110,140,180,', 4, 10);
      /* a little twig */
      nib(c, '#7a5a3a', 4); c.beginPath(); c.moveTo(150, 250); c.lineTo(176, 150); c.stroke();
      nib(c, '#7a5a3a', 2.6); c.beginPath(); c.moveTo(164, 196); c.lineTo(190, 176); c.moveTo(170, 172); c.lineTo(150, 150); c.stroke();
      c.fillStyle = '#7cb860'; ell(c, 192, 172, 6, 3, -0.6); ell(c, 148, 146, 6, 3, 0.7);
      tag(c, 'Latin for twig', 110, 282);
    } else if (id === 'snowmars') {
      backdrop(c, 18, 54, 184, 200, MARS0, MARS1);
      cloud(c, 110, 92, 160, '#f2ece6', '#cbbcae');
      streaks(c, 44, 112, 210, 132, 0.7, 'rgba(255,255,255,', 5, 12);
      c.fillStyle = MARSG; c.fillRect(18, 236, 184, 66);
      c.fillStyle = MARSGD; ell(c, 60, 252, 26, 5); ell(c, 160, 262, 30, 6);
      box(c, 'Mars', 110, 214, 72);
      tag(c, 'snow on Mars', 110, 282);
    } else if (id === 'rainandsun') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      cloud(c, 156, 84, 80, '#eef2f8', '#c4ccd8');
      rain(c, 30, 120, 170, 150, 0.4, 14, 1.4);
      sun(c, 64, 100, 22);
      c.fillStyle = '#7cb860'; c.fillRect(18, 270, 184, 32);
      tag(c, 'rain and sun at once', 110, 282);
    } else if (id === 'lookrainbow') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      rainbow(c, 110, 270, 120, 1, 8);
      rain(c, 40, 80, 160, 160, 0.2, 12, 1.2);
      c.fillStyle = '#7cb860'; c.fillRect(18, 262, 184, 40);
      tag(c, 'look for a rainbow', 110, 282);
    } else if (id === 'foxwedding') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      rain(c, 26, 70, 170, 170, 0.8, 13, 1.3);
      sun(c, 150, 96, 20);
      c.fillStyle = '#7cb860'; c.fillRect(18, 262, 184, 40);
      box(c, 'Japan', 82, 200, 80);
      tag(c, 'a fox\u2019s wedding', 110, 282);
    } else if (id === 'tinyice') {
      backdrop(c, 18, 54, 184, 248, ICE0, ICE1);
      c.fillStyle = SNOW; c.fillRect(18, 250, 184, 52);
      c.fillStyle = SNOWD; c.fillRect(18, 250, 184, 3);
      sparkles(c, 26, 140, 168, 108, 26, 1.6);
      tag(c, 'tiny ice crystals', 110, 282);
    } else if (id === 'clearsky') {
      backdrop(c, 18, 54, 184, 248, '#4a86d4', ICE1);
      sun(c, 150, 92, 16);
      c.fillStyle = SNOW; c.fillRect(18, 254, 184, 48);
      sparkles(c, 26, 120, 168, 128, 22, 1.5);
      tag(c, 'from a clear sky', 110, 282);
    } else if (id === 'over70') {
      backdrop(c, 18, 54, 184, 200, ICE0, ICE1);
      c.fillStyle = SNOW; c.fillRect(18, 232, 184, 70);
      c.fillStyle = SNOWD; c.fillRect(18, 232, 184, 3);
      sparkles(c, 26, 160, 168, 70, 16, 1.4);
      box(c, 'over 70 per cent', 110, 110, 160);
      tag(c, 'over 70 per cent', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#344868';
  var IX = { pet: 238, vir: 284, sun: 330, dia: 376 }, IY = 86;
  var WX = { pet: 222, vir: 310, sun: 222, dia: 310 }, WY = { pet: 140, vir: 140, sun: 206, dia: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* rain on dry ground, then its smell rising: [how much rain is falling,
     0 to 1; how far the smell has risen, 0 to 1] */
  function wafting(f) { var u = +f || 0; return [clamp(1 - Math.abs(u - 0.25) / 0.25, 0, 1), ease(clamp((u - 0.3) / 0.6, 0, 1))]; }
  /* streaks of rain sliding down from a cloud, always fading out before
     the ground: how far they have slid, 0 to 1 */
  function drying(f) { return clamp(+f || 0, 0, 1); }
  /* rain in sunshine, and a rainbow showing: [how far the rain has
     fallen, 0 to 1; how strong the rainbow is, 0 to 1] */
  function shining(f) { var u = +f || 0; return [clamp(u, 0, 1), ease(clamp((u - 0.35) / 0.35, 0, 1))]; }
  /* ice crystals glittering in turn: where the glitter is, 0 to 1 */
  function glittering(f) { return clamp(+f || 0, 0, 1); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, q;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'pet') {
      q = lit ? wafting(f) : [0.6, 0.5];
      backdrop(c, x, y, WW, 40, GREY0, GREY1);
      dryGround(c, x, y + 40, WW, 22, 0.6);
      if (q[0] > 0) { c.save(); c.globalAlpha *= q[0]; rain(c, x + 4, y + 2, WW - 8, 38, f * 3, 8, 0.6); c.restore(); }
      if (q[1] > 0) { smell(c, x + 24, y + 42, 30, q[1], 0.7, 1); smell(c, x + 58, y + 42, 30, (q[1] + 0.4) % 1, 0.7, 2); }
    } else if (k === 'vir') {
      q = lit ? drying(f) : 0.3;
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      c.fillStyle = SOIL; c.fillRect(x, y + 52, WW, 10);
      cloud(c, x + 42, y + 13, 70, '#e2e8f0', '#aab6c6');
      streaks(c, x + 10, y + 20, y + 46, 64, q, 'rgba(110,140,180,', 4, 6);
    } else if (k === 'sun') {
      q = lit ? shining(f) : [0.5, 1];
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      rainbow(c, x + 52, y + 64, 40, q[1], 3);
      sun(c, x + 16, y + 14, 8);
      c.fillStyle = '#7cb860'; c.fillRect(x, y + 54, WW, 8);
      rain(c, x + 26, y + 2, WW - 28, 50, q[0] * 2, 8, 0.6);
    } else {
      q = lit ? glittering(f) : 0;
      backdrop(c, x, y, WW, WH, ICE0, ICE1);
      c.fillStyle = SNOW; c.fillRect(x, y + 50, WW, 12);
      sparkles(c, x + 4, y + 12, WW - 8, 36, 11, 0.8, q);
    }
    c.restore();
  }
  var SAY = { pet: 'an earthy smell rises', vir: 'it dries up on the way', sun: 'rain in the sunshine', dia: 'ice crystals glitter' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-weatherwonders', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 0.6;
      KINDS.forEach(function (K) { windowArt(e2, K.id, WX[K.id], WY[K.id], 0, false); });
      e2.globalAlpha = 1;
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    windowArt(c, k, WX[k], WY[k], t, true);
    nib(c, GOLD, 3); c.strokeRect(WX[k] - 1.5, WY[k] - 1.5, WW + 3, WH + 3);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f6f4ea'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'pet') { backdrop(c, x - 15, y - 15, 30, 20, GREY0, GREY1); dryGround(c, x - 15, y + 5, 30, 10, 0.4); drop(c, x - 6, y - 2, 0.7); drop(c, x + 5, y - 7, 0.7); smell(c, x + 2, y + 5, 14, 0.3, 0.5, 1); }
    else if (k === 'vir') { backdrop(c, x - 15, y - 15, 30, 30, SKY0, SKY1); cloud(c, x, y - 7, 26, '#e2e8f0', '#aab6c6'); streaks(c, x - 10, y - 3, y + 11, 20, 0.3, 'rgba(110,140,180,', 3, 4); }
    else if (k === 'sun') { backdrop(c, x - 15, y - 15, 30, 30, SKY0, SKY1); sun(c, x - 6, y - 6, 5); rain(c, x - 2, y - 12, 14, 24, 0.3, 4, 0.5); }
    else { backdrop(c, x - 15, y - 15, 30, 30, ICE0, ICE1); glint(c, x - 5, y - 3, 1.1, 1); glint(c, x + 6, y + 4, 0.8, 0.9); glint(c, x + 4, y - 8, 0.6, 0.8); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which wonder is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.WeatherWonders = GG.dr.kit('weatherwonders', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.wafting = wafting; SET.drying = drying; SET.shining = shining; SET.glittering = glittering;
  GG.pickTable(SET, {
    key: 'weatherwonders', pre: 'xz', per: PER_DAY, order: order, qs: QS, facts: GG.WEATHERWONDERS_FACTS, next: 'nextCard',
    intro: 'Petrichor, virga, sunshowers and diamond dust are four small wonders of the weather.',
    q: 'Which wonder is it?',
    run: 'Off to find out\u2026', more: 'And a question about weather wonders:',
    at: 'the weather wonders board'
  });
  GG.tableBase(SET, { label: ['WEATHER WONDERS', 'weather wonders board'], prompt: ['Tap to look at the weather wonders board', 'Tap to look at today\u2019s weather wonders cards'], spot: [371, 300, -1180, 14, true, 2], key: 'weatherwonders', pre: 'xz', hint: 'Near here there is a weather wonders board. Is each card about petrichor, virga, a sunshower or diamond dust?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a sun and rain on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.lineCap = 'round'; c.lineJoin = 'round';
      backdrop(c, -15, -47, 30, 28, SKY0, SKY1);
      sun(c, -7, -40, 5); rain(c, -3, -46, 16, 24, 0.3, 4, 0.5);
    }], draw: ['xz-stage', GG.dr.scene(SET, 'screen-weatherwonders', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
