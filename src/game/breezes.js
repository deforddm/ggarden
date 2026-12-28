/* Guin's Garden - v1.346: Sea, land, valley or mountain breeze?

   A breezes board: on the left of the card, a picture of one of four
   breezes that come and go with the day and the night, the sea breeze
   (blowing in from the sea on a sunny day, as the land warms faster than
   the water), the land breeze (blowing out from the land at night, when
   the land is the cooler), the valley breeze (warm air flowing up sunny
   slopes in the day) or the mountain breeze (cold air flowing down the
   slopes at night); on the right, four windows, two little coasts and two
   little valleys, by day and by night, where the card's one lights up in
   gold and its breeze blows. Each day three cards come up, one at a time,
   out of twelve, and she says which breeze it is. The weather boards have
   the Beaufort scale, storms and fronts, but nothing on these. Checked
   (December 2026):
   - NOAA JetStream, "The Sea Breeze": differential heating; over land the
     air warms and a weak thermal low forms, and the cooler, denser air
     over the water spreads inland, undercutting it; the sea breeze front
     acts like a cold front: the air temperature can drop 15 to 20 F after
     it passes, and the wind changes; thunderstorms often develop along
     sea breeze fronts (Florida); at the northern tip of New Zealand sea
     breezes from opposite coasts may collide, and their two lines of
     thunderstorms combine into one; the land breeze is the opposite, at
     night, when the land's temperature falls below the sea's; it is most
     common in autumn and winter, when the water is still fairly warm and
     nights are cool; it is often much weaker than a sea breeze, as the
     cooling ground holds back rising air; terrain, vegetation and
     buildings hold back its flow from land to water.
   - US National Weather Service, Houston/Galveston training pages
     ("Prevailing Winds"; "Atmospheric Circulations"): the sea breeze by
     day, the land breeze at night; slopes not covered by snow are warmed
     in the day, and the air in contact with them, warmer and less dense,
     flows up the slope, an anabatic wind (or valley breeze); at night the
     slopes cool, and the cooler, denser air blows down into the valley, a
     katabatic wind (sometimes called a mountain breeze); in southern
     Florida, sea breeze thunderstorms form almost daily in summer.
   - Met Office, Fact sheet 14, "Microclimates": an anabatic wind blows up
     a slope heated by sunshine, on the sunny side of a hill, warmer than
     the opposite slope; on clear, calm nights cool air flows downhill and
     gathers on the valley floor and in dips, frost hollows, where fog or
     frost can form; valley fog forms as heavier cold air settles into a
     valley, and can last for several days in calm weather.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.breezes = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,40,56,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8235;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'sea', name: 'Sea breeze', short: 'Sea', secret: 'Blows in by day' },
    { id: 'lnd', name: 'Land breeze', short: 'Land', secret: 'Blows out at night' },
    { id: 'val', name: 'Valley breeze', short: 'Valley', secret: 'Uphill by day' },
    { id: 'mtn', name: 'Mountain breeze', short: 'Mountain', secret: 'Downhill at night' }
  ];
  var CARDS = [
    { id: 'sunny', k: 'sea', name: 'A sunny day', ask: 'On a sunny day, the land warms up faster than the water, and cool air blows in onto the land.',
      says: 'Sea breeze! Its cool air pushes in under the warm air over the land.' },
    { id: 'cooler', k: 'sea', name: 'Suddenly cooler', ask: 'When its front goes by, the air can turn cooler by as much as 15 to 20 \u00b0F.',
      says: 'Sea breeze! The wind changes as its front passes too.' },
    { id: 'meet', k: 'sea', name: 'Head on', ask: 'At the northern tip of New Zealand, two of these, from opposite coasts, can meet.',
      says: 'Sea breeze! Their two lines of storms can join into one.' },
    { id: 'night', k: 'lnd', name: 'After dark', ask: 'At night, the land cools below the temperature of the sea, and air flows out over the water.',
      says: 'Land breeze! By day the wind blows the other way.' },
    { id: 'weak', k: 'lnd', name: 'The weaker one', ask: 'It is often much weaker than the breeze that blows the other way by day.',
      says: 'Land breeze! Over the cooling ground, the air hardly rises.' },
    { id: 'autumn', k: 'lnd', name: 'Cool autumn nights', ask: 'It is most common in autumn and winter, when the water is still fairly warm and the nights are cool.',
      says: 'Land breeze! Hills, trees and buildings can get in its way.' },
    { id: 'uphill', k: 'val', name: 'Warm slopes', ask: 'In the day, sunshine warms the hillsides, and the air flows up the slopes.',
      says: 'Valley breeze! Warm air is lighter, so it rises up the hill.' },
    { id: 'side', k: 'val', name: 'The sunny side', ask: 'It blows up the sunny side of a hill, which is warmer than the shady side.',
      says: 'Valley breeze! Slopes covered in snow do not warm up enough for it.' },
    { id: 'ana', k: 'val', name: 'Another name', ask: 'This wind is also called an anabatic wind.',
      says: 'Valley breeze! It blows up a slope that the sunshine has warmed.' },
    { id: 'down', k: 'mtn', name: 'Cold air slides down', ask: 'At night, the hillsides cool, and cold, heavy air flows down into the valley.',
      says: 'Mountain breeze! It is a kind of katabatic wind.' },
    { id: 'dips', k: 'mtn', name: 'In the dips', ask: 'On a clear, calm night, cold air gathers in dips in the ground, where frost can form.',
      says: 'Mountain breeze! These dips are called frost hollows.' },
    { id: 'fog', k: 'mtn', name: 'Valley fog', ask: 'Cold air settling into a valley can fill it with fog that lasts for days in calm weather.',
      says: 'Mountain breeze! The fog stays low, under warmer air.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'why', q: 'Why does a sea breeze blow in on a sunny day?',
      opts: ['The land warms up faster than the sea', 'The Moon pulls the air', 'The waves push it'], right: 0,
      why: 'The land warms up faster than the water, and cooler air from the sea moves in.' },
    { id: 'night', q: 'When does a land breeze blow?',
      opts: ['At night', 'At noon', 'Only in summer'], right: 0,
      why: 'A land breeze blows at night, when the land is cooler than the sea.' },
    { id: 'storms', q: 'What often grows along a sea breeze front in Florida in summer?',
      opts: ['Thunderstorms', 'Thick snowdrifts', 'Rainbows'], right: 0,
      why: 'Thunderstorms often grow along sea breeze fronts, almost every day in summer in southern Florida.' },
    { id: 'uphill', q: 'Which way does a valley breeze blow?',
      opts: ['Up the slopes', 'Down the slopes', 'Round in circles'], right: 0,
      why: 'It blows up the slopes, as the sunshine warms them.' },
    { id: 'gather', q: 'Where does cold air gather on a clear, calm night?',
      opts: ['In valleys and hollows', 'On the hilltops', 'High above the clouds in space'], right: 0,
      why: 'Cold air is heavy, so it flows downhill and gathers in valleys and hollows.' },
    { id: 'weaker', q: 'Which is usually stronger, a sea breeze or a land breeze?',
      opts: ['A sea breeze', 'A land breeze', 'They are always the same'], right: 0,
      why: 'The sea breeze. A land breeze is often much weaker.' },
    { id: 'fog', q: 'What can form in a valley when cold air settles there?',
      opts: ['Fog or frost', 'A rainbow', 'A sandstorm'], right: 0,
      why: 'Fog or frost can form where the cold air gathers.' },
    { id: 'cooler', q: 'What happens to the air when a sea breeze front arrives?',
      opts: ['It gets cooler', 'It gets much hotter', 'It turns to snow'], right: 0,
      why: 'It gets cooler, sometimes by as much as 15 to 20 \u00b0F.' }
  ];
  GG.BREEZES_FACTS = [
    'On a sunny day, the land warms up faster than the sea. The air over the land rises, and cooler air blows in from the sea: a sea breeze.',
    'At night the land cools down below the temperature of the sea, and a land breeze blows from the land out over the water.',
    'When a sea breeze front passes, the air can turn cooler by as much as 15 to 20 \u00b0F (about 8 to 11 \u00b0C).',
    'Thunderstorms often grow along a sea breeze front. In southern Florida in summer, they form almost every day.',
    'Land breezes are often much weaker than sea breezes. They are most common in autumn and winter, when the sea is still fairly warm and the nights are cool.',
    'In the day, sunshine warms the hillsides, and the warm air flows up the slopes: a valley breeze, also called an anabatic wind.',
    'At night the hillsides cool down, and the cold, heavy air flows down into the valley: a mountain breeze, a kind of katabatic wind.',
    'On clear, calm nights, cold air gathers on valley floors and in dips called frost hollows, where fog or frost can form.',
    'Valley fog forms when cold air settles into a valley, and it can last for several days when the weather is calm.',
    'At the northern tip of New Zealand, sea breezes from the two coasts can meet head on.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#182838', ARROW = '#ffffff';
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function sky(c, x, y, w, h, night) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    if (night) { g.addColorStop(0, '#101a38'); g.addColorStop(1, '#2a3a68'); }
    else { g.addColorStop(0, '#5aa6e0'); g.addColorStop(1, '#cfe8f8'); }
    c.fillStyle = g; c.fillRect(x, y, w, h);
    if (night) { c.fillStyle = '#ffffff'; for (var i = 0; i < 8; i++) circ(c, x + 6 + rnd(i, x + 3) * (w - 12), y + 6 + rnd(i, y + 5) * h * 0.4, 1); }
  }
  function sun(c, x, y, r) { c.fillStyle = 'rgba(255,220,90,0.35)'; circ(c, x, y, r * 1.6); c.fillStyle = '#ffd24a'; circ(c, x, y, r); }
  function moon(c, x, y, r, bg) { c.fillStyle = '#f6eec0'; circ(c, x, y, r); c.fillStyle = bg; circ(c, x + r * 0.45, y - r * 0.25, r * 0.85); }
  /* an arrow from (x, y) in direction a, length L */
  function arrow(c, x, y, a, L, col, w) {
    var ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L, hw = (w || 6) * 1.8;
    nib(c, col || ARROW, w || 6); sline(c, x, y, x + Math.cos(a) * (L - hw), y + Math.sin(a) * (L - hw));
    c.fillStyle = col || ARROW;
    poly(c, [ex, ey, ex - Math.cos(a) * hw * 1.6 + Math.cos(a + Math.PI / 2) * hw, ey - Math.sin(a) * hw * 1.6 + Math.sin(a + Math.PI / 2) * hw, ex - Math.cos(a) * hw * 1.6 - Math.cos(a + Math.PI / 2) * hw, ey - Math.sin(a) * hw * 1.6 - Math.sin(a + Math.PI / 2) * hw]);
  }
  /* a coast seen from the side: the sea on the left, the land on the right, the shore at sx; y the sea level */
  function coast(c, x, y, w, h, sx, night, trees) {
    c.fillStyle = night ? '#1e4a78' : '#3a8ad0'; c.fillRect(x, y, sx - x, h);
    c.fillStyle = night ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.55)';
    for (var i = 0; i < 4; i++) c.fillRect(x + 6 + i * (sx - x - 12) / 4, y + 4 + (i % 2) * 6, (sx - x) / 8, 2);
    c.fillStyle = night ? '#a89060' : '#e8d08a'; poly(c, [sx - 6, y + h, sx - 6, y + 2, sx + 10, y - 2, sx + 10, y + h]);
    c.fillStyle = night ? '#2e5a34' : '#6aac4a'; poly(c, [sx + 8, y + h, sx + 8, y - 2, x + w, y - 10, x + w, y + h]);
    if (trees) for (var t = 0; t < 3; t++) {
      var tx = sx + 26 + t * (x + w - sx - 30) / 3, ty = y - 4 - t * 2;
      c.fillStyle = '#6a4a2a'; c.fillRect(tx - 1.5, ty - 10, 3, 10);
      c.fillStyle = trees === true ? (night ? '#244a2a' : '#3a7a3a') : trees; circ(c, tx, ty - 14, 8);
    }
  }
  /* a valley seen from the side: two slopes rising from a floor at (cx, y) to the edges */
  function valley(c, x, y, w, h, cx, night, snow) {
    var top = y - h;
    c.fillStyle = night ? '#3a4a5a' : '#7a8a6a';
    poly(c, [x, y + 30, x, top, cx - 20, y, cx + 20, y, x + w, top + 10, x + w, y + 30]);
    c.fillStyle = night ? '#2e5a34' : '#6aac4a'; c.fillRect(cx - 24, y - 2, 48, 32);
    if (snow) { c.fillStyle = '#f4f8fc'; poly(c, [x, top, x + 30, top + 26, x, top + 34]); poly(c, [x + w, top + 10, x + w - 30, top + 34, x + w, top + 42]); }
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var night = ['night', 'weak', 'autumn', 'down', 'dips', 'fog'].indexOf(id) >= 0, bg = night ? '#101a38' : '#5aa6e0';
    sky(c, 18, 54, 184, 248, night);
    var i;
    if (id === 'sunny') {
      sun(c, 170, 86, 14);
      coast(c, 18, 210, 184, 92, 96, false);
      nib(c, 'rgba(255,240,200,0.8)', 2); for (i = 0; i < 3; i++) { var hx = 128 + i * 22; c.beginPath(); c.moveTo(hx, 196); c.quadraticCurveTo(hx + 5, 186, hx, 176); c.quadraticCurveTo(hx - 5, 166, hx, 156); c.stroke(); }
      arrow(c, 34, 196, 0, 90);
      c.globalAlpha = 0.5; arrow(c, 150, 120, Math.PI, 90, '#ffffff', 3); c.globalAlpha = 1;
      tag(c, 'the land warms faster', 110, 278);
    } else if (id === 'cooler') {
      sun(c, 40, 86, 12);
      coast(c, 18, 230, 184, 72, 70, false);
      c.save(); c.translate(160, 176);
      c.fillStyle = '#f4f6fa'; c.fillRect(-6, -60, 12, 60); circ(c, 0, 6, 12);
      c.fillStyle = '#e8604a'; circ(c, 0, 6, 8); c.fillRect(-3, -24, 6, 30);
      c.restore();
      c.fillStyle = '#2a6ab0'; poly(c, [118, 112, 128, 112, 128, 146, 136, 146, 123, 162, 110, 146, 118, 146]);
      arrow(c, 28, 212, 0, 84);
      tag(c, '15 to 20 \u00b0F cooler', 110, 278);
    } else if (id === 'meet') {
      /* a narrow strip of land with the sea on both sides, the two breezes meeting over it under a storm cloud */
      c.fillStyle = '#3a8ad0'; c.fillRect(18, 214, 184, 88);
      c.fillStyle = '#e8d08a'; poly(c, [70, 302, 78, 212, 142, 212, 150, 302]);
      c.fillStyle = '#6aac4a'; poly(c, [80, 302, 86, 208, 134, 208, 140, 302]);
      c.fillStyle = '#7a8496'; c.beginPath(); c.ellipse(110, 112, 46, 22, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(90, 122, 26, 16, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(132, 122, 26, 16, 0, 0, TAU); c.fill();
      c.fillStyle = GOLD; poly(c, [112, 134, 100, 160, 110, 160, 102, 182, 122, 152, 112, 152, 120, 134]);
      arrow(c, 24, 198, 0, 68); arrow(c, 196, 198, Math.PI, 68);
      tag(c, 'from both coasts', 110, 260);
    } else if (id === 'night') {
      moon(c, 170, 86, 12, bg);
      coast(c, 18, 210, 184, 92, 96, true);
      arrow(c, 186, 196, Math.PI, 112);
      tag(c, 'land cooler than sea', 110, 278);
    } else if (id === 'weak') {
      moon(c, 40, 86, 12, bg);
      coast(c, 18, 210, 184, 92, 96, true);
      c.globalAlpha = 0.3; arrow(c, 34, 150, 0, 140, '#ffffff', 9); c.globalAlpha = 1;
      arrow(c, 172, 196, Math.PI, 70, '#ffffff', 3);
      tag(c, 'just a gentle flow', 110, 278);
    } else if (id === 'autumn') {
      moon(c, 170, 86, 12, bg);
      coast(c, 18, 210, 184, 92, 86, true, '#c86a2a');
      c.fillStyle = '#d88a3a'; for (i = 0; i < 6; i++) { c.save(); c.translate(120 + rnd(i, 1) * 70, 120 + rnd(i, 2) * 50); c.rotate(rnd(i, 3) * 6); c.beginPath(); c.ellipse(0, 0, 4, 2, 0, 0, TAU); c.fill(); c.restore(); }
      arrow(c, 186, 192, Math.PI, 110);
      tag(c, 'autumn and winter', 110, 278);
    } else if (id === 'uphill') {
      sun(c, 110, 84, 13);
      valley(c, 18, 250, 184, 130, 110, false);
      arrow(c, 96, 232, Math.atan2(-120, -78), 100); arrow(c, 124, 232, Math.atan2(-110, 78), 100);
      tag(c, 'up the warm slopes', 110, 280);
    } else if (id === 'side') {
      sun(c, 40, 86, 13);
      c.fillStyle = '#8aa86a'; poly(c, [18, 302, 110, 130, 110, 302]);
      c.fillStyle = '#3e5a4a'; poly(c, [110, 302, 110, 130, 202, 302]);
      arrow(c, 40, 262, Math.atan2(-118, 62), 120);
      tag(c, 'the sunny side', 110, 286);
    } else if (id === 'ana') {
      sun(c, 170, 84, 13);
      c.fillStyle = '#7a8a6a'; poly(c, [18, 302, 18, 280, 150, 120, 202, 140, 202, 302]);
      c.fillStyle = '#6aac4a'; poly(c, [18, 302, 18, 286, 150, 128, 202, 148, 202, 302]);
      arrow(c, 34, 250, Math.atan2(-128, 116), 150);
      tag(c, 'an anabatic wind', 110, 284);
    } else if (id === 'down') {
      moon(c, 110, 86, 12, bg);
      valley(c, 18, 250, 184, 130, 110, true);
      arrow(c, 34, 140, Math.atan2(110, 70), 100, '#9ad0ff'); arrow(c, 186, 150, Math.atan2(100, -70), 100, '#9ad0ff');
      tag(c, 'down into the valley', 110, 280);
    } else if (id === 'dips') {
      moon(c, 170, 86, 12, bg);
      c.fillStyle = '#2e5a34'; c.beginPath(); c.moveTo(18, 302); c.lineTo(18, 190); c.quadraticCurveTo(70, 200, 110, 246); c.quadraticCurveTo(150, 200, 202, 186); c.lineTo(202, 302); c.closePath(); c.fill();
      c.fillStyle = 'rgba(150,200,255,0.35)'; c.beginPath(); c.ellipse(110, 246, 44, 16, 0, Math.PI, 0); c.fill();
      c.fillStyle = '#eef6ff'; for (i = 0; i < 14; i++) { var fx = 80 + rnd(i, 7) * 60; circ(c, fx, 246 + Math.abs(fx - 110) * -0.2 + rnd(i, 8) * 6, 1.6); }
      arrow(c, 40, 176, Math.atan2(50, 50), 60, '#9ad0ff', 4); arrow(c, 180, 172, Math.atan2(52, -50), 60, '#9ad0ff', 4);
      tag(c, 'frost in the dips', 110, 282);
    } else if (id === 'fog') {
      moon(c, 40, 82, 11, bg);
      valley(c, 18, 250, 184, 140, 110, true);
      /* the fog lies in the bottom of the valley, between its slopes, with a soft rolling top */
      c.save(); c.beginPath(); c.moveTo(18, 110); c.lineTo(90, 250); c.lineTo(130, 250); c.lineTo(202, 120); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.clip();
      c.fillStyle = 'rgba(232,238,246,0.8)'; c.fillRect(18, 198, 184, 60);
      for (i = 0; i < 7; i++) { c.beginPath(); c.ellipse(46 + i * 22, 198 + (i % 2) * 3, 15, 8, 0, 0, TAU); c.fill(); }
      c.restore();
      tag(c, 'fog in the valley', 110, 280);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#182838';
  var IX = { sea: 238, lnd: 284, val: 330, mtn: 376 }, IY = 86;
  var WX = { sea: 222, lnd: 310, val: 222, mtn: 310 }, WY = { sea: 140, lnd: 140, val: 206, mtn: 206 }, WW = 84, WH = 62;
  /* the breeze in a window: a row of short dashes moving along a line, so it reads as blowing */
  function puffs(c, x0, y0, x1, y1, t, lit) {
    var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
    nib(c, lit ? GOLD : '#ffffff', 2.5);
    for (var i = 0; i < 3; i++) {
      var f = ((lit ? t * 0.6 : 0) + i / 3) % 1, px = x0 + Math.cos(a) * L * f, py = y0 + Math.sin(a) * L * f;
      sline(c, px, py, px + Math.cos(a) * 8, py + Math.sin(a) * 8);
    }
    arrow(c, x1 - Math.cos(a) * 10, y1 - Math.sin(a) * 10, a, 10, lit ? GOLD : '#ffffff', 2.5);
  }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var night = k === 'lnd' || k === 'mtn', bg = night ? '#101a38' : '#5aa6e0';
    sky(c, x, y, WW, WH, night);
    if (night) moon(c, x + 68, y + 12, 5, bg); else sun(c, x + 68, y + 12, 5);
    if (k === 'sea' || k === 'lnd') {
      coast(c, x, y + 44, WW, 18, x + 40, night);
      if (k === 'sea') puffs(c, x + 8, y + 36, x + 66, y + 36, t, lit); else puffs(c, x + 76, y + 36, x + 18, y + 36, t, lit);
    } else {
      valley(c, x, y + 54, WW, 40, x + 42, night);
      if (k === 'val') { puffs(c, x + 36, y + 48, x + 12, y + 22, t, lit); puffs(c, x + 48, y + 48, x + 72, y + 24, t, lit); }
      else { puffs(c, x + 12, y + 20, x + 36, y + 46, t, lit); puffs(c, x + 72, y + 22, x + 48, y + 46, t, lit); }
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-breezes', BG, 0.6, function (e2) {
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
  var SAY = { sea: 'in from the sea, by day', lnd: 'out to sea, at night', val: 'up the slopes, by day', mtn: 'cold air flows down' };

  /* the key at the side: a coast or a valley, by day or by night, with its arrow */
  function sign(c, k, x, y) {
    var night = k === 'lnd' || k === 'mtn';
    c.fillStyle = night ? '#1a2850' : '#6ab0e4'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'sea' || k === 'lnd') {
      c.fillStyle = night ? '#1e4a78' : '#2a78c0'; c.fillRect(x - 15, y + 4, 15, 12);
      c.fillStyle = night ? '#2e5a34' : '#5a9a3a'; c.fillRect(x, y + 2, 15, 14);
      arrow(c, k === 'sea' ? x - 10 : x + 10, y - 3, k === 'sea' ? 0 : Math.PI, 20, '#ffffff', 2.5);
    } else {
      c.fillStyle = night ? '#3a4a5a' : '#7a8a6a'; poly(c, [x - 15, y + 15, x - 15, y - 6, x, y + 10, x + 15, y - 6, x + 15, y + 15]);
      if (k === 'val') arrow(c, x - 3, y + 6, Math.atan2(-10, -8), 13, '#ffffff', 2.5);
      else arrow(c, x - 12, y - 6, Math.atan2(10, 8), 13, '#9ad0ff', 2.5);
    }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which breeze is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Breezes = GG.dr.kit('breezes', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'breezes', pre: 'qy', per: PER_DAY, order: order, qs: QS, facts: GG.BREEZES_FACTS, next: 'nextCard',
    intro: 'Here are four breezes that come and go with the day and the night.',
    q: 'Which breeze is it?',
    run: 'Off to find out\u2026', more: 'And a question about breezes:',
    at: 'the breezes board'
  });
  GG.tableBase(SET, { label: ['BREEZES', 'breezes board'], prompt: ['Tap to look at the breezes', 'Tap to look at today\u2019s breeze cards'], spot: [273, 1180, 300, 14, true, 2], key: 'breezes', pre: 'qy', hint: 'Near here there is a breezes board. Is each card about a sea, land, valley or mountain breeze?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a coast and a breeze on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#6ab0e4'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#2a78c0'; c.fillRect(-18, -24, 18, 8); c.fillStyle = '#5a9a3a'; c.fillRect(0, -26, 18, 10);
      arrow(c, -12, -34, 0, 22, '#ffffff', 2.5);
    }], draw: ['qy-stage', GG.dr.scene(SET, 'screen-breezes', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
