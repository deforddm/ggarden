/* Guin's Garden - v1.292: Convex lens, concave lens or flat glass?

   A lens board: on the left of the card, something with glass that light
   goes through, like a magnifying glass over a ladybird, glasses for
   someone who cannot see far away, a window pane or a box that light
   beams go into side by side and come out of meeting at a point; on the
   right, a dark board where three beams of light come in from the left,
   go through a lens and come out. Each day three cards come up, one at a
   time, out of twelve, and she says whether it is a convex lens (thicker
   in the middle, bringing light together), a concave lens (thicker at the
   edges, spreading light out) or flat glass (the light comes out going
   the same way it went in). Then that lens slides in and its beams light
   up in gold. It goes with the mirror board (v1.221, flat, concave or
   convex mirror), the light path board (v1.210, reflect, refract or
   absorb) and the telescope board (v1.242), which use lenses but never
   say which kind.
   Every fact was checked (December 2026):
   - OpenStax, Physics, 16.3 "Lenses": the law of refraction explains how
     lenses form images; lenses are used in magnifying glasses,
     eyeglasses, cameras, microscopes and telescopes; a converging
     (convex) lens is thicker near the centre, and rays that enter it
     parallel to its axis cross at one point, its focal point; the
     magnifying glass is a convex lens; a diverging (concave) lens is
     thicker near the edges, and parallel rays come out as if from one
     point; the image in a diverging lens is upright and smaller;
     nearsightedness (close things in focus, far things not) is corrected
     with a diverging lens, farsightedness (far things in focus, close
     things not) with a converging lens; the lens of the eye changes its
     shape for near and far, while a camera moves its lens.
   - University of Colorado Boulder, Physics Undergraduate Labs, "Blackboard
     optics: refraction at flat surfaces": through a glass block with
     parallel sides, the emerging ray is parallel to the incident ray but
     shifted to one side.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.lenses = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,26,40,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6615;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'vex', name: 'Convex lens', short: 'Convex', secret: 'Brings light together' },
    { id: 'cave', name: 'Concave lens', short: 'Concave', secret: 'Spreads light out' },
    { id: 'flat', name: 'Flat glass', short: 'Flat glass', secret: 'Light goes straight on' }
  ];
  var CARDS = [
    { id: 'glass', k: 'vex', name: 'Over a ladybird', ask: 'A round glass on a handle that makes a ladybird look big.',
      says: 'Convex lens! A magnifying glass is a convex lens.' },
    { id: 'far', k: 'vex', name: 'For long sight', ask: 'Glasses for someone who sees far things clearly, but not things close up.',
      says: 'Convex lens! A convex lens in front of the eye helps people who cannot see close things clearly.' },
    { id: 'meet', k: 'vex', name: 'Rays meet at a point', ask: 'Beams of light go into it side by side, and cross at one point behind it.',
      says: 'Convex lens! A convex lens brings beams together at one point, called its focal point.' },
    { id: 'thick', k: 'vex', name: 'Thick in the middle', ask: 'A clear lens that bulges out, thicker in the middle than at its edges.',
      says: 'Convex lens! A convex lens is thicker in the middle.' },
    { id: 'short', k: 'cave', name: 'For short sight', ask: 'Glasses for someone who sees close things clearly, but not things far away.',
      says: 'Concave lens! A concave lens in front of the eye helps people who cannot see far things clearly.' },
    { id: 'thin', k: 'cave', name: 'Thin in the middle', ask: 'A clear lens that dips in, thicker at its edges than in the middle.',
      says: 'Concave lens! A concave lens is thicker at its edges.' },
    { id: 'fan', k: 'cave', name: 'Rays fan out', ask: 'Beams of light go into it side by side, and come out spreading apart.',
      says: 'Concave lens! A concave lens spreads beams out, as if they came from one point.' },
    { id: 'small', k: 'cave', name: 'Things look smaller', ask: 'Look at a flower through it, and the flower looks smaller and the right way up.',
      says: 'Concave lens! Through a concave lens, things look smaller and the right way up.' },
    { id: 'pane', k: 'flat', name: 'A window pane', ask: 'The glass in a window, flat on both sides.',
      says: 'Flat glass! Light comes out of a window pane going the same way it went in.' },
    { id: 'block', k: 'flat', name: 'A glass block', ask: 'A thick block of glass with flat sides. A beam comes out going the same way, just shifted.',
      says: 'Flat glass! A beam through a flat-sided block comes out going the same way, a little to one side.' },
    { id: 'frame', k: 'flat', name: 'In front of a photo', ask: 'The glass at the front of a picture frame, flat on both sides.',
      says: 'Flat glass! Its sides are flat, so light goes through it and on the same way.' },
    { id: 'sides', k: 'flat', name: 'Both sides alike', ask: 'Its two sides are flat and run side by side, neither bulging nor dipping.',
      says: 'Flat glass! With flat sides that run side by side, it neither brings light together nor spreads it out.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'magnify', q: 'Which kind of lens is a magnifying glass?',
      opts: ['A concave lens', 'A convex lens', 'A flat glass'], right: 1,
      why: 'A magnifying glass is a convex lens, thicker in the middle.' },
    { id: 'near', q: 'Which lens helps someone who cannot see far things clearly?',
      opts: ['A concave lens', 'A convex lens', 'A flat piece of glass'], right: 0,
      why: 'A concave lens in front of the eye helps people who cannot see far things clearly.' },
    { id: 'thick', q: 'Where is a convex lens thickest?',
      opts: ['At its edges', 'In the middle', 'It is the same all over'], right: 1,
      why: 'A convex lens is thicker in the middle. A concave lens is thicker at its edges.' },
    { id: 'eye', q: 'What does the lens in your eye do to see near and far?',
      opts: ['Changes its shape', 'Turns round', 'Changes colour'], right: 0,
      why: 'The lens in your eye changes its shape to bring near and far things into focus.' },
    { id: 'small', q: 'Through a concave lens, how do things look?',
      opts: ['Bigger and upside down', 'Smaller and the right way up', 'Exactly the same'], right: 1,
      why: 'Through a concave lens, things look smaller and the right way up.' },
    { id: 'block', q: 'How does a beam come out of a glass block with flat sides?',
      opts: ['Going the same way it went in', 'Spread out wide', 'It never comes out'], right: 0,
      why: 'It comes out going the same way it went in, just shifted a little to one side.' },
    { id: 'focal', q: 'What is the point where beams meet behind a convex lens called?',
      opts: ['The focal point', 'The pupil', 'The prism'], right: 0,
      why: 'Beams that go into a convex lens side by side meet at its focal point.' },
    { id: 'camera', q: 'How does a camera bring near and far things into focus?',
      opts: ['It changes colour', 'It moves its lens', 'It gets hotter'], right: 1,
      why: 'A camera moves its lens to focus, while the lens in your eye changes its shape.' }
  ];
  GG.LENS_FACTS = [
    'A convex lens is thicker in the middle. Beams that go into it side by side meet at one point, its focal point.',
    'A concave lens is thicker at its edges. It spreads beams of light out.',
    'A magnifying glass is a convex lens.',
    'Through a concave lens, things look smaller and the right way up.',
    'Concave lenses in glasses help people who cannot see far things clearly. Convex lenses help people who cannot see close things clearly.',
    'The lens in your eye changes its shape to focus on near and far things. A camera moves its lens instead.',
    'A beam goes through a glass block with flat sides and comes out going the same way, just shifted a little.',
    'Lenses bend light as it goes into the glass and out again. Magnifying glasses, glasses, cameras, microscopes and telescopes all use them.'
  ];

  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  /* a lens seen edge on, centred at (x, y), h tall: k is 'vex', 'cave' or
     'flat'; o = { fill, edge } */
  function lensPath(c, k, x, y, h, t) {
    var hw = h / 2, e = t || h * 0.12;
    c.beginPath();
    if (k === 'vex') { c.moveTo(x, y - hw); c.quadraticCurveTo(x + e * 2, y, x, y + hw); c.quadraticCurveTo(x - e * 2, y, x, y - hw); }
    else if (k === 'cave') { c.moveTo(x - e, y - hw); c.lineTo(x + e, y - hw); c.quadraticCurveTo(x - e * 0.2, y, x + e, y + hw); c.lineTo(x - e, y + hw); c.quadraticCurveTo(x + e * 0.2, y, x - e, y - hw); }
    else { c.rect(x - e * 0.6, y - hw, e * 1.2, h); }
    c.closePath();
  }
  function lens(c, k, x, y, h, fill, edge, t) {
    lensPath(c, k, x, y, h, t);
    c.fillStyle = fill; c.fill();
    if (edge) { nib(c, edge, 1.6); c.stroke(); }
  }
  function glasses(c, x, y, s, col) {
    nib(c, col || '#2a2a34', 3 * s);
    c.beginPath(); c.arc(x - 26 * s, y, 20 * s, 0, TAU); c.stroke();
    c.beginPath(); c.arc(x + 26 * s, y, 20 * s, 0, TAU); c.stroke();
    c.beginPath(); c.moveTo(x - 7 * s, y - 3 * s); c.quadraticCurveTo(x, y - 9 * s, x + 7 * s, y - 3 * s); c.stroke();
    c.fillStyle = 'rgba(200,230,255,0.25)'; circ(c, x - 26 * s, y, 18 * s); circ(c, x + 26 * s, y, 18 * s);
  }
  function ladybird(c, x, y, r) {
    c.fillStyle = '#1a1a1a'; circ(c, x, y - r * 0.85, r * 0.45);
    c.fillStyle = '#d8281e'; circ(c, x, y, r);
    nib(c, '#1a1a1a', Math.max(1, r * 0.08)); sline(c, x, y - r, x, y + r);
    c.fillStyle = '#1a1a1a'; circ(c, x - r * 0.45, y - r * 0.2, r * 0.2); circ(c, x + r * 0.45, y - r * 0.2, r * 0.2); circ(c, x - r * 0.4, y + r * 0.45, r * 0.17); circ(c, x + r * 0.4, y + r * 0.45, r * 0.17);
  }
  function flower(c, x, y, r) {
    nib(c, '#3a8a2a', Math.max(1.5, r * 0.18)); sline(c, x, y, x, y + r * 3);
    c.fillStyle = '#f070a8'; for (var a = 0; a < 6; a++) { var q = a * TAU / 6; circ(c, x + Math.cos(q) * r * 0.75, y + Math.sin(q) * r * 0.75, r * 0.55); }
    c.fillStyle = '#ffd84a'; circ(c, x, y, r * 0.45);
  }
  function beams(c, col, w, pts) {
    nib(c, col, w);
    for (var i = 0; i < pts.length; i++) { c.beginPath(); c.moveTo(pts[i][0], pts[i][1]); for (var j = 2; j < pts[i].length; j += 2) c.lineTo(pts[i][j], pts[i][j + 1]); c.stroke(); }
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, x, y;
    if (id === 'glass') {
      rect(c, '#cfe4b8', 18, 54, 184, 248);
      c.fillStyle = '#5a9a3a'; ell(c, 110, 210, 90, 46, -0.3);
      ladybird(c, 150, 244, 7);
      nib(c, '#7a4a24', 12); sline(c, 132, 196, 182, 268);
      c.fillStyle = '#d8ecf8'; circ(c, 96, 150, 54);
      c.save(); c.beginPath(); c.arc(96, 150, 52, 0, TAU); c.clip();
      c.fillStyle = '#5a9a3a'; ell(c, 96, 190, 110, 60, -0.3); ladybird(c, 100, 150, 26);
      c.restore();
      nib(c, '#3a3a44', 7); c.beginPath(); c.arc(96, 150, 54, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.4)'; ell(c, 76, 124, 16, 8, -0.6);
    } else if (id === 'far' || id === 'short') {
      rect(c, '#e8e0d0', 18, 54, 184, 248);
      if (id === 'far') {
        rect(c, '#b08a5a', 18, 230, 184, 72);
        c.fillStyle = '#fbfaf4'; c.beginPath(); c.moveTo(30, 250); c.lineTo(108, 238); c.lineTo(108, 290); c.lineTo(30, 300); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(112, 238); c.lineTo(190, 250); c.lineTo(190, 300); c.lineTo(112, 290); c.closePath(); c.fill();
        c.globalAlpha = 0.35; nib(c, '#5a5a66', 4);
        for (i = 0; i < 4; i++) { sline(c, 38, 256 + i * 10, 100, 246 + i * 10); sline(c, 120, 246 + i * 10, 182, 256 + i * 10); }
        c.globalAlpha = 1;
        rect(c, '#c8b898', 18, 54, 184, 18);
        glasses(c, 110, 200, 1);
      } else {
        rect(c, '#bcd8ec', 18, 54, 184, 150); rect(c, '#8ab868', 18, 196, 184, 106);
        c.globalAlpha = 0.45;
        c.fillStyle = '#6a4a2a'; c.fillRect(140, 112, 8, 60); c.fillStyle = '#3a7a2a'; circ(c, 144, 104, 26); circ(c, 128, 118, 16); circ(c, 160, 118, 16);
        c.globalAlpha = 1;
        c.fillStyle = '#fbfaf4'; c.fillRect(40, 236, 70, 52); nib(c, '#5a5a66', 2.5); for (i = 0; i < 4; i++) sline(c, 48, 248 + i * 10, 100, 248 + i * 10);
        glasses(c, 110, 178, 1);
      }
    } else if (id === 'meet' || id === 'fan') {
      rect(c, '#1e2234', 18, 54, 184, 248);
      c.fillStyle = '#a8784a'; c.fillRect(84, 126, 52, 92); nib(c, '#7a5230', 2); c.strokeRect(84, 126, 52, 92);
      nib(c, '#7a5230', 1.5); sline(c, 84, 150, 136, 150);
      beams(c, '#ffe27a', 4, [[18, 146, 84, 146], [18, 172, 84, 172], [18, 198, 84, 198]]);
      if (id === 'meet') { beams(c, '#ffe27a', 4, [[136, 158, 172, 172, 202, 184], [136, 172, 202, 172], [136, 186, 172, 172, 202, 160]]); c.fillStyle = '#fff8d0'; circ(c, 172, 172, 6); }
      else beams(c, '#ffe27a', 4, [[136, 150, 202, 112], [136, 172, 202, 172], [136, 194, 202, 232]]);
    } else if (id === 'thick' || id === 'thin' || id === 'sides') {
      rect(c, '#dfe8f0', 18, 54, 184, 248);
      rect(c, '#b8a080', 18, 262, 184, 40);
      var k = id === 'thick' ? 'vex' : id === 'thin' ? 'cave' : 'flat';
      lens(c, k, 110, 166, 180, 'rgba(150,200,240,0.6)', '#5a8ab0', 22);
      c.fillStyle = 'rgba(255,255,255,0.55)'; ell(c, 104, 110, 4, 22);
      c.fillStyle = '#7a6a5a'; c.fillRect(96, 254, 28, 10);
    } else if (id === 'small') {
      rect(c, '#d8ecd0', 18, 54, 184, 248);
      flower(c, 60, 132, 22); flower(c, 166, 132, 22);
      c.fillStyle = '#eef6ff'; circ(c, 110, 196, 52);
      c.save(); c.beginPath(); c.arc(110, 196, 50, 0, TAU); c.clip();
      rect(c, '#d8ecd0', 58, 144, 104, 104); flower(c, 110, 186, 11);
      c.restore();
      nib(c, '#3a3a44', 6); c.beginPath(); c.arc(110, 196, 52, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.45)'; ell(c, 90, 168, 14, 7, -0.6);
    } else if (id === 'pane') {
      rect(c, '#efe6d8', 18, 54, 184, 248);
      rect(c, '#bcdcf0', 40, 78, 140, 180); rect(c, '#7ab858', 40, 196, 140, 62);
      c.fillStyle = '#ffe27a'; circ(c, 150, 106, 14);
      c.fillStyle = '#3a8a3a'; circ(c, 80, 180, 22); c.fillStyle = '#6a4a2a'; c.fillRect(77, 196, 6, 22);
      nib(c, '#f8f4ec', 8); c.strokeRect(40, 78, 140, 180); sline(c, 110, 78, 110, 258); sline(c, 40, 168, 180, 168);
      nib(c, 'rgba(255,255,255,0.6)', 3); sline(c, 56, 150, 78, 96); sline(c, 126, 240, 146, 186);
      rect(c, '#d8ccb8', 30, 258, 160, 12);
    } else if (id === 'block') {
      rect(c, '#1e2234', 18, 54, 184, 248);
      c.fillStyle = 'rgba(160,210,250,0.35)'; c.fillRect(70, 96, 80, 170); nib(c, '#a8d4f4', 2); c.strokeRect(70, 96, 80, 170);
      beams(c, '#ffe27a', 4, [[18, 120, 70, 156, 150, 196, 202, 232]]);
      nib(c, 'rgba(255,226,122,0.35)', 2); c.setLineDash([5, 5]); sline(c, 150, 211, 202, 247); c.setLineDash([]);
    } else if (id === 'frame') {
      rect(c, '#e8d8c4', 18, 54, 184, 248);
      rect(c, '#8a5a32', 36, 80, 148, 180); rect(c, '#fbfaf4', 50, 94, 120, 152);
      rect(c, '#bcdcf0', 60, 104, 100, 90); rect(c, '#7ab858', 60, 194, 100, 42);
      c.fillStyle = '#d8402a'; c.fillRect(86, 160, 40, 34); c.beginPath(); c.moveTo(80, 162); c.lineTo(106, 136); c.lineTo(132, 162); c.closePath(); c.fill();
      c.fillStyle = '#ffe27a'; circ(c, 140, 124, 10);
      nib(c, 'rgba(255,255,255,0.7)', 4); sline(c, 64, 186, 96, 108); nib(c, 'rgba(255,255,255,0.5)', 2.5); sline(c, 80, 230, 120, 130);
    }
    c.restore();
  }

  /* ---------- the board on the right: three beams through a lens ---------- */
  var BG = '#161a2a';
  var IX = { vex: 252, cave: 308, flat: 364 }, IY = 86;
  var SX = 218, SY = 136, SW = 180, SH = 136, LX = 302, LY = 204, YS = [180, 204, 228];
  function sign(c, k, x, y, col) {
    lens(c, k, x, y, 26, col || 'rgba(170,210,245,0.75)', null, k === 'vex' ? 5 : k === 'cave' ? 6 : 5);
  }
  /* where each beam goes after the lens, as far as f (0 to 1) of the way */
  function outPath(k, i, f) {
    var y0 = YS[i], x1 = LX + 8 + (SX + SW - 4 - LX - 8) * f, dy = (y0 - LY);
    if (k === 'vex') return [LX + 8, y0, x1, y0 - dy * (x1 - LX - 8) / 44];
    if (k === 'cave') return [LX + 8, y0, x1, y0 + dy * (x1 - LX - 8) / 50];
    return [LX + 8, y0, x1, y0];
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-lenses', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#1e2336'; e2.fillRect(SX, SY, SW, SH);
      nib(e2, 'rgba(200,210,240,0.25)', 1); e2.setLineDash([4, 5]); sline(e2, SX + 6, LY, SX + SW - 6, LY); e2.setLineDash([]);
      beams(e2, 'rgba(255,226,122,0.35)', 3, YS.map(function (y) { return [SX + 4, y, LX - 8, y]; }));
      e2.fillStyle = 'rgba(160,170,200,0.35)'; e2.fillRect(LX - 10, LY - 52, 20, 104);
      e2.font = '800 22px Nunito, sans-serif'; e2.textAlign = 'center'; e2.textBaseline = 'middle'; e2.fillStyle = 'rgba(230,236,255,0.6)'; e2.fillText('?', LX, LY + 1);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.35, 0, 1)), f = ease(clamp((e - 0.35) / 0.4, 0, 1)), d = clamp((e - 0.6) / 0.25, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = g;
    c.fillStyle = '#1e2336'; c.fillRect(LX - 12, LY - 54, 24, 108);
    lens(c, k, LX, LY, 100, 'rgba(160,210,250,0.75)', '#d8ecff', k === 'vex' ? 14 : k === 'cave' ? 10 : 8);
    if (f > 0) {
      c.globalAlpha = 1;
      beams(c, GOLD, 3, YS.map(function (y) { return [SX + 4, y, LX - 8, y]; }));
      beams(c, GOLD, 3, [0, 1, 2].map(function (i) { return outPath(k, i, f); }));
      if (k === 'vex' && f > 0.5) { c.globalAlpha = (f - 0.5) * 2; c.fillStyle = '#fff8d0'; circ(c, LX + 52, LY, 4 + Math.sin(t * 5)); }
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef0ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { vex: 'brings light together', cave: 'spreads light out', flat: 'light goes straight on' };

  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var SET = GG.Lenses = GG.dr.kit('lenses', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'lenses', pre: 'lz', per: PER_DAY, order: order, qs: QS, facts: GG.LENS_FACTS, next: 'nextCard',
    intro: 'A convex lens is thicker in the middle and brings beams of light together. A concave lens is thicker at its edges and spreads them out. Flat glass lets light go straight on.',
    q: 'Is it a convex lens, a concave lens or flat glass?',
    run: 'Watch the beams of light\u2026', more: 'And a question about lenses:',
    at: 'the lens board'
  });
  GG.tableBase(SET, { label: ['LENSES', 'lens board'], prompt: ['Tap to find the lens', 'Tap to look at today\u2019s lens cards'], spot: [219, 1180, 300, 13, true, 2], key: 'lenses', pre: 'lz', hint: 'Near here there is a lens board. Is each card about a convex lens, a concave lens or flat glass?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a lens and three gold beams.
       Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.strokeStyle = GOLD; c.lineWidth = 1.4; c.beginPath();
      c.moveTo(-16, -37); c.lineTo(0, -37); c.lineTo(12, -31); c.moveTo(-16, -31); c.lineTo(14, -31); c.moveTo(-16, -25); c.lineTo(0, -25); c.lineTo(12, -31); c.stroke();
      c.fillStyle = 'rgba(170,215,250,0.85)'; lensPath(c, 'vex', 0, -31, 16, 2.5); c.fill();
    }], draw: ['lz-stage', GG.dr.scene(SET, 'screen-lenses', BG, '#eef0ff', '#f6f8ff', '#eef0ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
