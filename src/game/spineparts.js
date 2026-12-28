/* Guin's Garden - v1.360: Cervical, thoracic, lumbar or sacral?

   A spine board: on the left of the card, a picture about one of four
   parts of the spine: the cervical spine (the seven vertebrae of the
   neck), the thoracic spine (the twelve in the middle of the back, with
   the ribs joined to them), the lumbar spine (the five big ones of the
   lower back) or the sacrum (five vertebrae joined into one bone at the
   bottom); on the right, four little windows, where the card's one lights
   up in gold and comes to life. Each day three cards come up, one at a
   time, out of twelve, and she says which it is. The body boards have the
   skeleton, bone shapes and joints, but none says how the spine is made.
   Checked (December 2026):
   - Cleveland Clinic, "Spine Structure and Function": thirty-three
     vertebrae make up five spine segments; the cervical spine is seven
     vertebrae (C1 to C7) at the top, which let you turn, tilt and nod your
     head, and curves inwards; the thoracic spine is twelve (T1 to T12) in
     the middle of the back, with the ribs attached, and bends slightly
     outwards; the lumbar spine is five (L1 to L5) in the lower back, bears
     most of the body's weight and the stress of lifting and carrying, and
     curves inwards; the sacrum is a triangle-shaped bone of five fused
     vertebrae that connects to the hips, does not move, and with the hip
     bones forms the pelvic girdle; the coccyx, or tailbone, is four fused
     vertebrae; the three natural curves make an S shape and act as shock
     absorbers.
   - LibreTexts, Human Anatomy Laboratory Manual (Hartline), "Cervical
     Vertebrae": C1 is called the atlas, after the Titan of Greek myth who
     held the world on his shoulders, and holds up the skull, which nods
     yes on it; C2, the axis, lets the skull and atlas turn, to shake the
     head no.
   - PBS Nature, "Giraffe Anatomy 101": giraffes have only seven vertebrae
     in the neck, just like humans.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.spineparts = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(35,42,54,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8655;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'cer', name: 'Cervical', short: 'Cervical', secret: 'In your neck' },
    { id: 'tho', name: 'Thoracic', short: 'Thoracic', secret: 'Ribs join here' },
    { id: 'lum', name: 'Lumbar', short: 'Lumbar', secret: 'Lower back' },
    { id: 'sac', name: 'Sacral', short: 'Sacral', secret: 'Joins the hips' }
  ];
  var CARDS = [
    { id: 'atlas', k: 'cer', name: 'Named for a Titan', ask: 'The very top bone of the spine is named after a Titan in Greek stories, who held the world on his shoulders.',
      says: 'Cervical! The atlas, the first of your seven neck bones, holds up your skull.' },
    { id: 'giraffe', k: 'cer', name: 'Giraffes too', ask: 'A giraffe has seven of these bones, just the same number as you.',
      says: 'Cervical! Giraffes and people both have seven neck vertebrae.' },
    { id: 'nod', k: 'cer', name: 'Yes and no', ask: 'These bones let you nod your head for yes and shake it for no.',
      says: 'Cervical! They let you turn, tilt and nod your head.' },
    { id: 'ribs', k: 'tho', name: 'Holding the ribs', ask: 'Your ribs are joined to these bones at the back.',
      says: 'Thoracic! It is the middle of your back.' },
    { id: 'twelve', k: 'tho', name: 'Twelve of them', ask: 'The twelve bones of your spine in the middle of your back.',
      says: 'Thoracic! They are numbered T1 to T12.' },
    { id: 'outward', k: 'tho', name: 'A backward curve', ask: 'This part of your spine bends gently outwards, in a curve towards your back.',
      says: 'Thoracic! Its curve is one of the three that give your spine an S shape.' },
    { id: 'five', k: 'lum', name: 'Five low down', ask: 'Five big bones of your spine, low down in your back, numbered L1 to L5.',
      says: 'Lumbar! They are the biggest vertebrae of all.' },
    { id: 'weight', k: 'lum', name: 'Most of the weight', ask: 'These bones carry most of your body\u2019s weight, and the strain when you lift and carry things.',
      says: 'Lumbar! They hold up all of your spine above them.' },
    { id: 'inward', k: 'lum', name: 'Curving in', ask: 'Just above your hips, this part of your spine curves inwards.',
      says: 'Lumbar! Your neck curves inwards too.' },
    { id: 'triangle', k: 'sac', name: 'A triangle bone', ask: 'A triangle-shaped bone near the bottom of your spine.',
      says: 'Sacral! The sacrum is five vertebrae joined into one.' },
    { id: 'fused', k: 'sac', name: 'Five made one', ask: 'Five vertebrae joined together into one bone, so this part of your spine does not bend.',
      says: 'Sacral! Below it is your tailbone, also made of little bones joined together.' },
    { id: 'pelvis', k: 'sac', name: 'Part of the pelvis', ask: 'With your two hip bones, it makes the ring of bones called the pelvis.',
      says: 'Sacral! The sacrum joins your spine to your hips.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'neck', q: 'How many vertebrae are in your neck?',
      opts: ['Seven', 'Twelve', 'Two'], right: 0,
      why: 'There are seven, numbered C1 to C7.' },
    { id: 'first', q: 'What is the first neck vertebra called?',
      opts: ['The atlas', 'The axis', 'The femur'], right: 0,
      why: 'The atlas holds up your skull. The axis is the second one.' },
    { id: 'ribq', q: 'What are joined to the thoracic vertebrae?',
      opts: ['Your ribs', 'Your toes', 'Your ears'], right: 0,
      why: 'Your ribs are joined to the twelve thoracic vertebrae.' },
    { id: 'most', q: 'Which part of the spine carries the most weight?',
      opts: ['The lower back, or lumbar spine', 'The neck', 'The tailbone'], right: 0,
      why: 'The five lumbar vertebrae carry most of your body\u2019s weight.' },
    { id: 'shape', q: 'What shape is the sacrum?',
      opts: ['A triangle', 'A circle', 'A long tube'], right: 0,
      why: 'The sacrum is a triangle-shaped bone, five vertebrae joined into one.' },
    { id: 'all', q: 'How many vertebrae make up your spine?',
      opts: ['33', '3', '300'], right: 0,
      why: 'There are 33, in five parts.' },
    { id: 'giraffeq', q: 'How many neck vertebrae does a giraffe have?',
      opts: ['Seven, like you', 'Seventy', 'Two hundred'], right: 0,
      why: 'A giraffe\u2019s neck bones are very long, but there are only seven of them.' },
    { id: 'axis', q: 'What does the axis, your second neck vertebra, let your head do?',
      opts: ['Turn from side to side', 'Grow taller', 'See in the dark'], right: 0,
      why: 'The axis lets your head turn, as when you shake it for no.' }
  ];
  GG.SPINEPARTS_FACTS = [
    'Your spine is made of 33 bones called vertebrae, in five parts.',
    'The cervical spine is the seven vertebrae of your neck. They let you turn, tilt and nod your head.',
    'The first neck vertebra is called the atlas, after a Titan in Greek stories who held the world on his shoulders. It holds up your skull.',
    'The second neck vertebra, the axis, lets your head turn from side to side, as when you shake it for no.',
    'Giraffes have seven neck vertebrae, the same number as people.',
    'The thoracic spine is the twelve vertebrae in the middle of your back. Your ribs are joined to them.',
    'The lumbar spine is the five vertebrae of your lower back. They carry most of your body\u2019s weight.',
    'The sacrum is a triangle-shaped bone made of five vertebrae joined together. With your hip bones it makes your pelvis.',
    'Below the sacrum is your tailbone, or coccyx, four little vertebrae joined together.',
    'Your spine has three gentle curves that make an S shape. They help to soak up bumps.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#232a36';
  var BONE = '#ece2c8', BONE2 = '#cbbd98', SKIN = '#f0c8a0', SKIN2 = '#d8a478', SHIRT = '#5a8ad8';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function txt(c, s, x, y, col, size) {
    c.font = '800 ' + (size || 15) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col; c.fillText(s, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function rr(c, x, y, w, h, r) { GG.roundRect(c, x, y, w, h, r); c.fill(); }
  /* the spine seen from the side, front to the left: seven neck bones,
     twelve in the middle, five big ones, the sacrum and the tailbone, with
     its S curve; s its size, hi the part picked out in gold */
  var SEG = [['cer', 7, 6.4, 13], ['tho', 12, 7.4, 16], ['lum', 5, 10.5, 21]];
  /* forwards (left) in the neck, back in the middle, forwards low down and back at the sacrum */
  var CURVE = [[0, -0.4], [0.1, -1], [0.405, 1], [0.73, -1], [1, 0.8]];
  function spineX(f) {
    for (var i = 0; i < CURVE.length - 1; i++) if (f <= CURVE[i + 1][0]) {
      var u = clamp((f - CURVE[i][0]) / (CURVE[i + 1][0] - CURVE[i][0]), 0, 1); u = (1 - Math.cos(Math.PI * u)) / 2;
      return (CURVE[i][1] + (CURVE[i + 1][1] - CURVE[i][1]) * u) * 9;
    }
    return CURVE[CURVE.length - 1][1] * 9;
  }
  function spine(c, cx, y0, s, hi) {
    var y = y0, n = 0, total = 0, i, j;
    for (i = 0; i < SEG.length; i++) total += SEG[i][1] * SEG[i][2];
    total += 34;
    for (i = 0; i < SEG.length; i++) {
      for (j = 0; j < SEG[i][1]; j++) {
        var h = SEG[i][2] * s, w = SEG[i][3] * s, f = (y - y0 + h / 2) / (total * s), x = cx + spineX(f) * s;
        c.fillStyle = hi === SEG[i][0] ? GOLD : BONE; rr(c, x - w / 2, y + 0.8 * s, w, h - 1.6 * s, 2.5 * s);
        c.fillStyle = hi === SEG[i][0] ? '#e8b830' : BONE2; rr(c, x + w / 2 - 1, y + 1.6 * s, 6 * s, h - 3.2 * s, 2 * s);
        y += h; n++;
      }
    }
    var fs = (y - y0) / (total * s), sx = cx + spineX(fs) * s;
    c.fillStyle = hi === 'sac' ? GOLD : BONE;
    c.beginPath(); c.moveTo(sx - 12 * s, y + 1); c.lineTo(sx + 12 * s, y + 1); c.lineTo(sx + 8 * s, y + 26 * s); c.lineTo(sx + 2 * s, y + 30 * s); c.closePath(); c.fill();
    c.fillStyle = BONE2; ell(c, sx + 6 * s, y + 33 * s, 2.6 * s, 3 * s, 0.4);
    return { bottom: y + 34 * s, sx: sx };
  }
  /* a skull from the side, facing left */
  function skull(c, x, y, r) {
    c.fillStyle = BONE; ell(c, x, y, r, r * 0.9);
    c.fillStyle = BONE; rr(c, x - r * 0.95, y + r * 0.2, r * 1.1, r * 0.75, r * 0.3);
    c.fillStyle = INK; ell(c, x - r * 0.48, y + r * 0.05, r * 0.2, r * 0.17);
    c.fillStyle = BONE2; ell(c, x - r * 0.86, y + r * 0.45, r * 0.08, r * 0.12);
  }
  /* a head and shoulders from the front, the head turned by a (side to
     side) and tipped by b (up and down) */
  function person(c, x, y, s, a, b) {
    c.fillStyle = SHIRT; rr(c, x - 34 * s, y + 20 * s, 68 * s, 40 * s, 16 * s);
    c.fillStyle = SKIN2; c.fillRect(x - 7 * s, y + 4 * s, 14 * s, 20 * s);
    c.save(); c.translate(x, y + 6 * s); c.rotate(a * 0.35);
    c.fillStyle = SKIN; ell(c, 0, -14 * s + b * 4 * s, 18 * s, 21 * s);
    c.fillStyle = '#6a4a2a'; ell(c, 0, -28 * s + b * 4 * s, 18 * s, 9 * s);
    c.fillStyle = INK; circ(c, -6 * s + a * 5 * s, -14 * s + b * 7 * s, 2 * s); circ(c, 6 * s + a * 5 * s, -14 * s + b * 7 * s, 2 * s);
    nib(c, '#a85a4a', 1.6 * s); c.beginPath(); c.arc(a * 5 * s, -6 * s + b * 7 * s, 4 * s, 0.3, Math.PI - 0.3); c.stroke();
    c.restore();
  }
  function arrow(c, x0, y0, x1, y1, col, wdt) {
    var a = Math.atan2(y1 - y0, x1 - x0), h = 6 + wdt;
    nib(c, col, wdt); sline(c, x0, y0, x1, y1);
    c.fillStyle = col; c.beginPath(); c.moveTo(x1 + Math.cos(a) * 3, y1 + Math.sin(a) * 3);
    c.lineTo(x1 - Math.cos(a - 0.5) * h, y1 - Math.sin(a - 0.5) * h); c.lineTo(x1 - Math.cos(a + 0.5) * h, y1 - Math.sin(a + 0.5) * h); c.closePath(); c.fill();
  }
  /* ribs from the front round a spine; lit picks them out in gold */
  function ribcage(c, x, y, s, lift, lit) {
    var i;
    for (i = 0; i < 12; i++) { var yy = y + i * 9 * s, ww = (26 + Math.sin(i / 11 * Math.PI) * 22) * s, l = lift * (1 - i / 14);
      nib(c, lit ? GOLD : BONE, 4 * s); c.beginPath(); c.moveTo(x - 3 * s, yy); c.quadraticCurveTo(x - ww - l, yy + 4 * s - l * 0.4, x - ww * 0.55, yy + 16 * s); c.stroke();
      c.beginPath(); c.moveTo(x + 3 * s, yy); c.quadraticCurveTo(x + ww + l, yy + 4 * s - l * 0.4, x + ww * 0.55, yy + 16 * s); c.stroke(); }
    for (i = 0; i < 12; i++) { c.fillStyle = lit ? '#e8b830' : BONE2; rr(c, x - 5 * s, y - 3 * s + i * 9 * s, 10 * s, 7 * s, 2 * s); }
  }
  /* the pelvis from the front, with the sacrum in its middle */
  function pelvis(c, x, y, s, hi) {
    c.fillStyle = BONE;
    c.beginPath(); c.moveTo(x - 10 * s, y); c.quadraticCurveTo(x - 62 * s, y - 30 * s, x - 66 * s, y + 6 * s); c.quadraticCurveTo(x - 60 * s, y + 40 * s, x - 26 * s, y + 62 * s); c.lineTo(x - 8 * s, y + 66 * s); c.lineTo(x - 12 * s, y + 40 * s); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x + 10 * s, y); c.quadraticCurveTo(x + 62 * s, y - 30 * s, x + 66 * s, y + 6 * s); c.quadraticCurveTo(x + 60 * s, y + 40 * s, x + 26 * s, y + 62 * s); c.lineTo(x + 8 * s, y + 66 * s); c.lineTo(x + 12 * s, y + 40 * s); c.closePath(); c.fill();
    c.fillStyle = INK; ell(c, x - 30 * s, y + 46 * s, 9 * s, 7 * s); ell(c, x + 30 * s, y + 46 * s, 9 * s, 7 * s);
    c.fillStyle = hi ? GOLD : BONE2;
    c.beginPath(); c.moveTo(x - 15 * s, y - 2 * s); c.lineTo(x + 15 * s, y - 2 * s); c.lineTo(x + 3 * s, y + 42 * s); c.lineTo(x - 3 * s, y + 42 * s); c.closePath(); c.fill();
    c.fillStyle = BONE2; rr(c, x - 9 * s, y - 34 * s, 18 * s, 13 * s, 3 * s); rr(c, x - 9 * s, y - 18 * s, 18 * s, 13 * s, 3 * s);
  }
  function giraffe(c, x, y, s, lit) {
    c.fillStyle = '#e8b048';
    rr(c, x - 10 * s, y + 70 * s, 60 * s, 34 * s, 12 * s);
    for (var i = 0; i < 4; i++) c.fillRect(x - 4 * s + i * 15 * s, y + 96 * s, 6 * s, 44 * s);
    c.save(); c.translate(x - 2 * s, y + 80 * s); c.rotate(-0.28);
    c.fillStyle = '#e8b048'; c.fillRect(-7 * s, -104 * s, 16 * s, 106 * s);
    for (i = 0; i < 7; i++) { c.fillStyle = lit ? GOLD : '#fff4d8'; rr(c, -2 * s, -98 * s + i * 14.4 * s, 6 * s, 11.5 * s, 2 * s); }
    c.restore();
    c.fillStyle = '#e8b048'; ell(c, x - 32 * s, y - 22 * s, 18 * s, 10 * s, -0.3);
    c.fillStyle = INK; circ(c, x - 34 * s, y - 26 * s, 2 * s);
    nib(c, '#a8782a', 2.4 * s); sline(c, x - 26 * s, y - 30 * s, x - 24 * s, y - 40 * s);
    c.fillStyle = '#b07a30'; ell(c, x + 18 * s, y + 84 * s, 6 * s, 4 * s); ell(c, x + 34 * s, y + 78 * s, 5 * s, 4 * s);
  }
  /* a child from the side lifting a box: up 0 to 1 */
  function lifter(c, x, y, s, up, lit) {
    var by = y - 20 * s - up * 22 * s;
    c.fillStyle = '#3a4a6a'; c.fillRect(x - 6 * s, y - 34 * s, 7 * s, 34 * s); c.fillRect(x + 3 * s, y - 34 * s, 7 * s, 34 * s);
    c.fillStyle = SHIRT; rr(c, x - 10 * s, y - 80 * s, 22 * s, 48 * s, 8 * s);
    if (lit) { c.fillStyle = GOLD; rr(c, x + 6 * s, y - 50 * s, 5 * s, 16 * s, 2 * s); }
    c.fillStyle = SKIN; circ(c, x + 1 * s, y - 92 * s, 12 * s);
    c.fillStyle = '#6a4a2a'; ell(c, x + 3 * s, y - 100 * s, 12 * s, 6 * s);
    c.fillStyle = '#c8945a'; rr(c, x - 34 * s, by - 18 * s, 26 * s, 22 * s, 3 * s);
    nib(c, SKIN, 5 * s); sline(c, x, y - 72 * s, x - 14 * s, by - 6 * s);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, sp;
    if (id === 'atlas') {
      backdrop(c, 18, 54, 184, 248, '#bccede', '#d8e4ee');
      skull(c, 110, 112, 34);
      spine(c, 116, 150, 1.15, null);
      c.fillStyle = GOLD; rr(c, 116 + spineX(0.01) * 1.15 - 8, 151, 16, 6.4, 2.5);
      arrow(c, 162, 158, 132, 154, '#d84a3a', 3);
      tag(c, 'holds up the skull', 110, 282);
    } else if (id === 'giraffe') {
      backdrop(c, 18, 54, 184, 248, '#cfe8f4', '#e8f0d8');
      giraffe(c, 110, 98, 1, true);
      tag(c, 'seven neck bones', 110, 76);
    } else if (id === 'nod') {
      backdrop(c, 18, 54, 184, 248, '#e4ecf4', '#f6f4ee');
      person(c, 110, 160, 1.6, 0, 0);
      arrow(c, 46, 132, 46, 102, '#3a8a5a', 3); arrow(c, 46, 140, 46, 170, '#3a8a5a', 3);
      arrow(c, 150, 70, 188, 70, '#d84a3a', 3); arrow(c, 120, 70, 82, 70, '#d84a3a', 3);
      tag(c, 'yes and no', 110, 282);
    } else if (id === 'ribs') {
      backdrop(c, 18, 54, 184, 248, '#2a3444', '#3a4658');
      ribcage(c, 110, 84, 1.45, 0, true);
      tag(c, 'joined to the ribs', 110, 282);
    } else if (id === 'twelve') {
      backdrop(c, 18, 54, 184, 248, '#bccede', '#d8e4ee');
      spine(c, 100, 62, 0.86, 'tho');
      txt(c, '12', 160, 136, '#5a4206', 30);
      tag(c, 'in the middle of the back', 110, 282);
    } else if (id === 'outward') {
      backdrop(c, 18, 54, 184, 248, '#bccede', '#d8e4ee');
      spine(c, 96, 62, 0.86, 'tho');
      nib(c, '#d84a3a', 3); c.setLineDash([5, 5]); c.beginPath(); c.moveTo(130, 96); c.quadraticCurveTo(166, 138, 128, 182); c.stroke(); c.setLineDash([]);
      txt(c, 'back', 172, 84, '#6a6458', 15); txt(c, 'front', 46, 84, '#6a6458', 15);
      tag(c, 'curves outwards', 110, 282);
    } else if (id === 'five') {
      backdrop(c, 18, 54, 184, 248, '#bccede', '#d8e4ee');
      spine(c, 100, 62, 0.86, 'lum');
      txt(c, '5', 162, 212, '#5a4206', 30);
      tag(c, 'five big bones', 110, 282);
    } else if (id === 'weight') {
      backdrop(c, 18, 54, 184, 248, '#e4ecf4', '#f6f4ee');
      c.fillStyle = '#c8b898'; c.fillRect(18, 262, 184, 40);
      lifter(c, 128, 262, 1.6, 0.6, true);
      arrow(c, 168, 120, 168, 166, '#d84a3a', 3);
      tag(c, 'lifting and carrying', 110, 76);
    } else if (id === 'inward') {
      backdrop(c, 18, 54, 184, 248, '#bccede', '#d8e4ee');
      spine(c, 108, 62, 0.86, 'lum');
      nib(c, '#d84a3a', 3); c.setLineDash([5, 5]); c.beginPath(); c.moveTo(80, 174); c.quadraticCurveTo(54, 200, 80, 228); c.stroke(); c.setLineDash([]);
      txt(c, 'back', 172, 84, '#6a6458', 15); txt(c, 'front', 46, 84, '#6a6458', 15);
      tag(c, 'curves inwards', 110, 282);
    } else if (id === 'triangle') {
      backdrop(c, 18, 54, 184, 248, '#2a3444', '#3a4658');
      c.fillStyle = GOLD; c.beginPath(); c.moveTo(56, 96); c.lineTo(164, 96); c.lineTo(122, 238); c.lineTo(98, 238); c.closePath(); c.fill();
      c.fillStyle = '#e8b830'; for (i = 0; i < 4; i++) { ell(c, 92 + i * 1, 128 + i * 26, 5, 4); ell(c, 128 - i * 1, 128 + i * 26, 5, 4); }
      c.fillStyle = BONE2; ell(c, 110, 252, 7, 9);
      tag(c, 'a triangle', 110, 282);
    } else if (id === 'fused') {
      backdrop(c, 18, 54, 184, 248, '#e4ecf4', '#f6f4ee');
      for (i = 0; i < 5; i++) { c.fillStyle = BONE; rr(c, 34 + i * 8, 78 + i * 32, 46 - i * 4, 26, 5); }
      arrow(c, 96, 158, 122, 158, '#d84a3a', 3);
      c.fillStyle = GOLD; c.beginPath(); c.moveTo(130, 80); c.lineTo(194, 80); c.lineTo(170, 236); c.lineTo(154, 236); c.closePath(); c.fill();
      nib(c, '#e8b830', 2); for (i = 1; i < 5; i++) sline(c, 130 + i * 4.8, 80 + i * 31, 194 - i * 4.8, 80 + i * 31);
      tag(c, 'joined into one', 110, 282);
    } else if (id === 'pelvis') {
      backdrop(c, 18, 54, 184, 248, '#2a3444', '#3a4658');
      pelvis(c, 110, 136, 1.25, true);
      tag(c, 'with the hip bones', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#232a36';
  var IX = { cer: 238, tho: 284, lum: 330, sac: 376 }, IY = 86;
  var WX = { cer: 222, tho: 310, lum: 222, sac: 310 }, WY = { cer: 140, tho: 140, lum: 206, sac: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var tt = lit ? t : 0;
    if (k === 'cer') {
      backdrop(c, x, y, WW, WH, '#e4ecf4', '#f6f4ee');
      var ph = (tt / 2.4) % 2, a = ph < 1 ? Math.sin(ph * TAU) : 0, b = ph >= 1 ? Math.sin(ph * TAU) : 0;
      person(c, x + WW / 2, y + 34, 0.62, lit ? a : 0, lit ? b : 0);
    } else if (k === 'tho') {
      backdrop(c, x, y, WW, WH, '#2a3444', '#3a4658');
      ribcage(c, x + WW / 2, y + 6, 0.42, lit ? (1 + Math.sin(tt * 1.6)) * 2.5 : 0, false);
    } else if (k === 'lum') {
      backdrop(c, x, y, WW, WH, '#e4ecf4', '#f6f4ee');
      c.fillStyle = '#c8b898'; c.fillRect(x, y + WH - 6, WW, 6);
      lifter(c, x + 52, y + WH - 6, 0.48, lit ? (1 - Math.cos(tt * 1.8)) / 2 : 0, false);
    } else {
      backdrop(c, x, y, WW, WH, '#2a3444', '#3a4658');
      var j = lit ? clamp((tt % 4) / 2.2, 0, 1) : 1;
      for (var i = 0; i < 5; i++) { c.fillStyle = BONE; var gy = y + 10 + i * 9 * (1.2 - 0.2 * j) + (1 - j) * i * 2; rr(c, x + 28 + i * 1.6, gy, 28 - i * 3.2, 8 - j * 0.0, 2); }
      if (j >= 1) { c.fillStyle = 'rgba(255,216,74,0.35)'; c.beginPath(); c.moveTo(x + 28, y + 10); c.lineTo(x + 56, y + 10); c.lineTo(x + 47, y + 52); c.lineTo(x + 37, y + 52); c.closePath(); c.fill(); }
    }
    c.restore();
  }
  var SAY = { cer: 'up in your neck', tho: 'with the ribs', lum: 'carrying the weight', sac: 'fixed at the bottom' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-spineparts', BG, 0.6, function (e2) {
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

  /* the key at the side: a little sign for each, its first letter */
  var SIGN = { cer: 'C', tho: 'T', lum: 'L', sac: 'S' };
  function sign(c, k, x, y) {
    c.fillStyle = BONE; circ(c, x, y, 15);
    txt(c, SIGN[k], x, y + 1, INK, 15);
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which part is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.SpineParts = GG.dr.kit('spineparts', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'spineparts', pre: 'qf', per: PER_DAY, order: order, qs: QS, facts: GG.SPINEPARTS_FACTS, next: 'nextCard',
    intro: 'Here are four of the parts your spine is made of.',
    q: 'Which part is it?',
    run: 'Off to find out\u2026', more: 'And a question about your spine:',
    at: 'the spine board'
  });
  GG.tableBase(SET, { label: ['SPINE', 'spine board'], prompt: ['Tap to look at four parts of your spine', 'Tap to look at today\u2019s spine cards'], spot: [287, 300, -1180, 14, true, 2], key: 'spineparts', pre: 'qf', hint: 'Near here there is a spine board. Is each card about the cervical, thoracic, lumbar or sacral spine?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a spine on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#2a3444'; c.fillRect(-18, -50, 36, 34);
      for (var i = 0; i < 7; i++) { c.fillStyle = i < 2 ? '#ffd84a' : '#ece2c8'; c.fillRect(-4 + Math.sin(i * 0.9) * 2, -48 + i * 4.4, 8, 3.4); }
    }], draw: ['qf-stage', GG.dr.scene(SET, 'screen-spineparts', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
