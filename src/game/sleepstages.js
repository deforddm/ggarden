/* Guin's Garden - v1.345: Stage 1, stage 2, deep sleep or REM?

   A sleep stages board: on the left of the card, a picture about one of
   the stages a sleeper goes through each night, stage 1 (the changeover
   from awake to asleep), stage 2 (light sleep, the body cooler and the
   eyes still), deep sleep (stage 3, the sleep that leaves you refreshed)
   or REM sleep (the eyes darting behind closed lids, and most dreams); on
   the right, four windows, one for each, a little sleeper in bed, where
   the card's one lights up in gold and comes to life. Each day three
   cards come up, one at a time, out of twelve, and she says which stage
   it is. The body boards have the brain, the glands and reflexes, and the
   garden lets her sleep in her own bed, but nothing says what happens in
   sleep. Checked (December 2026):
   - National Institute of Neurological Disorders and Stroke (NINDS, part
     of the US National Institutes of Health), "Brain Basics: Understanding
     Sleep": two basic types of sleep, REM and non-REM, with three stages
     of non-REM; you cycle through them several times a typical night, the
     REM periods getting longer later on. Stage 1 is the changeover from
     wakefulness to sleep, a short period of relatively light sleep;
     heartbeat, breathing and eye movements slow, muscles relax with
     occasional twitches, brain waves begin to slow; it usually lasts
     several minutes. Stage 2 is light sleep before deeper sleep;
     heartbeat and breathing slow, muscles relax even further, body
     temperature drops and eye movements stop; brain wave activity slows
     but is marked by brief bursts of electrical activity; you spend more
     of your repeated sleep cycles in stage 2 than in the other stages.
     Stage 3 is the deep sleep you need to feel refreshed in the morning,
     in longer periods during the first half of the night; heartbeat and
     breathing slow to their lowest levels during sleep; it may be
     difficult to awaken you; brain waves become even slower. REM sleep
     first occurs about 90 minutes after falling asleep; the eyes move
     rapidly from side to side behind closed eyelids; breathing becomes
     faster and irregular; most dreaming occurs in REM sleep, though some
     in non-REM; the arm and leg muscles cannot move for a while, which
     stops you acting out your dreams. School-age children and teens need
     about 9.5 hours of sleep each night.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.sleepstages = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(26,30,58,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8205;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'st1', name: 'Stage 1', short: 'Stage 1', secret: 'Drifting off' },
    { id: 'st2', name: 'Stage 2', short: 'Stage 2', secret: 'Cooler and calmer' },
    { id: 'dep', name: 'Deep sleep', short: 'Deep', secret: 'Hard to wake' },
    { id: 'rem', name: 'REM sleep', short: 'REM', secret: 'Eyes dart about' }
  ];
  var CARDS = [
    { id: 'change', k: 'st1', name: 'From awake to asleep', ask: 'It is the changeover from being awake to being asleep.',
      says: 'Stage 1! It is a short spell of fairly light sleep.' },
    { id: 'twitch', k: 'st1', name: 'A little twitch', ask: 'Your muscles relax, with now and then a twitch.',
      says: 'Stage 1! Your heartbeat and breathing begin to slow.' },
    { id: 'minutes', k: 'st1', name: 'A few minutes', ask: 'It usually lasts only several minutes.',
      says: 'Stage 1! Your brain waves begin to slow down.' },
    { id: 'cooler', k: 'st2', name: 'Cooling down', ask: 'Your body temperature drops, and your eyes stop moving.',
      says: 'Stage 2! It is light sleep, before deeper sleep.' },
    { id: 'bursts', k: 'st2', name: 'Bursts of activity', ask: 'Your brain waves slow down, with brief bursts of electrical activity.',
      says: 'Stage 2! Your heartbeat and breathing slow down too.' },
    { id: 'most', k: 'st2', name: 'Most of the night', ask: 'Of all the stages, you spend the most time in this one.',
      says: 'Stage 2! Your muscles relax even further.' },
    { id: 'fresh', k: 'dep', name: 'Feeling refreshed', ask: 'This is the sleep you need to feel refreshed in the morning.',
      says: 'Deep sleep! It is also called stage 3.' },
    { id: 'early', k: 'dep', name: 'Early in the night', ask: 'It comes in longer spells in the first half of the night.',
      says: 'Deep sleep! Your brain waves become even slower.' },
    { id: 'lowest', k: 'dep', name: 'Slowest of all', ask: 'Your heartbeat and breathing slow to their lowest of the whole night.',
      says: 'Deep sleep! It can be hard to wake you up.' },
    { id: 'eyes', k: 'rem', name: 'Darting eyes', ask: 'Your eyes move quickly from side to side behind your closed eyelids.',
      says: 'REM sleep! REM stands for rapid eye movement.' },
    { id: 'dreams', k: 'rem', name: 'Most dreams', ask: 'Most of your dreaming happens in this kind of sleep.',
      says: 'REM sleep! Some dreams come in other stages too.' },
    { id: 'still', k: 'rem', name: 'Arms and legs still', ask: 'Your arm and leg muscles cannot move for a while, so you do not act out your dreams.',
      says: 'REM sleep! Your breathing gets faster and less even.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'cycles', q: 'How many times a night do you go through the stages of sleep?',
      opts: ['Several times', 'Only once', 'Never'], right: 0,
      why: 'You go round the stages several times in a typical night.' },
    { id: 'rem', q: 'What does REM stand for?',
      opts: ['Rapid eye movement', 'Resting every minute', 'Really early morning'], right: 0,
      why: 'REM stands for rapid eye movement, because your eyes dart about.' },
    { id: 'first', q: 'About how long after you fall asleep does REM sleep first come?',
      opts: ['About 90 minutes', 'About 5 minutes', 'About 9 hours'], right: 0,
      why: 'REM sleep first comes about 90 minutes after you fall asleep.' },
    { id: 'fresh', q: 'Which sleep do you need to feel refreshed in the morning?',
      opts: ['Deep sleep', 'Stage 1', 'Daydreaming'], right: 0,
      why: 'Deep sleep, or stage 3, is the sleep you need to feel refreshed.' },
    { id: 'dreams', q: 'In which kind of sleep do most dreams happen?',
      opts: ['REM sleep', 'Stage 1 sleep', 'Stage 2 sleep'], right: 0,
      why: 'Most dreaming happens in REM sleep, though some comes in the other stages.' },
    { id: 'still', q: 'Why do your arms and legs stay still in REM sleep?',
      opts: ['So you do not act out your dreams', 'Because the bed is too small', 'Because they are cold'], right: 0,
      why: 'Their muscles cannot move for a while, so you do not act out your dreams.' },
    { id: 'hours', q: 'About how much sleep do school-age children need each night?',
      opts: ['About 9.5 hours', 'Only about 4 hours', 'About 15 hours'], right: 0,
      why: 'School-age children and teens need about 9.5 hours of sleep each night.' },
    { id: 'most', q: 'In which stage do you spend the most time across the night?',
      opts: ['Stage 2', 'Stage 1', 'REM sleep'], right: 0,
      why: 'You spend more of the night in stage 2 than in any other stage.' }
  ];
  GG.SLEEPSTAGES_FACTS = [
    'There are two basic types of sleep: REM sleep and non-REM sleep. Non-REM sleep has three stages.',
    'Stage 1 is the changeover from being awake to being asleep. It usually lasts several minutes.',
    'In stage 1, your heartbeat, breathing and eye movements slow, and your muscles relax with now and then a twitch.',
    'Stage 2 is light sleep before deeper sleep. Your body temperature drops and your eyes stop moving.',
    'You spend more of the night in stage 2 than in any other stage of sleep.',
    'Stage 3 is deep sleep, which you need to feel refreshed in the morning. It comes in longer spells in the first half of the night.',
    'In deep sleep, your heartbeat and breathing slow to their lowest, and it can be hard to wake you.',
    'REM stands for rapid eye movement. In REM sleep, your eyes move quickly from side to side behind your closed eyelids.',
    'REM sleep first comes about 90 minutes after you fall asleep. Most dreaming happens in REM sleep.',
    'In REM sleep, your arm and leg muscles cannot move for a while, so you do not act out your dreams.',
    'You go round the stages of sleep several times a night, and the spells of REM sleep get longer later on.',
    'School-age children and teens need about 9.5 hours of sleep each night.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#1a1e3a', SKIN = '#f0c8a0', HAIR = '#6a4a30', COVER = '#c85a7a', WOOD = '#8a5a3a';
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  /* a bedroom at night: dark walls, a few stars in a window */
  function night(c, x, y, w, h, deep) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, deep ? '#141834' : '#2a3264'); g.addColorStop(1, deep ? '#202650' : '#3a4278');
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function moonWindow(c, x, y, w, h) {
    c.fillStyle = '#0e1430'; c.fillRect(x, y, w, h);
    c.fillStyle = '#ffffff'; for (var i = 0; i < 5; i++) circ(c, x + 6 + rnd(i, x) * (w - 12), y + 6 + rnd(i, y) * (h - 12), 1.2);
    c.fillStyle = '#f6eec0'; circ(c, x + w * 0.7, y + h * 0.35, 7); c.fillStyle = '#0e1430'; circ(c, x + w * 0.7 + 4, y + h * 0.35 - 2, 6);
    nib(c, '#c8b080', 3); c.strokeRect(x, y, w, h); sline(c, x + w / 2, y, x + w / 2, y + h);
  }
  /* a sleeper in bed, seen from the side, head on the left; (x, y) the top of the mattress under the head, s its size.
     o.eyes: 'shut' (the default), 'half' or 'open'; o.dart: a little bulge under the lid that slides side to side (-1 to 1);
     o.arms: arms lying on top of the cover; o.foot: a foot out of the end, o.lit: a gold outline */
  function sleeper(c, x, y, s, o) {
    o = o || {};
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = WOOD; c.fillRect(-56, 4, 152, 12); c.fillRect(-58, -30, 8, 52); c.fillRect(90, -10, 8, 32);
    c.fillStyle = '#e8e8f0'; c.fillRect(-50, -4, 142, 10);
    c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(-30, -8, 20, 8, 0, 0, TAU); c.fill();
    if (o.foot) { c.fillStyle = SKIN; c.beginPath(); c.ellipse(90, -8, 6, 5, 0, 0, TAU); c.fill(); }
    c.fillStyle = COVER; c.beginPath(); c.moveTo(-16, -4); c.quadraticCurveTo(-12, -24, 20, -22); c.quadraticCurveTo(60, -20, 86, -10); c.lineTo(88, -4); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(-14, -10, 100, 3);
    if (o.lit) { nib(c, GOLD, 3); c.beginPath(); c.moveTo(-16, -4); c.quadraticCurveTo(-12, -24, 20, -22); c.quadraticCurveTo(60, -20, 86, -10); c.stroke(); }
    if (o.arms) { nib(c, SKIN, 6); sline(c, -6, -22, 30, -20); sline(c, -4, -18, 32, -15); }
    /* the head on the pillow, face turned up towards us */
    c.fillStyle = HAIR; c.beginPath(); c.arc(-30, -20, 15, Math.PI * 0.75, Math.PI * 1.75); c.fill();
    c.fillStyle = SKIN; circ(c, -28, -18, 13);
    c.fillStyle = HAIR; c.beginPath(); c.arc(-30, -22, 13, Math.PI * 1.05, Math.PI * 1.7); c.lineTo(-30, -22); c.fill();
    var ex = [-33, -22], i;
    for (i = 0; i < 2; i++) {
      if (o.eyes === 'open') { c.fillStyle = '#2a2030'; circ(c, ex[i], -18, 1.8); }
      else if (o.eyes === 'half') { c.fillStyle = '#ffffff'; c.beginPath(); c.arc(ex[i], -18, 2.6, 0, Math.PI); c.fill(); c.fillStyle = '#2a2030'; circ(c, ex[i], -17, 1.3); nib(c, '#5a3a2a', 1.4); sline(c, ex[i] - 3, -18, ex[i] + 3, -18); }
      else {
        nib(c, '#5a3a2a', 1.4); c.beginPath(); c.arc(ex[i], -19, 2.8, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
        if (o.dart != null) { c.fillStyle = 'rgba(200,140,110,0.9)'; circ(c, ex[i] + o.dart * 1.6, -17.6, 1.2); }
      }
    }
    nib(c, '#b0705a', 1.2); c.beginPath(); c.arc(-27.5, -12.5, 2.4, Math.PI * 0.2, Math.PI * 0.8); c.stroke();
    c.restore();
  }
  /* letters drifting up, as people draw sleep: z, Z */
  function zees(c, x, y, n, t, big) {
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (var i = 0; i < n; i++) {
      var f = ((t || 0) * 0.35 + i / n) % 1, a = Math.sin(f * Math.PI);
      c.globalAlpha = (t == null ? 0.9 : a) * (c.globalAlpha || 1);
      c.font = '800 ' + Math.round((big ? 17 : 15) + i * 3) + 'px Nunito, sans-serif'; c.fillStyle = '#e8ecff';
      c.fillText(big ? 'Z' : 'z', x + i * 10, y - i * 12 - (t == null ? 0 : f * 6));
      c.globalAlpha = 1;
    }
  }
  function thermo(c, x, y, lvl, s) {
    s = s || 1;
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#f4f6fa'; c.fillRect(-4, -34, 8, 34); circ(c, 0, 4, 8);
    c.fillStyle = '#e8604a'; circ(c, 0, 4, 5.5); c.fillRect(-2, -30 * lvl, 4, 30 * lvl + 2);
    nib(c, '#8a9ab0', 1); for (var i = 0; i < 4; i++) sline(c, 4, -6 - i * 8, 8, -6 - i * 8);
    c.restore();
  }
  function bubble(c, x, y, r, star) {
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.beginPath(); c.ellipse(x, y, r * 1.3, r, 0, 0, TAU); c.fill();
    circ(c, x - r * 1.1, y + r * 1.1, r * 0.22); circ(c, x - r * 1.5, y + r * 1.5, r * 0.13);
    if (star) {
      c.fillStyle = GOLD; c.beginPath();
      for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.28 : r * 0.62; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
      c.closePath(); c.fill();
    }
  }
  /* a trace of brain waves, or a heartbeat, across [x0, x1] */
  function waves(c, x0, x1, y, amp, per, col, w, burst) {
    nib(c, col, w); c.beginPath();
    for (var x = x0; x <= x1; x += 1) {
      var t = (x - x0) / per, yy = y + Math.sin(t * TAU) * amp;
      if (burst && x > burst[0] && x < burst[1]) yy = y + Math.sin((x - burst[0]) * 1.3) * amp * 0.8 * Math.sin((x - burst[0]) / (burst[1] - burst[0]) * Math.PI);
      if (x === x0) c.moveTo(x, yy); else c.lineTo(x, yy);
    }
    c.stroke();
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    night(c, 18, 54, 184, 248, id === 'early' || id === 'lowest');
    var i;
    if (id === 'change') {
      moonWindow(c, 130, 74, 56, 50);
      sleeper(c, 92, 210, 1.05, { eyes: 'half' });
      zees(c, 70, 160, 1);
      tag(c, 'from awake to asleep', 110, 276);
    } else if (id === 'twitch') {
      sleeper(c, 84, 200, 1.05, { foot: true });
      nib(c, '#ffd84a', 2.5); for (i = 0; i < 3; i++) { var a = -0.9 + i * 0.45; c.beginPath(); c.arc(178, 192, 14, a - 0.25, a + 0.25); c.stroke(); }
      tag(c, 'now and then a twitch', 110, 270);
    } else if (id === 'minutes') {
      /* a bedside clock: the few minutes it has taken to drop off, in gold */
      c.fillStyle = '#f4f2ea'; circ(c, 110, 150, 58); nib(c, '#8a6a4a', 5); c.beginPath(); c.arc(110, 150, 58, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(255,200,60,0.7)'; c.beginPath(); c.moveTo(110, 150); c.arc(110, 150, 50, -Math.PI / 2, -Math.PI / 2 + TAU * 6 / 60); c.closePath(); c.fill();
      nib(c, '#5a5a62', 2); for (i = 0; i < 12; i++) { var aa = i * TAU / 12; sline(c, 110 + Math.cos(aa) * 46, 150 + Math.sin(aa) * 46, 110 + Math.cos(aa) * 52, 150 + Math.sin(aa) * 52); }
      nib(c, '#2a2a30', 4); sline(c, 110, 150, 110 + Math.cos(-Math.PI / 2 + TAU * 6 / 60) * 44, 150 + Math.sin(-Math.PI / 2 + TAU * 6 / 60) * 44);
      nib(c, '#2a2a30', 5); sline(c, 110, 150, 110 + Math.cos(-Math.PI / 2 + TAU * 9.5 / 12) * 28, 150 + Math.sin(-Math.PI / 2 + TAU * 9.5 / 12) * 28);
      c.fillStyle = '#2a2a30'; circ(c, 110, 150, 4);
      tag(c, 'just a few minutes', 110, 252);
    } else if (id === 'cooler') {
      sleeper(c, 78, 224, 1.0);
      thermo(c, 168, 148, 0.35, 1.6);
      c.fillStyle = '#8ac4ec'; poly(c, [140, 108, 150, 108, 150, 140, 158, 140, 145, 156, 132, 140, 140, 140]);
      tag(c, 'cooler, eyes still', 110, 276);
    } else if (id === 'bursts') {
      c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(26, 110, 168, 100);
      waves(c, 30, 190, 160, 18, 46, '#8ac4ec', 3, [104, 132]);
      nib(c, GOLD, 3); c.strokeRect(100, 132, 36, 56);
      tag(c, 'a brief burst', 118, 222);
      tag(c, 'brain waves', 110, 84);
    } else if (id === 'most') {
      /* one night, from bedtime to morning, as a bar: the biggest part in gold */
      c.fillStyle = '#f6eec0'; circ(c, 40, 120, 12); c.fillStyle = '#2a3264'; circ(c, 45, 116, 10);
      c.fillStyle = '#ffd060'; circ(c, 180, 120, 11);
      var parts = [[0.06, '#9aa6d8'], [0.5, GOLD], [0.2, '#3a4a9a'], [0.24, '#c87ab8']], xx = 26;
      parts.forEach(function (p) { c.fillStyle = p[1]; c.fillRect(xx, 150, 168 * p[0] - 2, 40); xx += 168 * p[0]; });
      tag(c, 'most of the night', 110, 222);
    } else if (id === 'fresh') {
      /* morning: the sun in the window, and the sleeper sitting up and stretching */
      c.fillStyle = '#f8e8c0'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#8ac8f0'; c.fillRect(124, 70, 60, 54); c.fillStyle = '#ffd060'; circ(c, 160, 92, 12);
      nib(c, '#c8b080', 3); c.strokeRect(124, 70, 60, 54); sline(c, 154, 70, 154, 124);
      c.save(); c.translate(84, 236);
      c.fillStyle = WOOD; c.fillRect(-56, 4, 152, 12); c.fillRect(-58, -30, 8, 52); c.fillRect(90, -10, 8, 32);
      c.fillStyle = '#e8e8f0'; c.fillRect(-50, -4, 142, 10);
      c.fillStyle = '#7aa0d8'; c.fillRect(-24, -46, 26, 44);
      nib(c, SKIN, 7); sline(c, -20, -42, -36, -74); sline(c, -2, -42, 14, -74);
      c.fillStyle = SKIN; circ(c, -11, -58, 13); c.fillStyle = HAIR; c.beginPath(); c.arc(-11, -60, 13, Math.PI * 1.0, Math.PI * 2.0); c.fill();
      c.fillStyle = '#2a2030'; circ(c, -16, -57, 1.8); circ(c, -6, -57, 1.8);
      nib(c, '#b0705a', 1.6); c.beginPath(); c.arc(-11, -53, 4, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
      c.fillStyle = COVER; c.fillRect(-10, -14, 98, 12);
      c.restore();
      tag(c, 'refreshed in the morning', 110, 278);
    } else if (id === 'early') {
      /* one night as a line, bedtime on the left, morning on the right: the long spells in gold come early */
      c.fillStyle = '#f6eec0'; circ(c, 40, 100, 12); c.fillStyle = '#141834'; circ(c, 45, 96, 10);
      c.fillStyle = '#ffd060'; circ(c, 180, 100, 11);
      nib(c, 'rgba(255,255,255,0.5)', 3); sline(c, 26, 170, 194, 170);
      c.fillStyle = GOLD; [[34, 30], [78, 24], [116, 10], [150, 6]].forEach(function (b) { c.fillRect(b[0], 152, b[1], 36); });
      tag(c, 'the first half of the night', 110, 232);
    } else if (id === 'lowest') {
      /* a slow heartbeat trace, and a slow breath */
      c.fillStyle = '#e8604a'; c.beginPath(); c.moveTo(60, 104); c.bezierCurveTo(60, 88, 38, 88, 38, 104); c.bezierCurveTo(38, 118, 60, 128, 60, 136); c.bezierCurveTo(60, 128, 82, 118, 82, 104); c.bezierCurveTo(82, 88, 60, 88, 60, 104); c.fill();
      nib(c, '#ff9a8a', 3); c.beginPath(); c.moveTo(26, 178);
      [[60, 178], [68, 160], [76, 196], [84, 178], [150, 178], [158, 160], [166, 196], [174, 178], [194, 178]].forEach(function (p) { c.lineTo(p[0], p[1]); }); c.stroke();
      waves(c, 26, 194, 226, 8, 120, '#8ac4ec', 3);
      tag(c, 'slower than ever', 110, 272);
    } else if (id === 'eyes') {
      /* a big closed eye, the eye moving under the lid from side to side */
      c.fillStyle = SKIN; c.beginPath(); c.ellipse(110, 160, 78, 48, 0, 0, TAU); c.fill();
      c.fillStyle = 'rgba(200,140,110,0.9)'; c.beginPath(); c.ellipse(130, 168, 22, 12, 0, 0, TAU); c.fill();
      nib(c, '#5a3a2a', 4); c.beginPath(); c.arc(110, 120, 58, Math.PI * 0.2, Math.PI * 0.8); c.stroke();
      nib(c, '#5a3a2a', 2.5); for (i = 0; i < 6; i++) { var la = Math.PI * (0.27 + i * 0.09); sline(c, 110 + Math.cos(la) * 58, 120 + Math.sin(la) * 58, 110 + Math.cos(la) * 66, 120 + Math.sin(la) * 66); }
      c.fillStyle = '#ffffff';
      poly(c, [54, 222, 72, 210, 72, 234]); poly(c, [166, 222, 148, 210, 148, 234]); c.fillRect(72, 218, 76, 8);
      tag(c, 'behind closed eyelids', 110, 272);
    } else if (id === 'dreams') {
      sleeper(c, 80, 236, 1.0);
      bubble(c, 128, 130, 40, true);
      c.fillStyle = '#8ac46a'; c.beginPath(); c.ellipse(108, 148, 10, 4, 0, 0, TAU); c.fill();
      tag(c, 'most dreams', 110, 280);
    } else if (id === 'still') {
      sleeper(c, 84, 210, 1.05, { arms: true, lit: true });
      tag(c, 'arms and legs still', 110, 268);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1a1e3a';
  var IX = { st1: 238, st2: 284, dep: 330, rem: 376 }, IY = 86;
  var WX = { st1: 222, st2: 310, dep: 222, rem: 310 }, WY = { st1: 140, st2: 140, dep: 206, rem: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    night(c, x, y, WW, WH, k === 'dep');
    var o = {};
    if (k === 'st1') o.eyes = lit && Math.sin(t * 2.2) > 0.3 ? 'shut' : 'half';
    if (k === 'rem') o.dart = lit ? Math.sin(t * 7) : 0;
    sleeper(c, x + 34, y + 52, 0.42, o);
    if (k === 'st1') zees(c, x + 18, y + 24, 1, lit ? t : null);
    else if (k === 'st2') thermo(c, x + 72, y + 34, lit ? 0.55 - 0.3 * (0.5 + 0.5 * Math.sin(t * 1.6)) : 0.4, 0.7);
    else if (k === 'dep') zees(c, x + 52, y + 34, 2, lit ? t : null, true);
    else bubble(c, x + 58, y + 18, lit ? 10 + Math.sin(t * 3) * 1.5 : 10, true);
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-sleepstages', BG, 0.6, function (e2) {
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
  var SAY = { st1: 'the first few minutes', st2: 'light, the body cooler', dep: 'the slowest sleep', rem: 'eyes darting, dreams' };

  /* the key at the side: a drowsy eye, a thermometer, a big Z, a dream */
  function sign(c, k, x, y) {
    c.fillStyle = '#2a3264'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'st1') {
      c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(x, y + 1, 9, 5, 0, 0, Math.PI); c.fill();
      c.fillStyle = '#2a2030'; circ(c, x, y + 2, 2.4);
      nib(c, SKIN, 3); sline(c, x - 10, y, x + 10, y);
    } else if (k === 'st2') thermo(c, x, y + 4, 0.3, 0.42);
    else if (k === 'dep') { c.font = '800 19px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#e8ecff'; c.fillText('Z', x, y + 1); }
    else bubble(c, x + 2, y - 1, 7, true);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which stage is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.SleepStages = GG.dr.kit('sleepstages', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'sleepstages', pre: 'zw', per: PER_DAY, order: order, qs: QS, facts: GG.SLEEPSTAGES_FACTS, next: 'nextCard',
    intro: 'Here are the stages you go through as you sleep.',
    q: 'Which stage of sleep is it?',
    run: 'Off to find out\u2026', more: 'And a question about sleep:',
    at: 'the sleep stages board'
  });
  GG.tableBase(SET, { label: ['SLEEP', 'sleep stages board'], prompt: ['Tap to look at the stages of sleep', 'Tap to look at today\u2019s sleep cards'], spot: [272, -1180, -300, 14, true, 2], key: 'sleepstages', pre: 'zw', hint: 'Near here there is a sleep stages board. Is each card about stage 1, stage 2, deep sleep or REM sleep?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a sleeper in bed on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#2a3264'; c.fillRect(-18, -46, 36, 30);
      sleeper(c, -2, -20, 0.22, {});
      c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#e8ecff'; c.fillText('z', 10, -38);
    }], draw: ['zw-stage', GG.dr.scene(SET, 'screen-sleepstages', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
