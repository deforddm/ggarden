/* Guin's Garden - v1.145: Squash, bend, twist or stretch?

   A table with a shape tray: a sponge, play dough, pipe cleaners, a
   plastic ruler, a sock, paper strips, a hair tie, a rubber glove and a
   pebble. Each day three puzzles show, one at a time, out of fourteen.
   Some ask how a thing is changing shape (squashing, bending, twisting or
   stretching); others ask what happens when you let go: does it go back,
   stay in its new shape, or not change at all? She answers, then watches
   it happen, with yellow arrows for her hands.

   Every fact was checked (December 2026):
   - Oak National Academy, KS1 science, "Changing shape: plan and do":
     materials can be squashed by pressing on them, bent by pushing or
     pulling a straight shape into a curve or an angle, twisted by holding
     each end and turning them in opposite directions, and stretched by
     pulling them; squash: squeezing or pressing on it; bend: to curve it
     so that it is not straight; twist: hold each end and turn them in
     opposite directions; stretch: pull it to change its shape (or make it
     longer); stretchy means it can be pulled to make it longer; a hair tie
     is made from a stretchy material, and a swimming costume should be;
     squashing presses a thing to make it flatter and thinner (bending
     does not); a misconception is that everything squashed, bent, twisted
     or stretched returns to its old shape; test objects: a stone, a
     sponge, a sock, dough, paper, a rubber glove.
   - Oak, "Changing shape: review": some objects are made from materials
     whose shape cannot be changed when squashed, bent, twisted or
     stretched (a rock); some materials do not change back on their own;
     a material that changes shape can sometimes go back to its original
     shape; elastic and thin rubber go back after being stretched, dough
     does not; scientists test materials by trying to squash, twist,
     stretch or bend them.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.shapechange = { days, right (days with all three
   right), best, day, got (that day's answers: puzzle id -> answer id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the flower vase */
  var WAIT = 2205;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var HOW = [
    { id: 'squash', name: 'Squashing' }, { id: 'bend', name: 'Bending' },
    { id: 'twist', name: 'Twisting' }, { id: 'stretch', name: 'Stretching' }
  ];
  var LETGO = [
    { id: 'back', name: 'It goes back to its old shape' },
    { id: 'stays', name: 'It stays in its new shape' },
    { id: 'none', name: 'Its shape does not change at all' }
  ];
  /* thing: what is drawn; act: what her hands do; right: the answer */
  var PUZZLES = [
    { id: 'sponge', kind: 'how', thing: 'sponge', act: 'squash', right: 'squash', name: 'A sponge',
      ask: 'You squeeze a sponge between your hands. How are you changing its shape?',
      says: 'Squashing! You squash something by squeezing or pressing on it.' },
    { id: 'dough', kind: 'how', thing: 'dough', act: 'squash', right: 'squash', name: 'Play dough',
      ask: 'You press a ball of play dough flat with your hand. How are you changing its shape?',
      says: 'Squashing! Pressing on the dough makes it flatter and thinner.' },
    { id: 'pipe', kind: 'how', thing: 'pipe', act: 'bend', right: 'bend', name: 'A pipe cleaner',
      ask: 'You curve the end of a pipe cleaner round into a hook. How are you changing its shape?',
      says: 'Bending! To bend something is to curve it so that it is not straight.' },
    { id: 'ruler', kind: 'how', thing: 'ruler', act: 'bend', right: 'bend', name: 'A plastic ruler',
      ask: 'You push in on the two ends of a plastic ruler, so that it curves. How are you changing its shape?',
      says: 'Bending! Pushing on the ends puts a curve in the ruler, so it is not straight.' },
    { id: 'sock', kind: 'how', thing: 'sock', act: 'twist', right: 'twist', name: 'A wet sock',
      ask: 'You hold each end of a wet sock and turn your hands opposite ways, to wring it out. How are you changing its shape?',
      says: 'Twisting! When you twist something, you hold each end and turn them in opposite directions.' },
    { id: 'strip', kind: 'how', thing: 'strip', act: 'twist', right: 'twist', name: 'A paper strip',
      ask: 'You hold each end of a long paper strip and turn them opposite ways. How are you changing its shape?',
      says: 'Twisting! Turning the two ends in opposite directions twists the strip.' },
    { id: 'tie', kind: 'how', thing: 'tie', act: 'stretch', right: 'stretch', name: 'A hair tie',
      ask: 'You pull a hair tie between your fingers. How are you changing its shape?',
      says: 'Stretching! When you stretch something, you pull it to make it longer or change its shape.' },
    { id: 'glove', kind: 'how', thing: 'glove', act: 'stretch', right: 'stretch', name: 'A rubber glove',
      ask: 'You pull on the fingers of a rubber glove. How are you changing their shape?',
      says: 'Stretching! Rubber is stretchy, so pulling it makes it longer.' },
    { id: 'tieback', kind: 'letgo', thing: 'tie', act: 'stretch', right: 'back', name: 'Let go: hair tie',
      ask: 'You stretch a hair tie, then let go. What happens to its shape?',
      says: 'It goes back to its old shape! A hair tie is stretchy, and it goes back to its shape on its own.' },
    { id: 'gloveback', kind: 'letgo', thing: 'glove', act: 'stretch', right: 'back', name: 'Let go: glove',
      ask: 'You stretch a finger of a rubber glove, then let go. What happens to its shape?',
      says: 'It goes back to its old shape! Thin rubber goes back to its shape after it is stretched.' },
    { id: 'spongeback', kind: 'letgo', thing: 'sponge', act: 'squash', right: 'back', name: 'Let go: sponge',
      ask: 'You squeeze a sponge, then open your hands. What happens to its shape?',
      says: 'It goes back to its old shape! The sponge springs back on its own when you stop squeezing.' },
    { id: 'doughback', kind: 'letgo', thing: 'dough', act: 'squash', right: 'stays', name: 'Let go: dough',
      ask: 'You squash a ball of play dough flat, then take your hand away. What happens to its shape?',
      says: 'It stays in its new shape! Dough does not change back to its old shape on its own.' },
    { id: 'pipeback', kind: 'letgo', thing: 'pipe', act: 'bend', right: 'stays', name: 'Let go: pipe cleaner',
      ask: 'You bend a pipe cleaner into a hook, then let go. What happens to its shape?',
      says: 'It stays in its new shape! The pipe cleaner keeps its hook until you bend it again.' },
    { id: 'pebble', kind: 'letgo', thing: 'pebble', act: 'squash', right: 'none', name: 'A pebble',
      ask: 'You try your hardest to squash, bend, twist and stretch a pebble. What happens to its shape?',
      says: 'Its shape does not change at all! Rock is a material whose shape cannot be changed by squashing, bending, twisting or stretching.' }
  ];
  var RUN = 3.4, HOLD = 2.4;

  var QS = [
    { id: 'squash', q: 'What do we do when we squash something?',
      opts: ['Press on it to make it flatter and thinner', 'Pull on both of its ends to make it much longer', 'Turn its two ends round lots of times'], right: 0,
      why: 'You squash something by squeezing or pressing on it, to make it flatter and thinner.' },
    { id: 'bend', q: 'What does it mean to bend something?',
      opts: ['Curve it so that it is not straight', 'Press on it to make it thinner and flatter', 'Pull it to make it longer'], right: 0,
      why: 'To bend something is to curve it so that it is not straight.' },
    { id: 'twist', q: 'How do you twist something?',
      opts: ['Hold each end and turn them opposite ways', 'Press down hard on the middle of it with one hand', 'Pull both ends away from each other'], right: 0,
      why: 'When you twist something, you hold each end and turn them in opposite directions.' },
    { id: 'stretchy', q: 'What does stretchy mean?',
      opts: ['It can be pulled to make it longer', 'It lets light pass through so you can see through it', 'It lets no water through'], right: 0,
      why: 'A stretchy material can be pulled to make it longer.' },
    { id: 'costume', q: 'Which of these should be made from a stretchy material?',
      opts: ['A swimming costume', 'The glass in a window', 'The legs of a wooden chair'], right: 0,
      why: 'A swimming costume should be stretchy. A window and a chair should keep their shape.' },
    { id: 'always', q: 'Does everything that changes shape go back to its old shape?',
      opts: ['No, some stay in their new shape', 'Yes, always, all on its own', 'Only things that are made of rock'], right: 0,
      why: 'Some materials, like elastic and thin rubber, go back. Others, like dough, stay in their new shape.' },
    { id: 'rock', q: 'Which of these cannot be changed by squashing, bending, twisting or stretching?',
      opts: ['A rock', 'A lump of play dough', 'A sheet of paper'], right: 0,
      why: 'Rock is a material whose shape cannot be changed by squashing, bending, twisting or stretching.' },
    { id: 'test', q: 'How can scientists find out which materials change shape?',
      opts: ['Try to squash, bend, twist and stretch them', 'Hold them up to the light and look through them', 'Drip a little water on them'], right: 0,
      why: 'Scientists test materials by trying to squash, bend, twist and stretch them.' }
  ];

  GG.SHAPECHANGE_FACTS = [
    'Some solid objects can change shape when you squash, bend, twist or stretch them.',
    'To squash something, you squeeze or press on it, making it flatter and thinner.',
    'To bend something is to curve it so that it is not straight.',
    'To twist something, you hold each end and turn them in opposite directions.',
    'To stretch something, you pull it to make it longer or change its shape. A swimming costume should be made from a stretchy material.',
    'Some materials, like elastic and thin rubber, go back to their old shape on their own. Others, like dough, stay in their new shape.',
    'The shape of some materials, like rock, cannot be changed by squashing, bending, twisting or stretching.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function puzzleOf(id) { for (var i = 0; i < PUZZLES.length; i++) if (PUZZLES[i].id === id) return PUZZLES[i]; return null; }
  function answersOf(P) { return P.kind === 'how' ? HOW : LETGO; }
  function nameOf(P, id) { var A = answersOf(P); for (var i = 0; i < A.length; i++) if (A[i].id === id) return A[i].name; return ''; }
  /* today's three: both kinds of puzzle */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('shapechange-order', PUZZLES.length) : PUZZLES.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = PUZZLES[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.kind === T.kind; })) continue;
      out.push(T);
    }
    return out;
  }

  var TOP = 330, MX = 300, MY = 236;
  /* her hands: a thick yellow arrow from a to b, grown as far as f */
  function arrow(c, a, b, f) {
    if (f <= 0) return;
    var x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f, ang = Math.atan2(b[1] - a[1], b[0] - a[0]), k;
    for (k = 0; k < 2; k++) {
      c.strokeStyle = k ? '#ffcf3a' : '#5a3a10'; c.lineWidth = k ? 6 : 10; c.lineCap = 'round';
      c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(x - Math.cos(ang) * 8, y - Math.sin(ang) * 8); c.stroke();
      c.fillStyle = k ? '#ffcf3a' : '#5a3a10'; var s = k ? 15 : 19;
      c.beginPath(); c.moveTo(x + Math.cos(ang) * (k ? 0 : 3), y + Math.sin(ang) * (k ? 0 : 3));
      c.lineTo(x + Math.cos(ang + 2.6) * s, y + Math.sin(ang + 2.6) * s); c.lineTo(x + Math.cos(ang - 2.6) * s, y + Math.sin(ang - 2.6) * s); c.closePath(); c.fill();
    }
    c.lineCap = 'butt';
  }
  /* a curved arrow round (x, y), for turning one end: dir 1 clockwise, -1 the other way */
  function turn(c, x, y, dir, f) {
    if (f <= 0) return;
    var a0 = -Math.PI * 0.75, span = Math.PI * 1.3 * f * dir, k, r = 38;
    for (k = 0; k < 2; k++) {
      c.strokeStyle = k ? '#ffcf3a' : '#5a3a10'; c.lineWidth = k ? 6 : 10; c.lineCap = 'round';
      c.beginPath(); c.arc(x, y, r, a0, a0 + span, dir < 0); c.stroke();
      var ae = a0 + span, ex = x + Math.cos(ae) * r, ey = y + Math.sin(ae) * r, tang = ae + dir * Math.PI / 2, s = k ? 14 : 18;
      c.fillStyle = k ? '#ffcf3a' : '#5a3a10';
      c.beginPath(); c.moveTo(ex + Math.cos(tang) * 8, ey + Math.sin(tang) * 8); c.lineTo(ex + Math.cos(tang + 2.6) * s, ey + Math.sin(tang + 2.6) * s); c.lineTo(ex + Math.cos(tang - 2.6) * s, ey + Math.sin(tang - 2.6) * s); c.closePath(); c.fill();
    }
    c.lineCap = 'butt';
  }
  function word(c, text, x, y) {
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(text).width + 16;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 13, w, 26);
    c.fillStyle = '#5a3a10'; c.fillText(text, x, y);
  }

  /* each thing, changed by d (0: as it was, 1: fully changed) */
  function thing(c, id, d) {
    var i, x, y;
    if (id === 'sponge') {
      var h = 80 * (1 - 0.5 * d), w = 150 * (1 + 0.12 * d), y0 = TOP - h;
      c.fillStyle = '#f2d24a'; c.fillRect(MX - w / 2, y0, w, h);
      c.fillStyle = '#3a9a5a'; c.fillRect(MX - w / 2, y0, w, Math.max(6, 16 * (1 - 0.4 * d)));
      c.fillStyle = 'rgba(180,140,30,0.5)';
      for (i = 0; i < 16; i++) ell(c, MX - w / 2 + 14 + (i * 37) % (w - 24), y0 + 26 + ((i * 23) % 50) * (h - 32) / 50, 4, 3 * (1 - 0.4 * d));
    } else if (id === 'dough') {
      var rx = 52 + 58 * d, ry = 46 - 30 * d;
      c.fillStyle = 'rgba(40,60,40,0.2)'; ell(c, MX, TOP - 2, rx + 6, 6);
      c.fillStyle = '#4a9ae0'; ell(c, MX, TOP - ry, rx, ry);
      c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, MX - rx * 0.35, TOP - ry * 1.4, rx * 0.3, ry * 0.25);
    } else if (id === 'pipe') {
      /* straight, then its right part curling round into a hook */
      var px = 170, py = 250, ang = 0, L = 260, n = 40;
      c.strokeStyle = '#a24ad0'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(px, py);
      var pts = [[px, py]];
      for (i = 1; i <= n; i++) { var t = i / n; ang = -d * Math.PI * Math.max(0, (t - 0.45) / 0.55) * 1.1; px += Math.cos(ang) * L / n; py += Math.sin(ang) * L / n; c.lineTo(px, py); pts.push([px, py]); }
      c.stroke(); c.lineCap = 'butt';
      c.strokeStyle = 'rgba(210,150,240,0.8)'; c.lineWidth = 1.5;
      for (i = 0; i < pts.length; i += 2) { c.beginPath(); c.moveTo(pts[i][0] - 5, pts[i][1] - 5); c.lineTo(pts[i][0] + 5, pts[i][1] + 5); c.stroke(); }
      return pts[pts.length - 1];
    } else if (id === 'ruler') {
      var bow = 90 * d;
      c.strokeStyle = 'rgba(80,150,230,0.85)'; c.lineWidth = 26; c.lineCap = 'butt';
      c.beginPath(); c.moveTo(160 + 20 * d, 260); c.quadraticCurveTo(MX, 260 - bow * 2, 440 - 20 * d, 260); c.stroke();
      c.strokeStyle = 'rgba(20,40,80,0.7)'; c.lineWidth = 1.5;
      for (i = 1; i < 14; i++) {
        var tt = i / 14, ax = 160 + 20 * d, bx = 440 - 20 * d, qx = (1 - tt) * (1 - tt) * ax + 2 * tt * (1 - tt) * MX + tt * tt * bx, qy = (1 - tt) * (1 - tt) * 260 + 2 * tt * (1 - tt) * (260 - bow * 2) + tt * tt * 260;
        c.beginPath(); c.moveTo(qx, qy - 12); c.lineTo(qx, qy - (i % 2 ? 4 : 0)); c.stroke();
      }
    } else if (id === 'sock') {
      /* the middle narrows and the stripes lean as it twists */
      var sx0 = 170, sx1 = 430;
      c.fillStyle = '#e86a5a';
      c.beginPath(); c.moveTo(sx0, 214); c.quadraticCurveTo(MX, 214 + 26 * d, sx1, 214); c.lineTo(sx1, 274); c.quadraticCurveTo(MX, 274 - 26 * d, sx0, 274); c.closePath(); c.fill();
      c.save(); c.beginPath(); c.moveTo(sx0, 214); c.quadraticCurveTo(MX, 214 + 26 * d, sx1, 214); c.lineTo(sx1, 274); c.quadraticCurveTo(MX, 274 - 26 * d, sx0, 274); c.closePath(); c.clip();
      c.strokeStyle = '#ffffff'; c.lineWidth = 7;
      for (i = 0; i < 9; i++) { x = sx0 + 16 + i * 30; var lean = 34 * d * Math.sin((x - sx0) / (sx1 - sx0) * Math.PI); c.beginPath(); c.moveTo(x - lean, 214); c.lineTo(x + lean, 274); c.stroke(); }
      c.restore();
      c.fillStyle = 'rgba(80,160,230,0.8)'; for (i = 0; i < 4; i++) ell(c, 250 + i * 34, 296 + ((i * 7) % 3) * 8 + 18 * d, 3, 5);
    } else if (id === 'strip') {
      /* a ribbon whose face turns along it */
      var n2 = 60, x0 = 150, x1 = 450;
      for (i = 0; i < n2; i++) {
        var u0 = i / n2, u1 = (i + 1) / n2, ph0 = d * TAU * u0, ph1 = d * TAU * u1;
        var w0 = 30 * Math.cos(ph0), w1 = 30 * Math.cos(ph1), xa = x0 + (x1 - x0) * u0, xb = x0 + (x1 - x0) * u1;
        c.fillStyle = Math.cos((ph0 + ph1) / 2) >= 0 ? '#fff8e0' : '#e0d4b0';
        c.beginPath(); c.moveTo(xa, 246 - w0); c.lineTo(xb, 246 - w1); c.lineTo(xb, 246 + w1); c.lineTo(xa, 246 + w0); c.closePath(); c.fill();
      }
      c.strokeStyle = 'rgba(120,100,60,0.6)'; c.lineWidth = 1.5; c.strokeRect(x0, 216, 0.1, 60); c.strokeRect(x1, 246 - 30 * Math.cos(d * TAU), 0.1, 60 * Math.cos(d * TAU));
    } else if (id === 'tie') {
      var trx = 46 + 92 * d, trY = 30 - 14 * d;
      c.strokeStyle = '#d84a8a'; c.lineWidth = 12; c.beginPath(); c.ellipse(MX, 246, trx, Math.max(6, trY), 0, 0, TAU); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 3; c.beginPath(); c.ellipse(MX, 246, trx, Math.max(6, trY), 0, Math.PI * 1.1, Math.PI * 1.6); c.stroke();
    } else if (id === 'glove') {
      /* a yellow rubber glove, its fingers longer as they are pulled */
      var fl = 52 * (1 + 0.9 * d);
      c.fillStyle = '#f2d24a';
      c.fillRect(MX - 58, 250, 116, 80);
      for (i = 0; i < 4; i++) { var fx = MX - 46 + i * 31, fw = 24 - (i === 3 ? 2 : 0); c.fillRect(fx - fw / 2 + (i === 1 || i === 2 ? 0 : 0), 250 - fl * (i === 1 || i === 2 ? 1 : 0.85), fw, fl * (i === 1 || i === 2 ? 1 : 0.85) + 4); ell(c, fx, 250 - fl * (i === 1 || i === 2 ? 1 : 0.85), fw / 2, fw / 2); }
      c.save(); c.translate(MX - 58, 286); c.rotate(-0.9); c.fillRect(-12, -40, 24, 44); ell(c, 0, -40, 12, 12); c.restore();
      c.fillStyle = '#e0bc30'; c.fillRect(MX - 62, 314, 124, 16);
      return 250 - fl;
    } else if (id === 'pebble') {
      c.fillStyle = 'rgba(40,60,40,0.2)'; ell(c, MX, TOP - 2, 86, 8);
      c.fillStyle = '#9a9a94'; ell(c, MX, TOP - 44, 84, 44);
      c.fillStyle = '#b4b4ae'; ell(c, MX - 24, TOP - 62, 34, 16, -0.2);
      c.fillStyle = 'rgba(70,70,66,0.4)'; ell(c, MX + 30, TOP - 30, 6, 4); ell(c, MX - 10, TOP - 22, 4, 3); ell(c, MX + 44, TOP - 58, 3, 2);
    }
    return null;
  }
  /* her hands at work on a thing, as arrows, with the name of what they do */
  function hands(c, P, g) {
    var t = P.thing, a = P.act;
    if (a === 'squash') {
      if (t === 'pebble') { arrow(c, [MX, 110], [MX, 176], g); arrow(c, [120, 290], [200, 290], g); arrow(c, [480, 290], [400, 290], g); turn(c, 130, 200, 1, g); return; }
      var top = t === 'sponge' ? TOP - 80 * (1 - 0.5 * g) : TOP - 2 * (46 - 30 * g);
      arrow(c, [MX, top - 90], [MX, top - 12], g);
      if (t === 'sponge') { arrow(c, [MX - 180, 290], [MX - 100, 290], g); arrow(c, [MX + 180, 290], [MX + 100, 290], g); }
    } else if (a === 'bend') {
      if (t === 'ruler') { arrow(c, [96, 250], [160, 254], g); arrow(c, [504, 250], [440, 254], g); }
      else { turn(c, 384, 196, -1, g); }
    } else if (a === 'twist') {
      if (t === 'sock') { turn(c, 150, 244, 1, g); turn(c, 450, 244, -1, g); }
      else { turn(c, 130, 246, 1, g); turn(c, 470, 246, -1, g); }
    } else if (a === 'stretch') {
      if (t === 'tie') { arrow(c, [MX - 60 - 70 * g, 246], [MX - 150 - 80 * g, 246], g); arrow(c, [MX + 60 + 70 * g, 246], [MX + 150 + 80 * g, 246], g); }
      else { var tip = 250 - 52 * (1 + 0.9 * g); arrow(c, [MX, tip - 6], [MX, tip - 70], g); arrow(c, [MX, 350], [MX, 392], g); }
    }
  }

  /* each puzzle at time f (0 to 1); show: it plays */
  function scene(c, P, f, show) {
    var i, d, g;
    c.fillStyle = '#e8f0e4'; c.fillRect(0, 0, CW, CH);
    c.fillStyle = '#dbe6d6'; for (i = 0; i < 7; i++) c.fillRect(0, 36 + i * 44, CW, 2);
    c.fillStyle = '#c49a68'; c.fillRect(0, TOP, CW, CH - TOP); c.fillStyle = '#a87c50'; c.fillRect(0, TOP, CW, 5);
    if (!show) { thing(c, P.thing, 0); c.fillStyle = '#e09a10'; c.font = '800 54px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 548, 120); return; }
    if (P.kind === 'how') {
      d = ease(f / 0.6); g = ease(f / 0.3);
      thing(c, P.thing, d); hands(c, P, g);
      if (f > 0.35) word(c, nameOf(P, P.right).toLowerCase(), 120, 120);
    } else {
      /* hands on, then off: back, stays or never changes */
      var on = f < 0.5, push = ease(f / 0.4);
      d = P.right === 'none' ? 0 : on ? push : P.right === 'back' ? 1 - ease((f - 0.55) / 0.25) : 1;
      thing(c, P.thing, d);
      if (on) { hands(c, P, push); word(c, P.thing === 'pebble' ? 'trying hard' : HOW.filter(function (H) { return H.id === P.act; })[0].name.toLowerCase(), 120, 120); }
      else word(c, 'let go', 120, 120);
    }
  }

  /* ------------------------------------------------------------------ */
  var SC = GG.ShapeChange = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, shapechange: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    PUZZLES: PUZZLES, HOW: HOW, LETGO: LETGO, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 72, -300, -1180, 4, true, 2); },
    labelOf: function () { return ['SQUASH', 'shape tray']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the shape tray' : 'Tap to look at today\u2019s shape tray';
    },

    /* ---------- in the world ---------- */
    /* a table with a tray on it: a blue ball of dough, a yellow sponge and a pink hair tie. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 34;
      cv.width = 52 * S; cv.height = 38 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        c.fillStyle = '#e8e0d0'; c.fillRect(-18, -16, 36, 3);
        c.fillStyle = '#4a9ae0'; ell(c, -10, -19, 5, 4);
        c.fillStyle = '#f2d24a'; c.fillRect(-2, -23, 9, 7); c.fillStyle = '#3a9a5a'; c.fillRect(-2, -23, 9, 2);
        c.strokeStyle = '#d84a8a'; c.lineWidth = 1.5; c.beginPath(); c.ellipse(13, -18, 3.5, 2, 0, 0, TAU); c.stroke();
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('sc-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var P = v.run || (v.stage === 'guess' ? this.nextPuzzle() : null), t = -1;
      if (!P && v.last) P = puzzleOf(v.last);
      if (!P) P = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === P.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got();
      c.save(); scene(c, P, f, t >= 0); c.restore();
      if (t >= RUN) {
        var ok = G[P.id] === P.right;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(300, 42, 290, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(nameOf(P, P.right) + (ok ? '  \u2713' : '  \u2717'), 445, 59, 280);
      }
      /* the three puzzles along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === P ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 10 : ox, 19, dn ? 160 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.right; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(SC, {
    key: 'shapechange', pre: 'sc', per: PER_DAY, order: order, qs: QS, facts: GG.SHAPECHANGE_FACTS, next: 'nextPuzzle',
    right: function (P) { return P.right; },
    choices: function (P) { return answersOf(P).map(function (A) { return { id: A.id, label: A.name, cls: P.kind === 'how' ? 'half' : 'wide' }; }); },
    ask: function (n, P) {
      return (n === 1 ? 'You can change the shape of some things by squashing, bending, twisting or stretching them. Some go back afterwards, and some do not. ' : '') +
        'Puzzle ' + n + ' of 3: ' + P.ask;
    },
    run: 'Watch the shape\u2026', more: 'And a question about changing shape:',
    rest: 'Those were today\u2019s three puzzles. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three puzzles for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the shape tray: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(SC, { key: 'shapechange', pre: 'sc', hint: 'Near here there is a shape tray. Squash, bend, twist or stretch?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
