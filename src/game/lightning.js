/* Guin's Garden - v1.341: Ground strike, sprite, blue jet or elf?

   A lightning board: on the left of the card, a picture about one of four
   kinds of lightning flash, the ground strike (a stepped leader zigzags
   down, and a bright return stroke races back up), the sprite (red shapes
   like jellyfish high above a storm), the blue jet (narrow cones shooting
   up from the top of a storm) or the elf (a glowing disk that spreads out
   far above it); on the right, four windows, one for each, a storm cloud
   at night, where the card's one lights up in gold and flashes. Each day
   three cards come up, one at a time, out of twelve, and she says which
   flash it is. The garden has boards for storms, static electricity and
   the electricity in a home, but none for the kinds of lightning, and
   nothing here is about harm lightning does. Checked (December 2026):
   - NOAA National Severe Storms Laboratory, Severe Weather 101, "Types of
     lightning": a negative cloud-to-ground flash has a stepped leader,
     invisible to the eye, that zigzags downward in roughly 50-yard
     segments, in less time than it takes to blink, followed by a bright
     return stroke that travels about 60,000 miles per second back towards
     the cloud; one or as many as 20 return strokes, so lightning
     flickers; the channel is one to two inches across; intra-cloud
     flashes stay within the cloud, and one that lights up a cloud as a
     sheet is called sheet lightning; lightning can also go from one cloud
     to another; sprites are mostly red, shaped like jellyfish, carrots or
     columns, extend up to 60 miles from the cloud top, appear directly
     above an active thunderstorm, and are not bright, so can only be seen
     at night; blue jets extend up in narrow cones fanning out, disappear
     at heights of 25 to 35 miles, last a fraction of a second and have
     been witnessed by pilots; gigantic jets go even higher, to the
     ionosphere; elves are rapidly expanding disk-shaped regions of glow,
     up to 300 miles across, lasting less than a thousandth of a second,
     discovered in 1992 by a low-light video camera on the Space Shuttle;
     pilots reported lightning above storms for years before researchers
     documented these with sensitive video cameras.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.lightning = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(26,26,48,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8085;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'gnd', name: 'Ground strike', short: 'Ground', secret: 'Zigzags to the ground' },
    { id: 'spr', name: 'Sprite', short: 'Sprite', secret: 'Red jellyfish shapes' },
    { id: 'jet', name: 'Blue jet', short: 'Jet', secret: 'Cones shooting up' },
    { id: 'elf', name: 'Elf', short: 'Elf', secret: 'A glowing disk' }
  ];
  var CARDS = [
    { id: 'steps', k: 'gnd', name: 'Fifty-yard steps', ask: 'It zigzags down from the cloud in steps of about 50 yards, faster than you can blink.',
      says: 'Ground strike! The steps are called a stepped leader.' },
    { id: 'stroke', k: 'gnd', name: 'Racing back up', ask: 'Its bright stroke races back up to the cloud at about 60,000 miles a second.',
      says: 'Ground strike! That bright part is the return stroke.' },
    { id: 'flicker', k: 'gnd', name: 'Up to 20 times', ask: 'It can flash along the same path up to 20 times, so it seems to flicker.',
      says: 'Ground strike! Its path is only one or two inches wide.' },
    { id: 'jelly', k: 'spr', name: 'Carrots and columns', ask: 'Shapes like jellyfish, carrots or columns glow red, high above a storm.',
      says: 'Sprite! Sprites are mostly red.' },
    { id: 'sixty', k: 'spr', name: 'Sixty miles above', ask: 'It can reach up to 60 miles above the top of a thunderstorm cloud.',
      says: 'Sprite! It glows right above a busy storm.' },
    { id: 'night', k: 'spr', name: 'Only at night', ask: 'It is so faint that it can only be seen at night.',
      says: 'Sprite! Sensitive video cameras can record them.' },
    { id: 'cones', k: 'jet', name: 'Fanning out', ask: 'Narrow cones of light shoot up from the top of a storm and fan out.',
      says: 'Blue jet! It goes up from the cloud, not down.' },
    { id: 'pilots', k: 'jet', name: 'Seen by pilots', ask: 'Pilots flying near storms have seen these flashes, which last only a fraction of a second.',
      says: 'Blue jet! It shoots up from the top of a storm.' },
    { id: 'fades', k: 'jet', name: 'Gone by 35 miles', ask: 'It shoots upwards and fades away 25 to 35 miles up.',
      says: 'Blue jet! Gigantic jets go even higher.' },
    { id: 'disk', k: 'elf', name: 'Spreading out', ask: 'A flat patch of glowing light spreads out very fast, high above a storm.',
      says: 'Elf! Elves are shaped like disks.' },
    { id: 'wide', k: 'elf', name: '300 miles across', ask: 'Its glow can spread out to as much as 300 miles across.',
      says: 'Elf! It lasts less than a thousandth of a second.' },
    { id: 'shuttle', k: 'elf', name: 'Found in 1992', ask: 'It was discovered in 1992 by a low-light video camera on the Space Shuttle.',
      says: 'Elf! The camera looked down on storms from space.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'speed', q: 'How fast does the return stroke race back up to the cloud?',
      opts: ['About 60,000 miles a second', 'About 60 miles an hour', 'About as fast as a bicycle'], right: 0,
      why: 'The bright return stroke travels at about 60,000 miles a second.' },
    { id: 'steps', q: 'In steps of about what size does a stepped leader zigzag down?',
      opts: ['About 50 yards', 'About 5 miles at a time', 'About 1 inch'], right: 0,
      why: 'It zigzags down in steps of roughly 50 yards, too fast and too faint to see.' },
    { id: 'red', q: 'What colour are sprites mostly?',
      opts: ['Red', 'Green', 'Purple'], right: 0,
      why: 'Sprites are mostly red, shaped like jellyfish, carrots or columns.' },
    { id: 'night', q: 'Why can sprites only be seen at night?',
      opts: ['They are not very bright', 'They only happen in winter', 'They hide behind the Moon'], right: 0,
      why: 'Sprites are faint, so the daylight hides them.' },
    { id: 'pilots', q: 'Who saw lightning above storms for years before cameras recorded it?',
      opts: ['Pilots', 'Fishermen', 'Astronomers on the Moon'], right: 0,
      why: 'Pilots saw them for years before scientists recorded them with sensitive video cameras.' },
    { id: 'year', q: 'When were elves discovered?',
      opts: ['In 1992', 'In 1492', 'In 1792'], right: 0,
      why: 'A low-light video camera on the Space Shuttle found them in 1992.' },
    { id: 'shuttle', q: 'What found the first elves?',
      opts: ['A camera on the Space Shuttle', 'A telescope in a garden', 'A balloon full of sand'], right: 0,
      why: 'A low-light video camera on the Space Shuttle.' },
    { id: 'wide', q: 'How wide is the path of a lightning flash?',
      opts: ['One or two inches', 'One or two miles', 'As wide as a house'], right: 0,
      why: 'The channel that carries the flash is only one or two inches across.' }
  ];
  GG.LIGHTNING_FACTS = [
    'In a ground strike, a stepped leader zigzags down from the cloud in steps of about 50 yards, faster than you can blink and too faint to see.',
    'Then a bright return stroke races back up to the cloud at about 60,000 miles a second.',
    'A flash can have up to 20 return strokes along the same path. That is why lightning flickers.',
    'The channel that carries a lightning flash is only one or two inches wide.',
    'Lightning that stays inside a cloud is called intra-cloud lightning. When it lights up the whole cloud, people call it sheet lightning.',
    'Lightning can also jump from one cloud to another.',
    'Sprites are flashes of mostly red light high above a thunderstorm, shaped like jellyfish, carrots or columns.',
    'Sprites can reach up to 60 miles above the top of a storm cloud. They are faint, so they can only be seen at night.',
    'Blue jets shoot up from the tops of storms in narrow cones that fan out, and fade away 25 to 35 miles up.',
    'Blue jets last a fraction of a second. Gigantic jets go even higher, up to the ionosphere.',
    'Elves are disks of glowing light that spread out very fast, up to 300 miles across, and last less than a thousandth of a second.',
    'Elves were discovered in 1992 by a low-light video camera on the Space Shuttle.',
    'Pilots saw lightning above storms for years before scientists recorded sprites, jets and elves with sensitive video cameras.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#1a1a30', PAPER = '#f6f4ea', NIGHT = '#141a38', DUSK = '#2a2a58', CLOUD = '#4a4a6a', BOLT = '#fff6c0';
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function sky(c, x, y, w, h) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, '#0a0e24'); g.addColorStop(1, DUSK);
    c.fillStyle = g; c.fillRect(x, y, w, h);
    c.fillStyle = 'rgba(255,255,255,0.7)';
    for (var i = 0; i < 14; i++) circ(c, x + rnd(i, x) * w, y + rnd(i, y) * h * 0.6, 0.9);
  }
  /* a thundercloud: a row of puffs with a flat base */
  function cloud(c, x, y, w, s, col) {
    c.fillStyle = col || CLOUD;
    for (var i = 0; i < 6; i++) { var px = x - w / 2 + (i + 0.5) * w / 6; circ(c, px, y - (i % 2 ? 6 : 12) * s, (14 + (i % 3) * 3) * s); }
    c.fillRect(x - w / 2, y - 8 * s, w, 12 * s);
  }
  /* a zigzag bolt from (x, y0) down to y1 */
  function bolt(c, x, y0, y1, seed, wdt, col) {
    nib(c, col || BOLT, wdt || 3);
    c.beginPath(); c.moveTo(x, y0);
    var n = 7, px = x;
    for (var i = 1; i <= n; i++) { px = x + (rnd(i, seed) - 0.5) * 22 * (i < n ? 1 : 0.3); c.lineTo(px, y0 + (y1 - y0) * i / n); }
    c.stroke();
  }
  /* a sprite: a red jellyfish with trailing tendrils */
  function sprite(c, x, y, s, a) {
    c.save(); c.globalAlpha *= (a == null ? 1 : a);
    c.fillStyle = '#ff4a5a'; c.beginPath(); c.ellipse(x, y, 12 * s, 7 * s, 0, Math.PI, TAU); c.fill();
    nib(c, '#ff4a5a', 2 * s);
    for (var i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(x + i * 4.5 * s, y); c.quadraticCurveTo(x + i * 6 * s, y + 14 * s, x + i * 3 * s, y + 26 * s); c.stroke(); }
    nib(c, '#ff9aa0', 1.2 * s); for (i = -2; i <= 2; i += 2) sline(c, x + i * 4 * s, y - 4 * s, x + i * 5 * s, y - 14 * s);
    c.restore();
  }
  /* a blue jet: a cone fanning out upwards from (x, y), h tall */
  function jet(c, x, y, h, a) {
    c.save(); c.globalAlpha *= (a == null ? 1 : a);
    var g = c.createLinearGradient(0, y, 0, y - h);
    g.addColorStop(0, 'rgba(120,180,255,0.95)'); g.addColorStop(1, 'rgba(80,120,255,0)');
    c.fillStyle = g; poly(c, [x - 3, y, x + 3, y, x + h * 0.28, y - h, x - h * 0.28, y - h]);
    c.restore();
  }
  /* an elf: a flat glowing disk seen at an angle, r its size */
  function elf(c, x, y, r, a) {
    c.save(); c.globalAlpha *= (a == null ? 1 : a);
    var g = c.createRadialGradient(x, y, r * 0.2, x, y, r);
    g.addColorStop(0, 'rgba(255,120,90,0.15)'); g.addColorStop(0.75, 'rgba(255,110,80,0.75)'); g.addColorStop(1, 'rgba(255,110,80,0)');
    c.fillStyle = g; c.beginPath(); c.ellipse(x, y, r, r * 0.22, 0, 0, TAU); c.fill();
    c.restore();
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    sky(c, 18, 54, 184, 248);
    var i;
    if (id === 'steps') {
      cloud(c, 110, 110, 180, 1.1);
      c.fillStyle = '#2a3a2a'; c.fillRect(18, 270, 184, 32);
      /* the leader's steps, faint and branching */
      nib(c, 'rgba(200,210,255,0.55)', 2); c.setLineDash([3, 3]);
      c.beginPath(); c.moveTo(110, 120); c.lineTo(96, 150); c.lineTo(114, 176); c.lineTo(100, 206); c.lineTo(118, 236); c.stroke();
      c.beginPath(); c.moveTo(114, 176); c.lineTo(138, 196); c.moveTo(100, 206); c.lineTo(78, 222); c.stroke(); c.setLineDash([]);
      c.fillStyle = '#ffffff'; [[96, 150], [114, 176], [100, 206], [118, 236]].forEach(function (p) { circ(c, p[0], p[1], 2.5); });
      tag(c, 'about 50 yards a step', 110, 288);
    } else if (id === 'stroke') {
      cloud(c, 110, 110, 180, 1.1);
      c.fillStyle = '#2a3a2a'; c.fillRect(18, 262, 184, 40);
      c.fillStyle = 'rgba(255,246,192,0.25)'; c.fillRect(18, 54, 184, 248);
      bolt(c, 110, 120, 262, 5, 6, '#fffbe0'); bolt(c, 110, 120, 262, 5, 2.5, '#ffffff');
      nib(c, GOLD, 3); c.beginPath(); c.moveTo(150, 240); c.lineTo(150, 150); c.stroke(); poly(c, [150, 140, 143, 154, 157, 154]);
      c.fillStyle = GOLD; poly(c, [150, 140, 143, 154, 157, 154]);
      tag(c, 'back up', 160, 210);
    } else if (id === 'flicker') {
      cloud(c, 110, 110, 180, 1.1);
      c.fillStyle = '#2a3a2a'; c.fillRect(18, 262, 184, 40);
      for (i = 0; i < 4; i++) { c.globalAlpha = 0.25 + i * 0.25; bolt(c, 70 + i * 26, 120, 262, 9, 3); }
      c.globalAlpha = 1;
      tag(c, 'flash, flash, flash', 110, 288);
    } else if (id === 'jelly') {
      cloud(c, 110, 260, 190, 1.2);
      sprite(c, 70, 120, 1.4); sprite(c, 120, 100, 1.8); sprite(c, 162, 130, 1.2);
      tag(c, 'high above', 110, 220);
    } else if (id === 'sixty') {
      cloud(c, 110, 270, 190, 1.0);
      sprite(c, 110, 110, 1.6);
      nib(c, '#ffffff', 1.5); sline(c, 180, 250, 180, 96); sline(c, 174, 250, 186, 250); sline(c, 174, 96, 186, 96);
      tag(c, '60 miles', 150, 180);
    } else if (id === 'night') {
      cloud(c, 110, 270, 190, 1.0);
      sprite(c, 96, 140, 1.3, 0.55); sprite(c, 132, 126, 1.0, 0.45);
      c.fillStyle = '#f4f0d0'; circ(c, 170, 84, 14); c.fillStyle = '#0a0e24'; circ(c, 176, 80, 12);
      tag(c, 'faint', 110, 210);
    } else if (id === 'cones') {
      cloud(c, 110, 270, 190, 1.2);
      jet(c, 96, 238, 160); jet(c, 136, 240, 130, 0.8);
      tag(c, 'up and out', 110, 88);
    } else if (id === 'pilots') {
      cloud(c, 110, 270, 190, 1.1);
      jet(c, 110, 240, 150);
      /* a little plane, its windows lit */
      c.fillStyle = '#d8dce4'; c.beginPath(); c.ellipse(52, 120, 26, 5, 0, 0, TAU); c.fill();
      poly(c, [44, 120, 60, 120, 48, 136]); poly(c, [32, 118, 38, 118, 30, 108]);
      c.fillStyle = '#ffd84a'; for (i = 0; i < 5; i++) circ(c, 46 + i * 5, 119, 1.2);
      tag(c, 'a pilot’s view', 140, 88);
    } else if (id === 'fades') {
      cloud(c, 110, 270, 190, 1.1);
      jet(c, 110, 240, 170);
      nib(c, '#ffffff', 1.5); sline(c, 176, 240, 176, 72); sline(c, 170, 72, 182, 72);
      tag(c, '25 to 35 miles', 110, 70 + 24);
    } else if (id === 'disk') {
      cloud(c, 110, 274, 190, 1.0);
      elf(c, 110, 130, 80); elf(c, 110, 130, 50, 0.6);
      tag(c, 'spreading', 110, 200);
    } else if (id === 'wide') {
      cloud(c, 60, 274, 90, 0.8); cloud(c, 160, 280, 80, 0.7);
      elf(c, 110, 120, 96);
      nib(c, '#ffffff', 1.5); sline(c, 22, 150, 198, 150); sline(c, 22, 144, 22, 156); sline(c, 198, 144, 198, 156);
      tag(c, '300 miles', 110, 178);
    } else if (id === 'shuttle') {
      /* the Earth's edge from space, a storm far below and the glow */
      c.fillStyle = '#0a0a18'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#2a4a8a'; c.beginPath(); c.arc(110, 520, 330, 0, TAU); c.fill();
      c.fillStyle = 'rgba(120,180,255,0.4)'; c.beginPath(); c.arc(110, 520, 336, Math.PI * 1.1, Math.PI * 1.9); c.lineTo(110, 520); c.fill();
      c.fillStyle = 'rgba(220,220,240,0.6)'; c.beginPath(); c.ellipse(110, 214, 30, 8, 0, 0, TAU); c.fill();
      elf(c, 110, 200, 54);
      /* the shuttle, nose up, and its camera */
      c.fillStyle = '#f0f0f0'; poly(c, [150, 80, 158, 96, 158, 126, 142, 126, 142, 96]);
      c.fillStyle = '#3a3a3a'; poly(c, [142, 126, 134, 132, 142, 116]); poly(c, [158, 126, 166, 132, 158, 116]);
      c.fillStyle = '#ffd84a'; circ(c, 150, 128, 2.5);
      tag(c, '1992', 70, 90);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1a1a30';
  var IX = { gnd: 238, spr: 284, jet: 330, elf: 376 }, IY = 86;
  var WX = { gnd: 222, spr: 310, jet: 222, elf: 310 }, WY = { gnd: 140, spr: 140, jet: 206, elf: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    sky(c, x, y, WW, WH);
    var f = lit ? t : 0.7;
    var ph = (f * 0.6) % 1, on = !lit || ph < 0.75, a = lit ? (ph < 0.75 ? 1 - ph / 0.75 * 0.5 : 0) : 1;
    if (k === 'gnd') {
      cloud(c, x + WW / 2, y + 16, WW + 10, 0.45);
      c.fillStyle = '#2a3a2a'; c.fillRect(x, y + 54, WW, 8);
      if (on) { c.globalAlpha = a; bolt(c, x + WW / 2, y + 18, y + 54, 3, 2); c.globalAlpha = 1; }
    } else {
      cloud(c, x + WW / 2, y + 58, WW + 10, 0.45);
      c.globalAlpha = a;
      if (on) {
        if (k === 'spr') sprite(c, x + WW / 2, y + 16, 0.8);
        else if (k === 'jet') jet(c, x + WW / 2, y + 46, 44);
        else elf(c, x + WW / 2, y + 16, 20 + (lit ? ph * 40 : 18));
      }
      c.globalAlpha = 1;
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-lightning', BG, 0.6, function (e2) {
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
  var SAY = { gnd: 'down, then back up', spr: 'red, high above', jet: 'a cone going up', elf: 'a disk spreading out' };

  /* the key at the side: a little sign of each */
  function sign(c, k, x, y) {
    c.fillStyle = NIGHT; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'gnd') { cloud(c, x, y - 6, 30, 0.3); bolt(c, x, y - 4, y + 14, 2, 1.8); }
    else { cloud(c, x, y + 12, 30, 0.3);
      if (k === 'spr') sprite(c, x, y - 6, 0.6);
      else if (k === 'jet') jet(c, x, y + 8, 22);
      else elf(c, x, y - 3, 13); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which flash is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Lightning = GG.dr.kit('lightning', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'lightning', pre: 'vz', per: PER_DAY, order: order, qs: QS, facts: GG.LIGHTNING_FACTS, next: 'nextCard',
    intro: 'Here are four kinds of lightning flash, two of them far above the clouds.',
    q: 'Which flash is it?',
    run: 'Off to find out\u2026', more: 'And a question about lightning:',
    at: 'the lightning board'
  });
  GG.tableBase(SET, { label: ['FLASH', 'lightning board'], prompt: ['Tap to look at four kinds of lightning', 'Tap to look at today\u2019s lightning cards'], spot: [268, -1180, 300, 14, true, 2], key: 'lightning', pre: 'vz', hint: 'Near here there is a lightning board. Is each card about a ground strike, a sprite, a blue jet or an elf?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a cloud and a bolt on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = NIGHT; c.fillRect(-18, -46, 36, 30);
      cloud(c, 0, -38, 30, 0.3); bolt(c, 0, -36, -18, 4, 1.8);
    }], draw: ['vz-stage', GG.dr.scene(SET, 'screen-lightning', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
