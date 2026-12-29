/* Guin's Garden - v1.392: Cotton, wool, linen or nylon?

   A fibres board, four fibres that cloth is made from: on the left of the
   card, a picture of something about one of them: cotton (a soft, fluffy
   fibre that grows in a boll, a case round the seeds of the cotton plant;
   blue jeans are made of a cotton cloth called denim, and so are most
   T-shirts and socks; a thick, loopy cotton cloth called terrycloth soaks
   up water, for bath towels), wool (from sheep, and from goats, rabbits
   and alpacas too; each fibre has a strong natural wave, called crimp,
   and is springy; lanolin, a grease taken from wool, goes into hand
   creams), linen (from fibres in the stems of the flax plant; about a
   fifth stronger when wet; feels cool to touch, comfortable in hot
   weather, but creases very easily) or nylon (first made by Wallace
   Carothers on 28 February 1935, the first fully synthetic fibre; made
   from chemicals in a factory, not grown; nylon guitar strings were first
   tried on stage in New York in January 1944); on the right, four little
   windows, where the card's one lights up in gold and comes to life. Each
   day three cards come up, one at a time, out of twelve, and she says
   which it is. The materials boards have soil, dissolving, metals, atoms
   and alloys, but none on the fibres that cloth is made from.
   Checked (December 2026):
   - Wikipedia, Cotton: a soft, fluffy staple fibre that grows in a boll,
     or protective case, around the seeds of the cotton plants; almost
     pure cellulose (91 per cent); spun into yarn or thread to make a soft,
     breathable, durable textile; denim for blue jeans, terrycloth for
     highly absorbent bath towels and robes; socks, underwear and most
     T-shirts are made from cotton; bolls from a cave near Tehuacan,
     Mexico, dated to as early as 5500 BC; in 2022 world production was
     69.7 million tonnes, led by China with 26 per cent, then India (22)
     and the United States (12).
   - Wikipedia, Wool: the textile fibre obtained from sheep and other
     mammals, especially goats, rabbits and camelids; animal-specific
     names include cashmere, mohair and alpaca; crimp is the strong natural
     wave in each wool fibre; true wool is told from most hair by its crimp
     and elasticity; an outer cuticle of overlapping scales; wool can
     absorb almost one-third of its own weight in water; lanolin removed
     from wool is widely used in hand creams; a shearer cuts off the
     fleece; the finest wool comes from young Merino sheep.
   - Wikipedia, Linen: a textile made from the bast fibres of the flax
     plant, among the oldest in the world (samples from about 8000 BC in
     Swiss lake dwellings); the cloth's strength goes up by 20 per cent
     when wet; it feels cool to touch and is comfortable in hot weather; it
     wrinkles very easily; flax fibres are 25 to 150 mm long.
   - Wikipedia, Flax: cultivated flax grows to 1.2 m tall, with slender
     stems; fibres taken from the stem are two to three times as strong as
     cotton fibres, and are used to make linen; usitatissimum means "most
     useful".
   - Wikipedia, Nylon: the first commercially successful synthetic
     thermoplastic polymer; first made on February 28, 1935, by Wallace
     Carothers; the first public sale of nylon stockings was on October 24,
     1939, in Wilmington; melt-processed into fibres, extruded through the
     pores of a spinneret; used in ropes, brushes and carpets; nylon
     guitar strings were first tried on stage by Olga Coelho in New York in
     January 1944.
   - Wikipedia, Synthetic fiber: natural fibres come from plants, animals
     and minerals; synthetic fibres are made through chemical processes, in
     a factory; nylon, the first fully synthetic fibre, was made entirely
     from petrochemicals.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.fibres = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(67,56,78,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9615;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'ct', name: 'Cotton', short: 'Cotton', secret: 'Fluff round seeds' },
    { id: 'wl', name: 'Wool', short: 'Wool', secret: 'An animal\u2019s fleece' },
    { id: 'ln', name: 'Linen', short: 'Linen', secret: 'From flax stems' },
    { id: 'ny', name: 'Nylon', short: 'Nylon', secret: 'Made from chemicals' }
  ];
  var CARDS = [
    { id: 'roundseeds', k: 'ct', name: 'Round the seeds', ask: 'It is a soft, fluffy fibre that grows in a case round the seeds of a plant.',
      says: 'Cotton! The case round the seeds is called a boll.' },
    { id: 'bluejeans', k: 'ct', name: 'Blue jeans', ask: 'Blue jeans are made from it, and so are most T-shirts and socks.',
      says: 'Cotton! Jeans are made from a strong cotton cloth called denim.' },
    { id: 'bathtowels', k: 'ct', name: 'Fluffy bath towels', ask: 'A thick, loopy cloth made from it soaks up water well, so it makes good bath towels.',
      says: 'Cotton! That loopy cloth is called terrycloth.' },
    { id: 'naturalwave', k: 'wl', name: 'A natural wave', ask: 'Each of its fibres has a strong natural wave in it, called crimp, which makes it springy.',
      says: 'Wool! Its crimp and springiness tell it apart from most hair.' },
    { id: 'goatsalpacas', k: 'wl', name: 'Goats and alpacas', ask: 'Most of it comes from sheep, but some comes from goats, rabbits and alpacas.',
      says: 'Wool! Cashmere and mohair are two kinds with names of their own.' },
    { id: 'handcream', k: 'wl', name: 'In hand cream', ask: 'A grease taken from it, called lanolin, is used in hand creams.',
      says: 'Wool! Lanolin is a grease that keeps a sheep\u2019s coat soft.' },
    { id: 'inastem', k: 'ln', name: 'Inside a stem', ask: 'Its fibres come from inside the tall, slender stems of a plant called flax.',
      says: 'Linen! Flax fibres are two to three times as strong as cotton fibres.' },
    { id: 'wetstrong', k: 'ln', name: 'Stronger when wet', ask: 'Cloth made from it gets about a fifth stronger when it is wet.',
      says: 'Linen! Its strength goes up by about 20 per cent when it is wet.' },
    { id: 'cooltouch', k: 'ln', name: 'Cool to touch', ask: 'This cloth feels cool to touch and is comfortable in hot weather, but it creases very easily.',
      says: 'Linen! Smart clothes made of it often need ironing.' },
    { id: 'firstmade', k: 'ny', name: 'First made in 1935', ask: 'Wallace Carothers first made it on 28 February 1935.',
      says: 'Nylon! It was the first fully synthetic fibre.' },
    { id: 'notgrown', k: 'ny', name: 'Never grown', ask: 'It does not grow on a plant or an animal: it is made from chemicals in a factory.',
      says: 'Nylon! It is made from chemicals that come from oil.' },
    { id: 'guitarstrings', k: 'ny', name: 'Guitar strings', ask: 'Many guitars have strings made of it, first tried on stage in New York in 1944.',
      says: 'Nylon! Olga Coelho first played them on stage.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'naturalq', q: 'Where do natural fibres come from?',
      opts: ['Plants and animals', 'Factories', 'The sea floor'], right: 0,
      why: 'Natural fibres come from plants and animals. Synthetic fibres are made from chemicals, in a factory.' },
    { id: 'bollq', q: 'What is the case round the seeds of a cotton plant called?',
      opts: ['A boll', 'A cone', 'A shell'], right: 0,
      why: 'Cotton grows in a boll, a case that protects the seeds.' },
    { id: 'crimpq', q: 'What is the natural wave in each wool fibre called?',
      opts: ['Crimp', 'Curl', 'Ripple'], right: 0,
      why: 'Crimp is the strong natural wave in each wool fibre, and it makes wool springy.' },
    { id: 'flaxq', q: 'Which part of the flax plant do linen fibres come from?',
      opts: ['The stem', 'The flowers', 'The roots'], right: 0,
      why: 'Linen is made from fibres in the stems of the flax plant.' },
    { id: 'nylonq', q: 'Nylon was the first of what?',
      opts: ['Fully synthetic fibres', 'Plant fibres', 'Animal fibres'], right: 0,
      why: 'Nylon, first made in 1935, was the first fully synthetic fibre.' },
    { id: 'soakq', q: 'About how much water can wool soak up?',
      opts: ['Almost a third of its own weight', 'None at all', 'Ten times its own weight'], right: 0,
      why: 'Wool can soak up almost a third of its own weight in water.' },
    { id: 'growq', q: 'In 2022, which country grew the most cotton?',
      opts: ['China', 'Egypt', 'Australia'], right: 0,
      why: 'In 2022 China grew 26 per cent of the world\u2019s cotton, India 22 per cent and the United States 12 per cent.' },
    { id: 'usefulq', q: 'The flax plant\u2019s scientific name ends in usitatissimum. What does that mean?',
      opts: ['Most useful', 'Very blue', 'Tall and thin'], right: 0,
      why: 'Usitatissimum means most useful, and flax gives us linen.' }
  ];
  GG.FIBRES_FACTS = [
    'Cotton is a soft, fluffy fibre that grows in a boll, a case round the seeds of the cotton plant.',
    'Cotton fibre is almost pure cellulose: about 91 per cent.',
    'Cotton bolls found in a cave in Mexico date from as early as 5500 BC.',
    'In 2022 the world grew 69.7 million tonnes of cotton. China grew 26 per cent of it, India 22 per cent and the United States 12 per cent.',
    'Wool comes from sheep, and from other animals too, especially goats, rabbits and the camel family, such as alpacas.',
    'Under a microscope, each wool fibre has an outer layer of tiny overlapping scales.',
    'The finest wool comes from young Merino sheep.',
    'Linen is one of the oldest cloths in the world. Pieces from about 8000 BC have been found where people once lived beside lakes in Switzerland.',
    'Cultivated flax grows up to 1.2 metres tall, with slender stems. Its fibres are 25 to 150 millimetres long.',
    'Nylon fibres are made by melting nylon and pushing it through tiny holes in a spinneret.',
    'The first nylon stockings went on sale on 24 October 1939, in Wilmington, in the United States.',
    'Nylon is used to make ropes, carpets and brushes.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#43384e', FLUFF = '#fbfaf6', FLUFFD = '#d8d4c8', CASE = '#8a5a34', CASED = '#5e3c22',
    STEM = '#6a9a48', STEMD = '#4a7a34', FLAX = '#8ab4e8', THREAD = '#e8eef6', GREY = '#8a94a4';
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
  function poly(c, pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  /* a soft cloth backdrop with faint woven threads */
  function cloth(c, x, y, w, h, col0, col1) {
    backdrop(c, x, y, w, h, col0, col1);
    nib(c, 'rgba(255,255,255,0.10)', 1);
    for (var i = 0; i < w; i += 8) sline(c, x + i, y, x + i, y + h);
    for (var j = 0; j < h; j += 8) sline(c, x, y + j, x + w, y + j);
  }
  /* a puff of fluff: overlapping circles, r across, seeded so it never flickers */
  function puff(c, x, y, r, seed, col) {
    var s = seed || 1, rnd = function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
    c.fillStyle = FLUFFD;
    for (var i = 0; i < 7; i++) { var a = i * TAU / 7 + rnd() * 0.5, d = r * 0.45; circ(c, x + Math.cos(a) * d + 1, y + Math.sin(a) * d + 1.5, r * (0.42 + rnd() * 0.1)); }
    c.fillStyle = col || FLUFF;
    for (i = 0; i < 7; i++) { a = i * TAU / 7 + rnd() * 0.5; d = r * 0.45; circ(c, x + Math.cos(a) * d, y + Math.sin(a) * d, r * (0.4 + rnd() * 0.1)); }
    circ(c, x, y, r * 0.5);
  }
  /* a cotton boll: a brown case of four pointed parts, open by o (0 shut, 1 wide), with fluff of size f */
  function boll(c, x, y, s, o, f, seeds) {
    var open = o === undefined ? 1 : o, fl = f === undefined ? 1 : f;
    nib(c, STEMD, Math.max(1.5, s * 0.08)); sline(c, x, y + s * 0.5, x + s * 0.06, y + s * 0.95);
    for (var i = 0; i < 4; i++) {
      var a = Math.PI / 4 + i * Math.PI / 2, spread = 0.25 + 0.75 * open, ax = Math.cos(a), ay = Math.sin(a);
      c.save(); c.translate(x, y + s * 0.15); c.rotate(a + Math.PI / 2);
      c.fillStyle = CASE; c.beginPath(); c.moveTo(-s * 0.22, 0); c.quadraticCurveTo(-s * 0.2, -s * 0.5 * spread - s * 0.15, 0, -s * (0.35 + 0.4 * spread)); c.quadraticCurveTo(s * 0.2, -s * 0.5 * spread - s * 0.15, s * 0.22, 0); c.closePath(); c.fill();
      nib(c, CASED, Math.max(1, s * 0.03)); c.stroke();
      c.restore();
    }
    if (fl > 0.02) {
      puff(c, x, y - s * 0.05, s * 0.55 * fl, 7 + Math.round(s));
      if (seeds && fl > 0.6) { c.fillStyle = '#5a4a3a'; ell(c, x - s * 0.16, y - s * 0.08, s * 0.06, s * 0.04, 0.4); ell(c, x + s * 0.14, y + s * 0.02, s * 0.06, s * 0.04, -0.3); ell(c, x + s * 0.02, y - s * 0.24, s * 0.06, s * 0.04, 0.1); }
    }
  }
  /* a wavy wool fibre from x0 to x1 at y: n waves of height amp */
  function wavy(c, x0, x1, y, amp, n, col, w) {
    nib(c, col || '#f4eedc', w || 3); c.beginPath();
    for (var i = 0; i <= 60; i++) { var u = i / 60, xx = x0 + (x1 - x0) * u; c.lineTo(xx, y + Math.sin(u * n * TAU) * amp); }
    c.stroke();
  }
  /* a sheep, side on, facing right, s across its body */
  function sheep(c, x, y, s, seed) {
    nib(c, '#3a3440', s * 0.08); sline(c, x - s * 0.25, y + s * 0.2, x - s * 0.25, y + s * 0.55); sline(c, x + s * 0.25, y + s * 0.2, x + s * 0.25, y + s * 0.55);
    puff(c, x, y, s * 0.55, seed || 3);
    c.fillStyle = '#3a3440'; ell(c, x + s * 0.55, y - s * 0.12, s * 0.18, s * 0.13, 0.3);
    ell(c, x + s * 0.45, y - s * 0.24, s * 0.08, s * 0.04, -0.5);
    c.fillStyle = '#ffffff'; circ(c, x + s * 0.58, y - s * 0.16, s * 0.025);
  }
  /* a goat, side on, facing left, with curved horns and a little beard */
  function goat(c, x, y, s) {
    var col = '#d8cbb4';
    nib(c, '#6a5a48', s * 0.07); [-0.28, -0.12, 0.14, 0.3].forEach(function (u) { sline(c, x + s * u, y + s * 0.15, x + s * u, y + s * 0.55); });
    c.fillStyle = col; ell(c, x, y, s * 0.42, s * 0.22, 0);
    ell(c, x - s * 0.5, y - s * 0.28, s * 0.13, s * 0.18, 0.4);
    c.fillStyle = col; poly(c, [x - s * 0.36, y - s * 0.05, x - s * 0.5, y - s * 0.38, x - s * 0.36, y - s * 0.38, x - s * 0.24, y - s * 0.12], col);
    nib(c, '#7a6a58', s * 0.05); c.beginPath(); c.arc(x - s * 0.42, y - s * 0.44, s * 0.12, Math.PI, TAU * 0.95); c.stroke();
    c.fillStyle = '#a89878'; poly(c, [x - s * 0.58, y - s * 0.16, x - s * 0.54, y - s * 0.02, x - s * 0.5, y - s * 0.16], '#a89878');
    c.fillStyle = '#3a3440'; circ(c, x - s * 0.52, y - s * 0.33, s * 0.025);
  }
  /* an alpaca, side on, facing right, with a long fluffy neck */
  function alpaca(c, x, y, s) {
    var col = '#efe4cc';
    nib(c, '#8a7a60', s * 0.07); [-0.24, -0.1, 0.12, 0.26].forEach(function (u) { sline(c, x + s * u, y + s * 0.15, x + s * u, y + s * 0.6); });
    puff(c, x, y, s * 0.38, 11, col);
    c.fillStyle = col; c.fillRect(x + s * 0.18, y - s * 0.6, s * 0.18, s * 0.6);
    puff(c, x + s * 0.3, y - s * 0.62, s * 0.16, 12, col);
    ell(c, x + s * 0.4, y - s * 0.58, s * 0.13, s * 0.08, 0.1);
    poly(c, [x + s * 0.22, y - s * 0.72, x + s * 0.24, y - s * 0.86, x + s * 0.3, y - s * 0.74], col);
    c.fillStyle = '#3a3440'; circ(c, x + s * 0.36, y - s * 0.64, s * 0.025);
  }
  /* a flax plant: a slender stem h tall from x,y with narrow leaves and a pale blue flower */
  function flax(c, x, y, h, flower, lean) {
    var tx = x + (lean || 0), ty = y - h;
    nib(c, STEM, Math.max(2, h * 0.025)); sline(c, x, y, tx, ty);
    for (var i = 1; i <= 5; i++) { var u = i / 6, lx = x + (tx - x) * u, ly = y - h * u, s = (i % 2 ? 1 : -1); nib(c, STEMD, 2); sline(c, lx, ly, lx + s * h * 0.07, ly - h * 0.06); }
    if (flower !== false) {
      c.fillStyle = FLAX; for (var p = 0; p < 5; p++) { var a = p * TAU / 5 - Math.PI / 2; ell(c, tx + Math.cos(a) * h * 0.05, ty + Math.sin(a) * h * 0.05, h * 0.05, h * 0.035, a); }
      c.fillStyle = '#f2e08a'; circ(c, tx, ty, h * 0.022);
    }
  }
  /* a spinneret: a grey block with a row of tiny holes, and n threads below it, grown to len */
  function spinneret(c, x, y, w, len, n) {
    var k = n || 5;
    nib(c, THREAD, 2); for (var i = 0; i < k; i++) { var hx = x - w * 0.36 + w * 0.72 * i / (k - 1); if (len > 0) sline(c, hx, y + 4, hx + Math.sin(i) * 2, y + 4 + len); }
    c.fillStyle = '#7a8494'; c.fillRect(x - w / 2, y - 14, w, 18);
    c.fillStyle = '#a4aebc'; c.fillRect(x - w / 2, y - 14, w, 4);
    c.fillStyle = '#2a2e38'; for (i = 0; i < k; i++) circ(c, x - w * 0.36 + w * 0.72 * i / (k - 1), y + 2, 1.6);
  }
  /* a spool of shiny thread */
  function spool(c, x, y, s) {
    c.fillStyle = '#b88a5a'; c.fillRect(x - s * 0.5, y - s * 0.6, s, s * 0.16); c.fillRect(x - s * 0.5, y + s * 0.44, s, s * 0.16);
    c.fillStyle = '#c8d4e8'; c.fillRect(x - s * 0.4, y - s * 0.44, s * 0.8, s * 0.88);
    nib(c, 'rgba(255,255,255,0.7)', Math.max(1, s * 0.05)); for (var i = 0; i < 5; i++) { var yy = y - s * 0.36 + i * s * 0.18; sline(c, x - s * 0.4, yy, x + s * 0.4, yy + s * 0.06); }
  }
  /* a blue pair of jeans with gold stitching */
  function jeans(c, x, y, s) {
    var col = '#3a5a9a', dk = '#2a4478';
    c.fillStyle = col; c.beginPath();
    c.moveTo(x - s * 0.42, y - s * 0.6); c.lineTo(x + s * 0.42, y - s * 0.6); c.lineTo(x + s * 0.5, y + s * 0.62); c.lineTo(x + s * 0.1, y + s * 0.62);
    c.lineTo(x, y - s * 0.1); c.lineTo(x - s * 0.1, y + s * 0.62); c.lineTo(x - s * 0.5, y + s * 0.62); c.closePath(); c.fill();
    c.fillStyle = dk; c.fillRect(x - s * 0.42, y - s * 0.6, s * 0.84, s * 0.1);
    nib(c, '#e8b84a', 1.6); c.setLineDash([4, 3]);
    sline(c, x - s * 0.42, y - s * 0.48, x + s * 0.42, y - s * 0.48); sline(c, x, y - s * 0.48, x, y - s * 0.12);
    c.beginPath(); c.arc(x - s * 0.42, y - s * 0.48, s * 0.18, 0, Math.PI / 2); c.stroke(); c.beginPath(); c.arc(x + s * 0.42, y - s * 0.48, s * 0.18, Math.PI / 2, Math.PI); c.stroke();
    c.setLineDash([]);
    c.fillStyle = '#d8b04a'; circ(c, x, y - s * 0.55, s * 0.03);
  }
  /* a folded towel, w wide, h tall, with little loops along it */
  function towel(c, x, y, w, h, col, dk) {
    c.fillStyle = col; GG.roundRect(c, x - w / 2, y - h / 2, w, h, 6); c.fill();
    c.fillStyle = dk; c.fillRect(x - w / 2 + 6, y + h / 2 - 7, w - 12, 3);
    nib(c, dk, 1.2); for (var i = 0; i < 12; i++) { var lx = x - w / 2 + 8 + i * (w - 16) / 11; c.beginPath(); c.arc(lx, y - 2, 2.4, Math.PI, TAU); c.stroke(); }
  }
  /* a water drop */
  function drop(c, x, y, r, col) {
    c.fillStyle = col || '#7ab8e8'; c.beginPath(); c.moveTo(x, y - r * 1.8); c.quadraticCurveTo(x + r * 1.1, y - r * 0.2, x, y + r); c.quadraticCurveTo(x - r * 1.1, y - r * 0.2, x, y - r * 1.8); c.fill();
  }
  /* a shirt on a hanger, with a few creases */
  function shirt(c, x, y, s, col) {
    nib(c, '#7a6a58', 2.4); c.beginPath(); c.arc(x, y - s * 0.72, s * 0.07, Math.PI, TAU * 0.98); c.stroke();
    sline(c, x, y - s * 0.65, x - s * 0.45, y - s * 0.45); sline(c, x, y - s * 0.65, x + s * 0.45, y - s * 0.45);
    c.fillStyle = col || '#efe6d4'; c.beginPath();
    c.moveTo(x - s * 0.18, y - s * 0.6); c.lineTo(x - s * 0.48, y - s * 0.45); c.lineTo(x - s * 0.62, y - s * 0.05); c.lineTo(x - s * 0.44, y + s * 0.02);
    c.lineTo(x - s * 0.36, y - s * 0.2); c.lineTo(x - s * 0.36, y + s * 0.6); c.lineTo(x + s * 0.36, y + s * 0.6); c.lineTo(x + s * 0.36, y - s * 0.2);
    c.lineTo(x + s * 0.44, y + s * 0.02); c.lineTo(x + s * 0.62, y - s * 0.05); c.lineTo(x + s * 0.48, y - s * 0.45); c.lineTo(x + s * 0.18, y - s * 0.6);
    c.lineTo(x, y - s * 0.48); c.closePath(); c.fill();
    nib(c, '#b8ac94', 1.6); sline(c, x, y - s * 0.48, x, y + s * 0.6);
    nib(c, 'rgba(120,104,80,0.55)', 1.6);
    sline(c, x - s * 0.3, y - s * 0.1, x - s * 0.08, y + s * 0.02); sline(c, x + s * 0.06, y + s * 0.12, x + s * 0.3, y + s * 0.02); sline(c, x - s * 0.28, y + s * 0.3, x - s * 0.06, y + s * 0.4); sline(c, x + s * 0.1, y + s * 0.42, x + s * 0.3, y + s * 0.34);
    c.fillStyle = '#b8ac94'; [0, 0.2, 0.4].forEach(function (u) { circ(c, x + s * 0.04, y - s * 0.3 + s * u * 1.6, s * 0.022); });
  }
  /* a classical guitar, upright, with six strings */
  function guitar(c, x, y, s) {
    c.fillStyle = '#c88a4a'; ell(c, x, y + s * 0.32, s * 0.36, s * 0.3); ell(c, x, y - s * 0.06, s * 0.27, s * 0.22);
    c.fillStyle = '#e8b878'; ell(c, x, y + s * 0.32, s * 0.32, s * 0.26); ell(c, x, y - s * 0.06, s * 0.23, s * 0.18);
    c.fillStyle = '#3a2a20'; circ(c, x, y + s * 0.08, s * 0.1);
    c.fillStyle = '#6a4a30'; c.fillRect(x - s * 0.05, y - s * 0.78, s * 0.1, s * 0.78);
    c.fillStyle = '#5a3c24'; c.fillRect(x - s * 0.07, y - s * 0.95, s * 0.14, s * 0.18);
    c.fillStyle = '#5a3c24'; c.fillRect(x - s * 0.13, y + s * 0.42, s * 0.26, s * 0.05);
    nib(c, '#f4f4f0', 1.1); for (var i = 0; i < 6; i++) { var sx = x - s * 0.035 + i * s * 0.014; sline(c, sx, y - s * 0.88, sx + (i - 2.5) * s * 0.008, y + s * 0.44); }
  }
  /* a jar of cream with a swirl on top and a little sheep on its label */
  function jar(c, x, y, s) {
    c.fillStyle = '#d8e4ee'; GG.roundRect(c, x - s * 0.5, y - s * 0.3, s, s * 0.8, 8); c.fill();
    c.fillStyle = '#ffffff'; GG.roundRect(c, x - s * 0.36, y - s * 0.12, s * 0.72, s * 0.46, 6); c.fill();
    sheep(c, x - s * 0.04, y + s * 0.1, s * 0.28, 5);
    c.fillStyle = '#fbf6e8'; ell(c, x, y - s * 0.32, s * 0.48, s * 0.1);
    c.fillStyle = '#fffdf6'; c.beginPath(); c.moveTo(x - s * 0.3, y - s * 0.34); c.quadraticCurveTo(x - s * 0.1, y - s * 0.62, x + s * 0.04, y - s * 0.42); c.quadraticCurveTo(x + s * 0.2, y - s * 0.66, x + s * 0.3, y - s * 0.34); c.closePath(); c.fill();
    nib(c, '#e0d8c4', 1.4); c.beginPath(); c.moveTo(x - s * 0.18, y - s * 0.4); c.quadraticCurveTo(x - s * 0.02, y - s * 0.55, x + s * 0.12, y - s * 0.42); c.stroke();
    c.fillStyle = '#a8bcd0'; c.fillRect(x - s * 0.52, y - s * 0.3, s * 1.04, s * 0.06);
  }
  /* a beaker with a thread being drawn up out of it onto a rod */
  function beaker(c, x, y, s, pull) {
    var p = pull === undefined ? 1 : pull;
    c.fillStyle = 'rgba(200,220,240,0.6)'; c.fillRect(x - s * 0.4, y - s * 0.5, s * 0.8, s);
    c.fillStyle = '#cfe0c4'; c.fillRect(x - s * 0.4, y - s * 0.05, s * 0.8, s * 0.55);
    nib(c, '#9ab0c8', 2.4); c.beginPath(); c.moveTo(x - s * 0.46, y - s * 0.54); c.lineTo(x - s * 0.4, y - s * 0.5); c.lineTo(x - s * 0.4, y + s * 0.5); c.lineTo(x + s * 0.4, y + s * 0.5); c.lineTo(x + s * 0.4, y - s * 0.5); c.lineTo(x + s * 0.46, y - s * 0.54); c.stroke();
    nib(c, '#ffffff', 2); sline(c, x, y - s * 0.02, x, y - s * (0.6 + 0.4 * p));
    nib(c, '#9a7a5a', 4); sline(c, x - s * 0.4, y - s * (0.62 + 0.4 * p), x + s * 0.4, y - s * (0.62 + 0.4 * p));
    c.fillStyle = '#ffffff'; ell(c, x, y - s * (0.62 + 0.4 * p), s * 0.08, s * 0.05);
  }
  /* a factory with a sawtooth roof and no chimney, spools coming out on a belt */
  function factory(c, x, y, s) {
    c.fillStyle = '#8a8ea8'; c.fillRect(x - s * 0.5, y - s * 0.3, s, s * 0.5);
    for (var i = 0; i < 4; i++) poly(c, [x - s * 0.5 + i * s * 0.25, y - s * 0.3, x - s * 0.5 + i * s * 0.25, y - s * 0.52, x - s * 0.25 + i * s * 0.25, y - s * 0.3], '#6a6e88');
    c.fillStyle = '#c8e0f4'; for (i = 0; i < 4; i++) c.fillRect(x - s * 0.44 + i * s * 0.25, y - s * 0.18, s * 0.12, s * 0.12);
    c.fillStyle = '#4a4e64'; c.fillRect(x + s * 0.2, y - s * 0.02, s * 0.18, s * 0.22);
    c.fillStyle = '#5a5e74'; c.fillRect(x - s * 0.62, y + s * 0.3, s * 1.24, s * 0.06);
    [-0.45, -0.15, 0.15, 0.45].forEach(function (u) { spool(c, x + s * u, y + s * 0.2, s * 0.16); });
  }
  /* a cloth band hanging from a bar, holding up a block, with drops of water on it */
  function hanging(c, x, y, s) {
    c.fillStyle = '#7a6a58'; c.fillRect(x - s * 0.5, y - s * 0.62, s, s * 0.06);
    c.fillStyle = '#e8dcc0'; c.fillRect(x - s * 0.12, y - s * 0.56, s * 0.24, s * 0.7);
    nib(c, 'rgba(160,140,110,0.5)', 1); for (var i = 0; i < 9; i++) sline(c, x - s * 0.12, y - s * 0.5 + i * s * 0.07, x + s * 0.12, y - s * 0.5 + i * s * 0.07);
    c.fillStyle = '#6a7284'; GG.roundRect(c, x - s * 0.24, y + s * 0.14, s * 0.48, s * 0.34, 5); c.fill();
    c.fillStyle = '#8a92a4'; c.fillRect(x - s * 0.2, y + s * 0.17, s * 0.4, s * 0.05);
    drop(c, x - s * 0.04, y - s * 0.3, s * 0.035); drop(c, x + s * 0.05, y - s * 0.1, s * 0.03); drop(c, x - s * 0.06, y + s * 0.04, s * 0.03);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'roundseeds') {
      backdrop(c, 18, 54, 184, 248, '#a8d4f0', '#e8f0d8');
      c.fillStyle = '#8ab86a'; c.fillRect(18, 236, 184, 66);
      boll(c, 110, 150, 120, 1, 1, true);
      tag(c, 'round the seeds', 110, 282);
    } else if (id === 'bluejeans') {
      cloth(c, 18, 54, 184, 248, '#f4ecd8', '#e4d8bc');
      jeans(c, 110, 160, 140);
      tag(c, 'blue jeans', 110, 282);
    } else if (id === 'bathtowels') {
      backdrop(c, 18, 54, 184, 248, '#dcecf4', '#bcd8e8');
      c.fillStyle = '#d8c8a8'; c.fillRect(18, 238, 184, 64);
      towel(c, 110, 214, 150, 38, '#f4c8a8', '#d8a080');
      towel(c, 110, 176, 140, 38, '#a8d8c8', '#78b8a4');
      towel(c, 110, 138, 130, 38, '#f8f4ec', '#d8ccb8');
      drop(c, 56, 92, 6); drop(c, 150, 84, 5); drop(c, 170, 108, 4);
      tag(c, 'fluffy bath towels', 110, 282);
    } else if (id === 'naturalwave') {
      cloth(c, 18, 54, 184, 248, '#5a4a6a', '#43384e');
      c.fillStyle = '#2e2638'; circ(c, 104, 146, 70);
      c.save(); c.beginPath(); c.arc(104, 146, 66, 0, TAU); c.clip();
      for (i = 0; i < 5; i++) wavy(c, 30, 180, 104 + i * 21, 6, 6 + (i % 2), '#f4eedc', 3);
      c.restore();
      nib(c, '#c8a85a', 8); c.beginPath(); c.arc(104, 146, 70, 0, TAU); c.stroke();
      nib(c, '#8a6a3a', 12); sline(c, 156, 196, 186, 232);
      tag(c, 'a natural wave', 110, 282);
    } else if (id === 'goatsalpacas') {
      backdrop(c, 18, 54, 184, 248, '#b8dcf0', '#e8f0d0');
      c.fillStyle = '#9ac478'; c.fillRect(18, 214, 184, 88);
      alpaca(c, 150, 186, 70);
      goat(c, 78, 200, 72);
      tag(c, 'goats and alpacas', 110, 282);
    } else if (id === 'handcream') {
      cloth(c, 18, 54, 184, 248, '#f6eef4', '#e4d4e0');
      jar(c, 110, 160, 118);
      tag(c, 'in hand cream', 110, 282);
    } else if (id === 'inastem') {
      backdrop(c, 18, 54, 184, 248, '#b8dcf0', '#e8f0d0');
      c.fillStyle = '#9ac478'; c.fillRect(18, 246, 184, 56);
      for (i = 0; i < 4; i++) flax(c, 34 + i * 18, 250, 150 - (i % 2) * 18, true, (i % 2 ? 4 : -3));
      c.fillStyle = '#f4f0e0'; circ(c, 146, 150, 44);
      nib(c, STEMD, 4); c.beginPath(); c.arc(146, 150, 44, 0, TAU); c.stroke();
      c.fillStyle = '#cfe4b8'; circ(c, 146, 150, 36);
      c.fillStyle = '#f6f2e4'; for (i = 0; i < 12; i++) { var a = i * TAU / 12; circ(c, 146 + Math.cos(a) * 27, 150 + Math.sin(a) * 27, 5); }
      c.fillStyle = '#e8f0dc'; circ(c, 146, 150, 15);
      nib(c, '#6a8a58', 2); sline(c, 112, 178, 90, 200);
      tag(c, 'inside a stem', 110, 282);
    } else if (id === 'wetstrong') {
      backdrop(c, 18, 54, 184, 248, '#c8dcec', '#e8eef4');
      hanging(c, 92, 164, 170);
      for (i = 0; i < 6; i++) drop(c, 40 + (i * 37) % 150, 74 + (i * 29) % 40, 3.4);
      words(c, '+20%', 166, 132, 22, '#3a5a9a');
      tag(c, 'stronger when wet', 110, 282);
    } else if (id === 'cooltouch') {
      backdrop(c, 18, 54, 184, 248, '#9ad0f4', '#e4f2f8');
      c.fillStyle = '#ffd84a'; circ(c, 56, 94, 18);
      nib(c, '#ffd84a', 3); for (i = 0; i < 8; i++) { var r0 = i * TAU / 8; sline(c, 56 + Math.cos(r0) * 24, 94 + Math.sin(r0) * 24, 56 + Math.cos(r0) * 31, 94 + Math.sin(r0) * 31); }
      shirt(c, 120, 172, 130);
      tag(c, 'cool to touch', 110, 282);
    } else if (id === 'firstmade') {
      backdrop(c, 18, 54, 184, 248, '#e8ecf4', '#d0d8e8');
      c.fillStyle = '#c8b898'; c.fillRect(18, 230, 184, 72);
      beaker(c, 88, 186, 80, 1);
      c.fillStyle = '#ffffff'; c.fillRect(140, 84, 52, 56); c.fillStyle = '#d86a5a'; c.fillRect(140, 84, 52, 14);
      words(c, '1935', 166, 120, 17, '#43384e');
      tag(c, 'first made in 1935', 110, 282);
    } else if (id === 'notgrown') {
      backdrop(c, 18, 54, 184, 248, '#c8e0f0', '#e8eef0');
      c.fillStyle = '#b0b8a8'; c.fillRect(18, 228, 184, 74);
      factory(c, 110, 178, 160);
      tag(c, 'never grown', 110, 282);
    } else if (id === 'guitarstrings') {
      cloth(c, 18, 54, 184, 248, '#f2e8f0', '#dccce0');
      guitar(c, 110, 180, 125);
      tag(c, 'guitar strings', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#43384e';
  var IX = { ct: 238, wl: 284, ln: 330, ny: 376 }, IY = 86;
  var WX = { ct: 222, wl: 310, ln: 222, ny: 310 }, WY = { ct: 140, wl: 140, ln: 206, ny: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far it has come along, 0 to 1, over most of each go */
  function grown(t) { return ease(clamp(beat(t) / 0.8, 0, 1)); }
  /* the wool fibre: how far it is stretched, 0 to 1: pulled out, held, then springing back */
  function stretch(t) {
    var b = beat(t);
    if (b < 0.35) return ease(b / 0.35);
    if (b < 0.55) return 1;
    if (b < 0.75) return 1 - ease((b - 0.55) / 0.2);
    return 0;
  }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    backdrop(c, x, y, WW, WH, '#5a4a6a', '#3a3046');
    var mx = x + WW / 2, my = y + WH / 2, g = lit ? grown(t) : 1;
    if (k === 'ct') boll(c, mx, my + 2, 40, lit ? g : 1, lit ? g : 1, false);
    else if (k === 'wl') { var s = lit ? stretch(t) : 0, half = 26 + 10 * s; wavy(c, mx - half, mx + half, my, 6 * (1 - s) + 0.4, 5, '#f4eedc', 3); c.fillStyle = '#c8a85a'; circ(c, mx - half, my, 3.5); circ(c, mx + half, my, 3.5); }
    else if (k === 'ln') {
      var sx = mx + 34 - 60 * g;
      nib(c, STEM, 7); sline(c, mx - 34, my, sx, my);
      for (var i = 0; i < 4; i++) { var off = (i - 1.5) * 5; nib(c, '#f2ead4', 2); c.beginPath(); c.moveTo(sx, my); c.quadraticCurveTo(sx + 12, my + off * 0.5, mx + 38, my + off * 1.8); c.stroke(); }
    } else spinneret(c, mx, my - 16, 56, 4 + 38 * g, 5);
    c.restore();
  }
  var SAY = { ct: 'a boll opening', wl: 'springing back', ln: 'fibres from a stem', ny: 'threads from holes' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-fibres', BG, 0.6, function (e2) {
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

  /* the key at the side: a little drawing of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.fillStyle = '#5a4a6a'; c.fillRect(x - 15, y - 15, 30, 30);
    if (k === 'ct') boll(c, x, y, 16, 1, 1, false);
    else if (k === 'wl') { for (var w = 0; w < 3; w++) wavy(c, x - 11, x + 11, y - 6 + w * 6, 1.8, 3, '#f4eedc', 2); }
    else if (k === 'ln') {
      c.fillStyle = FLAX; for (var p = 0; p < 5; p++) { var a = p * TAU / 5 - Math.PI / 2; ell(c, x + Math.cos(a) * 5.5, y + Math.sin(a) * 5.5, 5.5, 3.8, a); }
      c.fillStyle = '#f2e08a'; circ(c, x, y, 2.6);
    } else spool(c, x, y, 20);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which fibre is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Fibres = GG.dr.kit('fibres', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.grown = grown; SET.stretch = stretch;
  GG.pickTable(SET, {
    key: 'fibres', pre: 'uw', per: PER_DAY, order: order, qs: QS, facts: GG.FIBRES_FACTS, next: 'nextCard',
    intro: 'Cloth is made from fibres. Cotton and linen grow on plants, wool grows on animals, and nylon is made from chemicals in a factory.',
    q: 'Which fibre is it?',
    run: 'Off to find out\u2026', more: 'And a question about fibres:',
    at: 'the fibres board'
  });
  GG.tableBase(SET, { label: ['CLOTH', 'fibres board'], prompt: ['Tap to look at the fibres', 'Tap to look at today\u2019s fibre cards'], spot: [319, 1180, -300, 14, true, 2], key: 'fibres', pre: 'uw', hint: 'Near here there is a fibres board. Is each card about cotton, wool, linen or nylon?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a spool of thread and a puff of cotton. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#43384e'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#5a4a6a'; c.fillRect(-15, -47, 30, 28);
      spool(c, -6, -33, 14);
      puff(c, 7, -34, 8, 9);
    }], draw: ['uw-stage', GG.dr.scene(SET, 'screen-fibres', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
