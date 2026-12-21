/* Guin's Garden - v1.137: Push or pull?

   A table with a stand of picture cards about forces. Each day three cards
   come up, one at a time, each a different kind of force: a finger ringing
   a doorbell, a foot kicking a ball, a sledge pulled along by its rope, a
   zip pulled up, a ball caught, a magnet pulling a paperclip, an apple
   falling from its tree, and two lots of magnets pushing each other away.
   She says what kind of force it is: a push or a pull, and whether the
   things are touching or not. Then the card plays it.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Contact forces": a force is a push
     or a pull, and forces can make objects change speed, change direction
     or change shape; a push is a force that moves an object further away;
     a pull is a force that brings an object closer; contact forces act
     between two objects that are physically touching each other; pushing
     a car up a hill and kicking a ball are contact forces; kicks and
     throws are pushes and catches are pulls (a common misconception is
     that they are not pushes and pulls); taking part in a tug of war and
     using a zip to fasten a coat are pulls, ringing a doorbell and using a
     remote control are pushes; rowing a boat involves both pushing and
     pulling; pushing a wheelchair involves contact forces, and an apple
     falling off a tree and a magnet sticking to a fridge do not; friction
     slows moving objects down.
   - Oak, KS2 science, "Magnetic force at a distance": magnetic forces are
     forces caused by magnets; they are non-contact forces, and a magnet
     can act at a distance, so it does not have to be touching the object;
     a non-contact force is a force which occurs when objects are not
     touching each other; magnetic force can pull another object; a common
     misconception is that magnetic force is a contact force.
   - Oak, KS2 science, "Putting magnets together: attract or repel":
     magnets have two poles, north-seeking and south-seeking; opposite poles
     attract each other and like poles repel each other; to attract
     something is to make it move closer, and to repel something is to
     make it move further away.
   - Oak, KS3 science, "The different kinds of force": gravitational force
     pulls objects down towards the Earth's surface, and acts whether
     objects are touching the Earth's surface or not, so it is a
     non-contact force, like magnetic force; friction is a contact force
     that slows or prevents movement.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.pushpull = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'pushT', 'pullT',
   'pullF' or 'pushF'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the seed tray */
  var WAIT = 1965;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var WAYS = [
    { id: 'pushT', name: 'A push, touching' },
    { id: 'pullT', name: 'A pull, touching' },
    { id: 'pushF', name: 'A push, not touching' },
    { id: 'pullF', name: 'A pull, not touching' }
  ];
  var CARDS = [
    { id: 'bell', name: 'Doorbell', way: 'pushT',
      ask: 'A finger rings a doorbell. What kind of force is that?',
      says: 'A push, touching! The finger touches the button and pushes it in, further away from the finger.' },
    { id: 'kick', name: 'Kick', way: 'pushT',
      ask: 'A foot kicks a ball. What kind of force is that?',
      says: 'A push, touching! The foot touches the ball and pushes it away. Kicks and throws are pushes.' },
    { id: 'sledge', name: 'Sledge', way: 'pullT',
      ask: 'Hands hold a rope and bring a sledge along. What kind of force is that?',
      says: 'A pull, touching! The hands hold the rope, and the rope brings the sledge closer.' },
    { id: 'zip', name: 'Zip', way: 'pullT',
      ask: 'Fingers do up the zip on a coat. What kind of force is that?',
      says: 'A pull, touching! The fingers hold the zip and pull it up to fasten the coat.' },
    { id: 'catch', name: 'Catch', way: 'pullT',
      ask: 'Two hands catch a ball. What kind of force is that?',
      says: 'A pull, touching! Catches are pulls: the hands touch the ball and bring it in, closer.' },
    { id: 'clip', name: 'Paperclip', way: 'pullF',
      ask: 'A magnet near a paperclip, with a gap between them. What kind of force will it be?',
      says: 'A pull, not touching! Magnetic force is a non-contact force: the magnet pulls the paperclip from a distance.' },
    { id: 'apple', name: 'Apple', way: 'pullF',
      ask: 'An apple comes off its tree. What kind of force brings it down?',
      says: 'A pull, not touching! Gravity pulls the apple down towards the Earth, without anything touching it.' },
    { id: 'repel', name: 'Two magnets', way: 'pushF',
      ask: 'Two bar magnets, with their north poles facing. What kind of force will it be?',
      says: 'A push, not touching! Like poles repel, so the magnets push each other away without touching.' },
    { id: 'car', name: 'Magnet car', way: 'pushF',
      ask: 'A toy car with a magnet on it. A magnet comes near, with the same pole facing. What kind of force will it be?',
      says: 'A push, not touching! The like poles repel, so the car is pushed away before the magnets touch.' }
  ];
  /* the card plays for this long, then it holds */
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'push', q: 'What does a push do to an object?',
      opts: ['Moves it further away', 'Brings it closer to you', 'Always makes it stop moving'], right: 0,
      why: 'A push moves an object further away. A pull brings an object closer.' },
    { id: 'contact', q: 'When do contact forces act?',
      opts: ['When the objects are touching', 'Only when the objects are far apart', 'Only when there is a magnet nearby'], right: 0,
      why: 'Contact forces act between objects that are touching each other, like a foot and a ball.' },
    { id: 'non', q: 'Which of these is a non-contact force?',
      opts: ['Magnetic force', 'A foot kicking a football', 'Friction between two surfaces'], right: 0,
      why: 'A magnet can act at a distance, so it does not have to touch what it pulls.' },
    { id: 'gravity', q: 'Which force pulls things down towards the Earth?',
      opts: ['Gravity', 'Friction from the ground', 'Magnetic force from the soil'], right: 0,
      why: 'Gravity pulls things down towards the Earth, whether they are touching the ground or not.' },
    { id: 'like', q: 'What do the like poles of two magnets do?',
      opts: ['Repel, pushing each other away', 'Attract, pulling each other closer', 'Nothing, unless the two magnets touch'], right: 0,
      why: 'Like poles repel each other. Opposite poles attract each other.' },
    { id: 'catch', q: 'Is catching a ball a push or a pull?',
      opts: ['A pull', 'A push', 'It is not a force at all'], right: 0,
      why: 'Catches are pulls, and kicks and throws are pushes.' },
    { id: 'friction', q: 'What does friction do to a moving object?',
      opts: ['Slows it down', 'Speeds it up and up', 'Changes its colour'], right: 0,
      why: 'Friction is a contact force that slows moving things down.' },
    { id: 'both', q: 'Which of these takes both pushing and pulling?',
      opts: ['Rowing a boat', 'Closing a cupboard door', 'Opening the curtains in the morning'], right: 0,
      why: 'Rowing a boat takes both pushing and pulling.' }
  ];

  GG.PUSHPULL_FACTS = [
    'A force is a push or a pull. Forces can make things change speed, change direction or change shape.',
    'A push moves an object further away. A pull brings an object closer.',
    'Contact forces act between objects that are touching, like a foot kicking a ball or a finger ringing a doorbell.',
    'Kicks and throws are pushes, and catches are pulls.',
    'Non-contact forces act when objects are not touching. Magnetic force is one: a magnet can pull a paperclip from a distance.',
    'Gravity is a non-contact force too. It pulls things down towards the Earth, whether they are touching the ground or not.',
    'Opposite poles of two magnets attract each other. Like poles repel each other, and push each other away.',
    'Friction is a contact force that slows moving things down.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r); c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function wayOf(id) { for (var i = 0; i < WAYS.length; i++) if (WAYS[i].id === id) return WAYS[i]; return WAYS[0]; }
  /* today's three: three different kinds of force */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('pushpull-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var P = CARDS[o[i]];
      if (!out.some(function (U) { return U.way === P.way; })) out.push(P);
    }
    return out;
  }

  var SKIN = '#f0c8a0', SKIN2 = '#d8a880';
  /* a hand seen from the side, fingers pointing along +x, at x, y */
  function hand(c, x, y, ang, point) {
    c.save(); c.translate(x, y); c.rotate(ang || 0);
    c.fillStyle = '#5a8ac8'; c.fillRect(-90, -16, 56, 32);
    c.fillStyle = SKIN; rr(c, -38, -17, 40, 34, 12); c.fill();
    if (point) { rr(c, -2, -8, 34, 13, 6); c.fill(); c.fillStyle = SKIN2; ell(c, 8, 10, 12, 6); }
    else { c.fillStyle = SKIN2; for (var i = 0; i < 3; i++) ell(c, 0, -9 + i * 9, 8, 4); }
    c.restore();
  }
  function arrow(c, x0, y0, x1, y1, col) {
    var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
    if (L < 4) return;
    c.save(); c.translate(x0, y0); c.rotate(a);
    c.fillStyle = col || '#e05a2a';
    c.fillRect(0, -6, Math.max(0, L - 20), 12);
    c.beginPath(); c.moveTo(L, 0); c.lineTo(L - 24, -16); c.lineTo(L - 24, 16); c.closePath(); c.fill();
    c.restore();
  }
  function tag(c, x, y, s, col) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = Math.min(170, c.measureText(s).width + 16);
    c.fillStyle = 'rgba(255,255,255,0.92)'; rr(c, x - w / 2, y - 13, w, 26, 8); c.fill();
    c.fillStyle = col || '#3a3a28'; c.fillText(s, x, y, w - 8);
  }
  /* a bar magnet from x0 to x1 at y, red north half and blue south half */
  function bar(c, x0, y, w, northLeft) {
    var h = 34;
    c.fillStyle = northLeft ? '#d8463a' : '#3a6ad8'; c.fillRect(x0, y - h / 2, w / 2, h);
    c.fillStyle = northLeft ? '#3a6ad8' : '#d8463a'; c.fillRect(x0 + w / 2, y - h / 2, w / 2, h);
    c.fillStyle = '#ffffff'; c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(northLeft ? 'N' : 'S', x0 + 18, y + 1); c.fillText(northLeft ? 'S' : 'N', x0 + w - 18, y + 1);
  }
  function table(c) { c.fillStyle = '#c49a68'; c.fillRect(0, 300, CW, 22); c.fillStyle = '#a87c50'; c.fillRect(0, 322, CW, 78); }
  function gapMark(c, x0, x1, y) {
    if (x1 - x0 < 12) return;
    c.strokeStyle = '#3a3a28'; c.lineWidth = 2; c.setLineDash([5, 5]);
    c.beginPath(); c.moveTo(x0 + 4, y); c.lineTo(x1 - 4, y); c.stroke(); c.setLineDash([]);
  }

  /* each card at time f (0 before it plays, 1 at the end) */
  function scene(c, id, f, play, now) {
    var i, x, y;
    c.fillStyle = '#d8eef8'; c.fillRect(0, 0, CW, CH);
    if (id === 'bell') {
      c.fillStyle = '#b8a888'; c.fillRect(0, 0, CW, 400);
      c.fillStyle = '#7a4a2a'; c.fillRect(60, 40, 200, 360); c.fillStyle = '#d8b040'; ell(c, 230, 230, 8, 8);
      c.fillStyle = '#e8e0d0'; rr(c, 320, 160, 70, 90, 10); c.fill();
      var press = play ? clamp((f - 0.3) / 0.15, 0, 1) - clamp((f - 0.62) / 0.15, 0, 1) : 0;
      c.fillStyle = '#c8b8a0'; ell(c, 355, 205, 22, 22); c.fillStyle = '#f0e060'; ell(c, 355 - press * 4, 205, 16, 16);
      x = play ? 520 - 135 * ease(f / 0.4) + 60 * ease((f - 0.65) / 0.35) : 520;
      hand(c, x, 205, Math.PI, true);
      if (play && f > 0.45) {
        c.strokeStyle = 'rgba(60,60,40,0.6)'; c.lineWidth = 3;
        for (i = 0; i < 3; i++) { c.beginPath(); c.arc(355, 140, 14 + i * 12 + ((now / 30) % 12), Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
      }
      if (play && f > 0.3) { arrow(c, 470, 300, 380, 300); tag(c, 355, 270, 'touching', '#3e7a2a'); }
    } else if (id === 'kick') {
      c.fillStyle = '#9ac870'; c.fillRect(0, 300, CW, 100);
      var sw = play ? ease(f / 0.3) : 0, bx = play && f > 0.3 ? 262 + 240 * ease((f - 0.3) / 0.7) : 262, by = play && f > 0.3 ? 278 - 90 * Math.sin(Math.PI * clamp((f - 0.3) / 0.7, 0, 1)) : 278;
      /* someone standing on one leg, the other swinging through */
      c.fillStyle = '#3a5a8a'; c.fillRect(132, 170, 24, 128); c.fillStyle = '#e04a3a'; rr(c, 126, 286, 48, 16, 6); c.fill();
      c.fillStyle = '#e8b040'; rr(c, 122, 84, 58, 96, 14); c.fill();
      c.fillStyle = SKIN; ell(c, 151, 62, 24, 24); c.fillStyle = '#5a3a1a'; ell(c, 151, 48, 24, 13);
      c.save(); c.translate(160, 176); c.rotate(0.8 - sw * 1.25);
      c.fillStyle = '#3a5a8a'; c.fillRect(-12, 0, 24, 112);
      c.fillStyle = '#e04a3a'; rr(c, -14, 102, 50, 18, 7); c.fill(); c.restore();
      c.fillStyle = '#ffffff'; ell(c, bx, by, 22, 22); c.fillStyle = '#2a2a2a'; ell(c, bx - 4, by - 3, 7, 7); ell(c, bx + 10, by + 8, 4, 4);
      if (play && f > 0.25) { var ax = Math.min(bx, 440); arrow(c, ax + 30, by - 40, ax + 110, by - 40); }
      if (play && f > 0.25 && f < 0.6) tag(c, 250, 230, 'touching', '#3e7a2a');
    } else if (id === 'sledge') {
      c.fillStyle = '#eef4fa'; c.fillRect(0, 290, CW, 110);
      var sx = play ? 470 - 200 * ease(f) : 470;
      hand(c, 110, 250, 0, false); hand(c, 150, 262, 0, false);
      c.strokeStyle = '#8a5a2a'; c.lineWidth = 4; c.beginPath(); c.moveTo(150, 262); c.quadraticCurveTo((150 + sx) / 2, 282, sx, 290); c.stroke();
      c.fillStyle = '#c0442a'; c.fillRect(sx, 270, 110, 22); c.fillStyle = '#7a7a8a'; c.fillRect(sx - 6, 296, 126, 6);
      c.strokeStyle = '#7a7a8a'; c.lineWidth = 4; c.beginPath(); c.moveTo(sx - 6, 299); c.quadraticCurveTo(sx - 18, 296, sx - 14, 284); c.stroke();
      if (play) { arrow(c, sx + 140, 240, sx + 50, 240); tag(c, 150, 220, 'touching', '#3e7a2a'); }
    } else if (id === 'zip') {
      c.fillStyle = '#d8e8f0'; c.fillRect(0, 0, CW, 400);
      c.fillStyle = '#e07a2a'; rr(c, 180, 40, 240, 380, 30); c.fill();
      var zy = play ? 330 - 200 * ease(f) : 330;
      /* above the slider the coat is still open, showing the jumper under it */
      c.fillStyle = '#5a9ad0'; c.beginPath(); c.moveTo(300, zy); c.lineTo(250, 40); c.lineTo(350, 40); c.closePath(); c.fill();
      c.strokeStyle = '#8a8a8a'; c.lineWidth = 6; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(300, zy); c.lineTo(300, 400); c.stroke();
      c.beginPath(); c.moveTo(300, zy); c.lineTo(254, 40); c.moveTo(300, zy); c.lineTo(346, 40); c.stroke(); c.setLineDash([]);
      c.fillStyle = '#9a9aa8'; rr(c, 288, zy - 6, 24, 30, 5); c.fill();
      hand(c, 296, zy + 34, -Math.PI / 2, false);
      if (play) { arrow(c, 360, zy + 60, 360, zy - 30); tag(c, 470, zy + 10, 'touching', '#3e7a2a'); }
    } else if (id === 'catch') {
      c.fillStyle = '#d8eef8'; c.fillRect(0, 0, CW, 400); c.fillStyle = '#9ac870'; c.fillRect(0, 330, CW, 70);
      var g = play ? clamp(f / 0.6, 0, 1) : 0, pull = play && f > 0.6 ? ease((f - 0.6) / 0.4) : 0, hx = 200 - 40 * pull;
      x = 540 - (540 - (hx + 26)) * g; y = 110 + 100 * g - 70 * Math.sin(Math.PI * g);
      if (!play) { x = 540; y = 110; }
      hand(c, hx, 188, 0.2, false); hand(c, hx, 232, -0.2, false);
      c.fillStyle = '#f0c020'; ell(c, x, y, 22, 22); c.strokeStyle = '#c09010'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 22, -1, 1); c.stroke();
      if (play && f < 0.6) { c.strokeStyle = 'rgba(60,60,40,0.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 30, y - 6); c.lineTo(x + 60, y - 14); c.moveTo(x + 30, y + 6); c.lineTo(x + 60, y + 2); c.stroke(); }
      if (play && f > 0.6) { arrow(c, hx + 150, 140, hx + 70, 140); tag(c, hx + 20, 290, 'touching', '#3e7a2a'); }
    } else if (id === 'clip') {
      c.fillStyle = '#e8e4d8'; c.fillRect(0, 0, CW, 400); table(c);
      c.fillStyle = '#d8463a'; c.beginPath(); c.arc(170, 262, 40, Math.PI / 2, Math.PI * 1.5); c.lineTo(230, 222); c.lineTo(230, 242); c.lineTo(170, 242); c.arc(170, 262, 20, Math.PI * 1.5, Math.PI / 2, true); c.lineTo(230, 282); c.lineTo(230, 302); c.lineTo(170, 302); c.closePath(); c.fill();
      c.fillStyle = '#c0c0c8'; c.fillRect(230, 222, 14, 20); c.fillRect(230, 282, 14, 20);
      var cx = play ? 430 - 176 * Math.pow(clamp(f / 0.8, 0, 1), 2.2) : 430;
      c.strokeStyle = '#8a8aa0'; c.lineWidth = 3; rr(c, cx, 278, 50, 18, 8); c.stroke(); rr(c, cx + 6, 282, 34, 10, 5); c.stroke();
      gapMark(c, 244, cx, 262);
      if (play) { arrow(c, cx + 110, 240, cx + 30, 240); if (cx - 244 > 60) tag(c, (244 + cx) / 2, 330, 'not touching', '#7a3a8a'); }
    } else if (id === 'apple') {
      c.fillStyle = '#d8eef8'; c.fillRect(0, 0, CW, 400); c.fillStyle = '#9ac870'; c.fillRect(0, 330, CW, 70);
      c.fillStyle = '#7a5a38'; c.fillRect(70, 90, 30, 240); c.fillRect(90, 100, 230, 14);
      c.fillStyle = '#5a9a40'; ell(c, 140, 70, 110, 60); ell(c, 260, 92, 80, 34);
      var ay = play ? 130 + 182 * Math.pow(clamp(f / 0.7, 0, 1), 2) : 130;
      c.fillStyle = '#d83a2a'; ell(c, 300, ay, 18, 17); c.fillStyle = '#5a3a1a'; c.fillRect(298, ay - 24, 4, 9);
      if (play) { arrow(c, 380, ay - 50, 380, ay + 30); tag(c, 470, 200, 'gravity, not touching', '#7a3a8a'); }
    } else if (id === 'repel') {
      c.fillStyle = '#e8e4d8'; c.fillRect(0, 0, CW, 400); table(c);
      bar(c, 90, 280, 150, false);
      var mx = play ? 252 + 200 * ease(f / 0.7) : 252;
      bar(c, mx, 280, 150, true);
      gapMark(c, 240, mx, 240);
      if (play) { arrow(c, mx + 40, 220, mx + 120, 220); tag(c, 300, 340, 'not touching', '#7a3a8a'); }
    } else if (id === 'car') {
      c.fillStyle = '#e8e4d8'; c.fillRect(0, 0, CW, 400); table(c);
      var hx = play ? 150 + 60 * ease(f / 0.3) : 150, kx = play && f > 0.25 ? 300 + 150 * ease((f - 0.25) / 0.75) : 300;
      hand(c, hx - 80, 262, 0, false); bar(c, hx - 60, 262, 110, false);
      c.fillStyle = '#3a8ac0'; rr(c, kx, 240, 130, 44, 10); c.fill(); c.fillStyle = '#a8d8f0'; rr(c, kx + 30, 222, 70, 26, 8); c.fill();
      c.fillStyle = '#2a2a2a'; ell(c, kx + 28, 290, 13, 13); ell(c, kx + 102, 290, 13, 13);
      c.fillStyle = '#d8463a'; c.fillRect(kx - 10, 248, 14, 28); c.fillStyle = '#ffffff'; c.font = '800 12px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('N', kx - 3, 262);
      gapMark(c, hx + 50, kx - 10, 230);
      if (play && f > 0.25) { arrow(c, kx + 60, 196, kx + 140, 196); tag(c, 300, 340, 'not touching', '#7a3a8a'); }
    }
  }

  /* ------------------------------------------------------------------ */
  var PU = GG.PushPull = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, pushpull: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, WAYS: WAYS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 64, -1180, 300, 4, true, 2); },
    labelOf: function () { return ['FORCE', 'force cards']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the force cards' : 'Tap to look at today\u2019s force cards';
    },

    /* ---------- in the world ---------- */
    /* a table with a stand of cards and a red and blue magnet, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 46;
      cv.width = 52 * S; cv.height = 50 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        c.fillStyle = '#8a6440'; c.fillRect(-17, -34, 2, 20);
        c.fillStyle = '#f4ead8'; c.fillRect(-21, -38, 22, 16);
        c.fillStyle = '#e05a2a'; c.fillRect(-18, -31, 11, 3); c.beginPath(); c.moveTo(-4, -29.5); c.lineTo(-8, -33); c.lineTo(-8, -26); c.closePath(); c.fill();
        c.fillStyle = '#d8463a'; c.fillRect(4, -18, 7, 4); c.fillStyle = '#3a6ad8'; c.fillRect(11, -18, 7, 4);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('fp-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      var P = v.run || (v.stage === 'guess' ? this.nextCard() : null), t = -1;
      if (!P && v.last) P = cardOf(v.last);
      if (!P) P = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === P.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got();
      c.save(); scene(c, P.id, f, t >= 0, now); c.restore();
      if (t >= RUN) {
        var ok = G[P.id] === P.way;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(170, 360, 260, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 19px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(wayOf(P.way).name + (ok ? '  \u2713' : '  \u2717'), 300, 377, 250);
      }
      /* the three cards along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === P ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 10 : ox, 19, dn ? 160 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.way; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.15)'; c.fillRect(0, 0, CW, CH); }
    }
  };
  GG.pickTable(PU, {
    key: 'pushpull', pre: 'fp', per: PER_DAY, order: order, qs: QS, facts: GG.PUSHPULL_FACTS, next: 'nextCard',
    right: function (P) { return P.way; },
    choices: function () { return WAYS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, P) {
      return (n === 1 ? 'A force is a push or a pull. Some forces need the things to touch, and some do not. ' : '') +
        'Card ' + n + ' of 3: ' + P.ask;
    },
    run: 'Watch the card\u2026', more: 'And a question about forces:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the force cards: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(PU, { key: 'pushpull', pre: 'fp', hint: 'Near here there are some force cards. Is each one a push or a pull, and are the things touching?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
