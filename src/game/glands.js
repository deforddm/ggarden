/* Guin's Garden - v1.336: Pituitary, thyroid, adrenal or pineal?

   A glands board: on the left of the card, a picture about one of four
   glands that make hormones, the body's chemical messengers, like a gland
   the size of a pea under the brain, a butterfly-shaped one in the neck,
   two that sit on top of the kidneys, or one deep in the brain that works
   in the dark; on the right, four windows, one for each, where the card's
   one lights up in gold (the gland glows and its messengers flow out).
   Each day three cards come up, one at a time, out of twelve, and she says
   which gland it is. The garden has boards for the organs, the brain, the
   blood and the skin, but none for the glands that make hormones. Every
   fact was checked (December 2026), on the Society for Endocrinology's
   site for everyone, You and Your Hormones:
   - "Pituitary gland": a small pea-sized gland at the base of the skull,
     below the brain, in a bony hollow called the sella turcica (Turkish
     saddle); called the master gland because it controls many other
     hormone-making glands; its front part makes growth hormone, among
     others; its hormones travel in the blood to send messages.
   - "Thyroid gland": at the front of the neck just below the Adam's apple;
     butterfly-shaped, with two lobes either side of the windpipe; its
     hormones regulate the body's metabolic rate, growth and development.
   - "Adrenal glands": two, one on top of each kidney; an outer part, the
     adrenal cortex, and an inner part, the adrenal medulla; the inner part
     makes adrenaline, for the fight or flight response.
   - "Pineal gland": deep in the brain; its major hormone is melatonin,
     secreted more when it is dark; melatonin regulates the body's daily
     (circadian) clock; it sits where the two halves of the brain join, in
     the middle of the brain; melatonin is secreted more when it is dark,
     which explains its role in sleep.
   Nothing about illness. Sparkles: 1 for each day's three, 1 more when all
   three were right, and 1 for each of eight questions answered (one a day,
   after the three). Saved: Save.data.glands = { days, right (days with all
   three right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(42,30,42,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7935;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'pit', name: 'Pituitary', short: 'Pituitary', secret: 'Controls other glands' },
    { id: 'thy', name: 'Thyroid', short: 'Thyroid', secret: 'Butterfly-shaped' },
    { id: 'adr', name: 'Adrenal', short: 'Adrenal', secret: 'On top of the kidneys' },
    { id: 'pin', name: 'Pineal', short: 'Pineal', secret: 'Makes melatonin' }
  ];
  var CARDS = [
    { id: 'pea', k: 'pit', name: 'About a pea', ask: 'A gland about the size of a pea, just under the brain.',
      says: 'Pituitary! It is small, but it does a great deal.' },
    { id: 'master', k: 'pit', name: 'In charge of others', ask: 'It controls many of the other glands that make hormones.',
      says: 'Pituitary! It is called the master gland.' },
    { id: 'saddle', k: 'pit', name: 'A Turkish saddle', ask: 'It sits in a bony hollow at the base of the skull, called the Turkish saddle.',
      says: 'Pituitary! In Latin the hollow is called the sella turcica.' },
    { id: 'wings', k: 'thy', name: 'A neck butterfly', ask: 'A gland shaped like a butterfly, at the front of the neck.',
      says: 'Thyroid! Its two halves are like a butterfly\u2019s wings.' },
    { id: 'windpipe', k: 'thy', name: 'Beside the windpipe', ask: 'Its two lobes lie on either side of the windpipe, just below the Adam\u2019s apple.',
      says: 'Thyroid! It sits at the front of the neck.' },
    { id: 'energy', k: 'thy', name: 'Using energy', ask: 'Its hormones control how quickly the body uses energy.',
      says: 'Thyroid! Its hormones help the body grow and develop too.' },
    { id: 'kidney', k: 'adr', name: 'On each kidney', ask: 'Two small glands, one sitting on top of each kidney.',
      says: 'Adrenal! There is one for each kidney.' },
    { id: 'fight', k: 'adr', name: 'Fight or flight', ask: 'They make adrenaline, which gets the body ready for fight or flight.',
      says: 'Adrenal! Adrenaline comes from their inner part.' },
    { id: 'parts', k: 'adr', name: 'Outside and inside', ask: 'Each has an outer part called the cortex and an inner part called the medulla.',
      says: 'Adrenal! The two parts make different hormones.' },
    { id: 'deep', k: 'pin', name: 'Deep in the brain', ask: 'A gland deep in the middle of the brain, where its two halves join.',
      says: 'Pineal! It is tucked away deep inside the brain.' },
    { id: 'dark', k: 'pin', name: 'Made in the dark', ask: 'It makes more of its hormone, melatonin, when it is dark.',
      says: 'Pineal! Melatonin has a part to play in sleep.' },
    { id: 'clock', k: 'pin', name: 'The body clock', ask: 'Its hormone helps keep the body\u2019s daily clock in time with day and night.',
      says: 'Pineal! Its hormone is called melatonin.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'master', q: 'Which gland is called the master gland?',
      opts: ['The pituitary', 'The thyroid', 'The pineal'], right: 0,
      why: 'The pituitary controls many of the other glands that make hormones.' },
    { id: 'size', q: 'About how big is the pituitary gland?',
      opts: ['About the size of a pea', 'About the size of a football', 'About the size of a hand'], right: 0,
      why: 'It is about the size of a pea, just under the brain.' },
    { id: 'shape', q: 'What shape is the thyroid gland?',
      opts: ['A butterfly', 'A star', 'A long snake'], right: 0,
      why: 'It is butterfly-shaped, with two lobes either side of the windpipe.' },
    { id: 'where', q: 'Where is the thyroid gland?',
      opts: ['At the front of the neck', 'In the foot', 'Behind the knee'], right: 0,
      why: 'It is at the front of the neck, just below the Adam\u2019s apple.' },
    { id: 'adrenal', q: 'Where are the adrenal glands?',
      opts: ['On top of the kidneys', 'In the fingers', 'Inside the ears'], right: 0,
      why: 'There are two, one on top of each kidney.' },
    { id: 'ready', q: 'What does adrenaline get the body ready for?',
      opts: ['Fight or flight', 'A long sleep', 'Growing tall'], right: 0,
      why: 'Adrenaline gets the body ready for fight or flight.' },
    { id: 'hormone', q: 'Which hormone does the pineal gland make?',
      opts: ['Melatonin', 'Adrenaline', 'Growth hormone'], right: 0,
      why: 'The pineal gland\u2019s main hormone is melatonin.' },
    { id: 'when', q: 'When does the pineal gland make the most melatonin?',
      opts: ['When it is dark', 'At noon', 'In bright sunshine'], right: 0,
      why: 'It makes more melatonin when it is dark.' }
  ];
  GG.GLANDS_FACTS = [
    'Hormones are chemical messengers. Glands make them, and the blood carries them round the body.',
    'The pituitary gland is about the size of a pea. It sits in a bony hollow under the brain called the Turkish saddle.',
    'The pituitary is called the master gland, because it controls many other glands that make hormones.',
    'The front part of the pituitary makes growth hormone, which helps the body grow.',
    'The thyroid gland is butterfly-shaped. It sits at the front of the neck, just below the Adam\u2019s apple.',
    'The thyroid\u2019s two lobes lie on either side of the windpipe.',
    'Thyroid hormones control how quickly the body uses energy, and help it grow and develop.',
    'There are two adrenal glands, one on top of each kidney.',
    'Each adrenal gland has an outer part, the cortex, and an inner part, the medulla.',
    'The adrenal glands make adrenaline, which gets the body ready for fight or flight.',
    'The pineal gland is deep in the middle of the brain, where its two halves join.',
    'Melatonin is made more when it is dark, which is why it has a part to play in sleep.',
    'The pineal gland makes a hormone called melatonin, and it makes more when it is dark.',
    'Melatonin helps keep the body\u2019s daily clock in time with day and night.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', SKIN = '#f0c8a8', SKIN2 = '#d8a888', BRAIN = '#f4a8b8', BRAIN2 = '#e08aa0', GLAND = '#a050c8', GLAND2 = '#c890e8', KIDNEY = '#c86a5a', INK = '#2a1e2a', PALE = '#f6eef4', NIGHT = '#1e2a4a';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  /* a head seen from the side, facing right, with the brain inside; s its size */
  function head(c, x, y, s) {
    c.fillStyle = SKIN; c.beginPath(); c.ellipse(x, y, 44 * s, 50 * s, 0, 0, TAU); c.fill();
    c.fillRect(x - 18 * s, y + 30 * s, 34 * s, 40 * s);
    poly(c, [x + 40 * s, y - 4 * s, x + 54 * s, y + 14 * s, x + 40 * s, y + 18 * s]);
    c.fillStyle = BRAIN; c.beginPath(); c.ellipse(x - 2 * s, y - 12 * s, 34 * s, 26 * s, 0, 0, TAU); c.fill();
    /* folds on the brain, and an eye on the face */
    nib(c, BRAIN2, 2 * s);
    for (var i = 0; i < 3; i++) {
      c.beginPath(); c.moveTo(x - 26 * s + i * 18 * s, y - 24 * s);
      c.bezierCurveTo(x - 18 * s + i * 18 * s, y - 30 * s, x - 22 * s + i * 18 * s, y - 14 * s, x - 14 * s + i * 18 * s, y - 18 * s); c.stroke();
      c.beginPath(); c.moveTo(x - 20 * s + i * 16 * s, y - 6 * s);
      c.bezierCurveTo(x - 14 * s + i * 16 * s, y - 12 * s, x - 16 * s + i * 16 * s, y, x - 8 * s + i * 16 * s, y - 4 * s); c.stroke();
    }
    c.fillStyle = INK; circ(c, x + 32 * s, y + 4 * s, 2.6 * s);
  }
  function butterfly(c, x, y, s, col) {
    c.fillStyle = col || GLAND;
    c.beginPath(); c.ellipse(x - 11 * s, y - 2 * s, 11 * s, 14 * s, -0.35, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(x + 11 * s, y - 2 * s, 11 * s, 14 * s, 0.35, 0, TAU); c.fill();
    c.fillRect(x - 5 * s, y + 4 * s, 10 * s, 6 * s);
  }
  /* a kidney with its little gland cap on top */
  function kidney(c, x, y, s, flip, cap) {
    c.save(); c.translate(x, y); if (flip) c.scale(-1, 1);
    /* a bean shape, its dip facing in */
    c.fillStyle = KIDNEY; c.beginPath(); c.moveTo(2 * s, -24 * s);
    c.bezierCurveTo(-20 * s, -26 * s, -20 * s, 26 * s, 2 * s, 24 * s);
    c.bezierCurveTo(12 * s, 22 * s, 15 * s, 9 * s, 8 * s, 5 * s);
    c.quadraticCurveTo(4 * s, 0, 8 * s, -5 * s);
    c.bezierCurveTo(15 * s, -9 * s, 12 * s, -22 * s, 2 * s, -24 * s); c.closePath(); c.fill();
    c.fillStyle = '#a84a3a'; c.beginPath(); c.ellipse(4 * s, 0, 3 * s, 6 * s, 0, 0, TAU); c.fill();
    c.fillStyle = cap || GLAND; poly(c, [-11 * s, -19 * s, -3 * s, -35 * s, 11 * s, -21 * s, 2 * s, -24 * s]);
    c.restore();
  }
  function moon(c, x, y, r, bg) { c.fillStyle = '#f6f0c8'; circ(c, x, y, r); c.fillStyle = bg; circ(c, x + r * 0.45, y - r * 0.25, r * 0.85); }
  function stars(c, x0, y0, w, h, n) { c.fillStyle = '#ffffff'; for (var i = 0; i < n; i++) { var v = Math.sin(i * 12.9898) * 43758.5453, u = Math.sin(i * 78.233) * 12345.678; circ(c, x0 + (v - Math.floor(v)) * w, y0 + (u - Math.floor(u)) * h, 1.3); } }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { pea: PALE, master: PALE, saddle: PALE, wings: PALE, windpipe: PALE, energy: PALE, kidney: PALE, fight: '#fde8d8', parts: PALE, deep: PALE, dark: NIGHT, clock: '#dce8f6' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'pea') {
      head(c, 100, 170, 1.4);
      c.fillStyle = GLAND; circ(c, 104, 190, 6);
      /* a pea pod for size */
      c.fillStyle = '#6ab04a'; c.beginPath(); c.ellipse(150, 266, 40, 12, -0.2, 0, TAU); c.fill();
      c.fillStyle = '#9ad86a'; for (i = 0; i < 4; i++) circ(c, 124 + i * 17, 270 - i * 3.4, 6);
      nib(c, GLAND, 2); c.setLineDash([4, 4]); sline(c, 108, 194, 124, 262); c.setLineDash([]);
    } else if (id === 'master') {
      c.fillStyle = GLAND; circ(c, 110, 170, 16);
      var spots = [[50, 96], [170, 96], [46, 250], [174, 250]];
      nib(c, '#c890e8', 3);
      spots.forEach(function (p) { sline(c, 110, 170, p[0], p[1]); });
      spots.forEach(function (p, j) { c.fillStyle = ['#e0a040', '#5a9ad8', '#d86a6a', '#6ab06a'][j]; circ(c, p[0], p[1], 12); });
      c.fillStyle = GOLD; for (i = 0; i < 4; i++) { var a = spots[i]; circ(c, 110 + (a[0] - 110) * 0.55, 170 + (a[1] - 170) * 0.55, 4); }
      tag(c, 'in charge', 110, 286);
    } else if (id === 'saddle') {
      /* a saddle-shaped dip in the bone, the little gland sitting in it */
      c.fillStyle = '#e8dcc8'; poly(c, [18, 220, 70, 220, 82, 196, 92, 226, 128, 226, 138, 196, 150, 220, 202, 220, 202, 302, 18, 302]);
      c.fillStyle = BRAIN; c.beginPath(); c.ellipse(110, 120, 90, 50, 0, 0, TAU); c.fill();
      nib(c, BRAIN2, 1.6); c.beginPath(); c.moveTo(110, 168); c.lineTo(110, 202); c.stroke();
      c.fillStyle = GLAND; circ(c, 110, 210, 13);
      tag(c, 'Turkish saddle', 110, 270);
    } else if (id === 'wings') {
      /* the neck from the front, and the gland on it */
      c.fillStyle = SKIN; c.fillRect(70, 54, 80, 248); c.fillStyle = SKIN2; c.fillRect(70, 54, 8, 248); c.fillRect(142, 54, 8, 248);
      butterfly(c, 110, 200, 1.8);
      c.fillStyle = '#ffffff'; c.globalAlpha = 0.5; c.beginPath(); c.ellipse(90, 190, 6, 10, -0.35, 0, TAU); c.fill(); c.globalAlpha = 1;
    } else if (id === 'windpipe') {
      c.fillStyle = SKIN; c.fillRect(60, 54, 100, 248);
      /* the windpipe and its rings */
      c.fillStyle = '#f0e0d8'; c.fillRect(98, 54, 24, 248);
      nib(c, '#c8a898', 2); for (y = 64; y < 300; y += 12) sline(c, 98, y, 122, y);
      c.fillStyle = '#e0b8a0'; ell(c, 110, 110, 18, 12);
      butterfly(c, 110, 190, 1.6);
      tag(c, 'windpipe', 110, 270);
    } else if (id === 'energy') {
      butterfly(c, 60, 120, 1.4);
      /* a dial, turned up */
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(130, 230, 54, Math.PI, TAU); c.closePath(); c.fill();
      nib(c, '#3a3040', 2); c.beginPath(); c.arc(130, 230, 54, Math.PI, TAU); c.stroke();
      for (i = 0; i <= 6; i++) { var b = Math.PI + i * Math.PI / 6; sline(c, 130 + Math.cos(b) * 46, 230 + Math.sin(b) * 46, 130 + Math.cos(b) * 54, 230 + Math.sin(b) * 54); }
      nib(c, '#e0403a', 4); sline(c, 130, 230, 130 + Math.cos(-0.7) * 42, 230 + Math.sin(-0.7) * 42);
      c.fillStyle = '#3a3040'; circ(c, 130, 230, 5);
      tag(c, 'energy', 130, 270);
    } else if (id === 'kidney') {
      kidney(c, 74, 200, 2, false); kidney(c, 146, 200, 2, true);
      tag(c, 'two of them', 110, 286);
    } else if (id === 'fight') {
      /* a heart beating fast */
      c.fillStyle = '#e04a5a'; c.beginPath(); c.moveTo(110, 230); c.bezierCurveTo(40, 180, 70, 110, 110, 150); c.bezierCurveTo(150, 110, 180, 180, 110, 230); c.fill();
      nib(c, '#e04a5a', 3); for (i = 0; i < 3; i++) { c.beginPath(); c.arc(110, 172, 74 + i * 12, -0.6, 0.6); c.stroke(); c.beginPath(); c.arc(110, 172, 74 + i * 12, Math.PI - 0.6, Math.PI + 0.6); c.stroke(); }
      kidney(c, 110, 280, 0.9, false, GOLD);
      tag(c, 'ready to go', 110, 86);
    } else if (id === 'parts') {
      /* cut open: the outer part round the inner part */
      c.fillStyle = '#e8c070'; c.beginPath(); c.ellipse(110, 180, 74, 56, 0, 0, TAU); c.fill();
      c.fillStyle = '#a85a40'; c.beginPath(); c.ellipse(110, 182, 40, 26, 0, 0, TAU); c.fill();
      tag(c, 'cortex', 110, 140); tag(c, 'medulla', 110, 182);
      kidney(c, 110, 290, 0.8, false);
    } else if (id === 'deep') {
      head(c, 100, 170, 1.5);
      c.fillStyle = GLAND; circ(c, 98, 150, 6);
      nib(c, GOLD, 2); c.beginPath(); c.arc(98, 150, 12, 0, TAU); c.stroke();
      tag(c, 'the middle', 110, 286);
    } else if (id === 'dark') {
      stars(c, 18, 60, 184, 130, 26);
      moon(c, 160, 100, 18, NIGHT);
      /* a window, a bed and a pillow, the room dark */
      c.fillStyle = '#2a3a60'; c.fillRect(30, 220, 160, 50);
      c.fillStyle = '#e8e0f0'; c.fillRect(40, 208, 50, 18);
      c.fillStyle = SKIN; circ(c, 64, 206, 12);
      nib(c, INK, 2); c.beginPath(); c.arc(68, 204, 4, 0.2, Math.PI - 0.2); c.stroke();
      c.fillStyle = '#8a70c0'; c.fillRect(74, 210, 112, 26);
      c.fillStyle = '#16203a'; c.fillRect(32, 268, 8, 14); c.fillRect(180, 268, 8, 14);
      tag(c, 'night time', 110, 286);
    } else if (id === 'clock') {
      /* a clock face, half day and half night */
      c.fillStyle = '#ffe8a0'; c.beginPath(); c.arc(110, 176, 70, Math.PI / 2, Math.PI * 1.5, true); c.fill();
      c.fillStyle = NIGHT; c.beginPath(); c.arc(110, 176, 70, Math.PI / 2, Math.PI * 1.5); c.fill();
      c.fillStyle = '#ffc82a'; circ(c, 140, 160, 12);
      moon(c, 80, 156, 11, NIGHT); stars(c, 56, 180, 40, 40, 5);
      nib(c, '#3a3040', 3); c.beginPath(); c.arc(110, 176, 70, 0, TAU); c.stroke();
      nib(c, '#3a3040', 4); sline(c, 110, 176, 110, 126); sline(c, 110, 176, 140, 196);
      tag(c, 'day and night', 110, 280);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2a1e2a';
  var IX = { pit: 238, thy: 284, adr: 330, pin: 376 }, IY = 86;
  var WX = { pit: 222, thy: 310, adr: 222, pin: 310 }, WY = { pit: 140, thy: 140, adr: 206, pin: 206 }, WW = 84, WH = 62;
  function flow(c, x, y, t, n) { c.fillStyle = GOLD; for (var i = 0; i < n; i++) { var u = (t * 0.6 + i / n) % 1; circ(c, x + Math.cos(i * 2.4) * u * 30, y + Math.sin(i * 2.4) * u * 22, 2.2 * (1 - u) + 0.6); } }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? t : 0, glow = lit ? 0.5 + 0.5 * Math.sin(f * 4) : 0;
    if (k === 'pit') {
      c.fillStyle = PALE; c.fillRect(x, y, WW, WH);
      head(c, x + 40, y + 34, 0.5);
      c.fillStyle = lit ? GOLD : GLAND; circ(c, x + 41, y + 42, 3 + glow);
      if (lit) flow(c, x + 41, y + 42, f, 6);
    } else if (k === 'thy') {
      c.fillStyle = PALE; c.fillRect(x, y, WW, WH);
      c.fillStyle = SKIN; c.fillRect(x + 24, y, 36, WH);
      butterfly(c, x + 42, y + 34, 0.8, lit ? (glow > 0.5 ? GOLD : GLAND) : GLAND);
      if (lit) flow(c, x + 42, y + 34, f, 6);
    } else if (k === 'adr') {
      c.fillStyle = PALE; c.fillRect(x, y, WW, WH);
      kidney(c, x + 28, y + 38, 0.8, false, lit && glow > 0.5 ? GOLD : GLAND); kidney(c, x + 56, y + 38, 0.8, true, lit && glow > 0.5 ? GOLD : GLAND);
      if (lit) { flow(c, x + 28, y + 14, f, 4); flow(c, x + 56, y + 14, f + 0.5, 4); }
    } else {
      c.fillStyle = NIGHT; c.fillRect(x, y, WW, WH);
      stars(c, x, y, WW, 20, 6);
      moon(c, x + 70, y + 12, 7, NIGHT);
      head(c, x + 36, y + 36, 0.46);
      c.fillStyle = lit ? GOLD : GLAND; circ(c, x + 35, y + 30, 2.6 + glow);
      if (lit) flow(c, x + 35, y + 30, f, 6);
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-glands', BG, 0.6, function (e2) {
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
    c.fillStyle = '#f6eef4'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { pit: 'a pea under the brain', thy: 'a butterfly in the neck', adr: 'caps on the kidneys', pin: 'busy in the dark' };

  /* the key at the side: a little sign of each */
  function sign(c, k, x, y) {
    c.fillStyle = k === 'pin' ? NIGHT : PALE; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'pit') { c.fillStyle = BRAIN; c.beginPath(); c.ellipse(x, y - 3, 11, 7, 0, 0, TAU); c.fill(); c.fillStyle = GLAND; circ(c, x + 1, y + 6, 3.4); }
    else if (k === 'thy') butterfly(c, x, y + 1, 0.55);
    else if (k === 'adr') kidney(c, x, y + 4, 0.38, false);
    else { moon(c, x - 4, y - 4, 6, NIGHT); c.fillStyle = GLAND; circ(c, x + 5, y + 5, 3.4); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which gland?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Glands = GG.dr.kit('glands', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'glands', pre: 'xv', per: PER_DAY, order: order, qs: QS, facts: GG.GLANDS_FACTS, next: 'nextCard',
    intro: 'Here are four glands. Each makes hormones, the chemical messengers your blood carries round your body.',
    q: 'Which gland is it?',
    run: 'Off to find out\u2026', more: 'And a question about glands:',
    at: 'the glands board'
  });
  GG.tableBase(SET, { label: ['GLANDS', 'glands board'], prompt: ['Tap to look at four glands', 'Tap to look at today\u2019s gland cards'], spot: [263, 300, -1180, 14, true, 2], key: 'glands', pre: 'xv', hint: 'Near here there is a glands board. Is each card about the pituitary, the thyroid, the adrenal glands or the pineal gland?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a butterfly-shaped gland on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = PALE; c.fillRect(-18, -46, 36, 30);
      butterfly(c, 0, -30, 0.55);
    }], draw: ['xv-stage', GG.dr.scene(SET, 'screen-glands', BG, '#f6eef4', '#faf6f8', '#f6eef4', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
