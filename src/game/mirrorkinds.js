/* Guin's Garden - v1.221: Flat, concave or convex mirror?

   A mirror board: on the left, one thing with a mirror in it, like a
   bathroom mirror, the inside of a spoon or a shop's corner mirror; on the
   right, a dark light box where three rays of light shine at a mirror
   hidden behind a card. Each day three cards come up, one at a time, out
   of twelve, and she says which kind of mirror it is: flat, concave
   (curving inwards) or convex (curving outwards). Then the hidden mirror
   is shown and the light bounces off it its own way: straight back from
   a flat mirror, in to a point (the focus) from a concave one, and spread
   wide apart from a convex one.
   Every fact was checked (December 2026):
   - OpenStax, College Physics for AP Courses, 25.7 "Image Formation by
     Mirrors": images in flat mirrors are the same size as the object and
     are located behind the mirror; a concave mirror with the object
     closer than the focal length gives an upright image larger than the
     object, which is how makeup mirrors act as magnifiers; parabolic
     troughs concentrate sunlight onto a blackened pipe that contains a
     fluid; a convex mirror is a diverging mirror; security mirrors in
     shops are convex, producing a smaller, upright image, so a larger
     area is imaged than with a flat mirror.
   - OpenStax, Physics, 16.1 "Reflection": your image appears behind the
     mirror, as far behind it as you are in front; a mirror that curves
     inward is a concave mirror and one that curves outward is a convex
     mirror; the light source in a car headlight is at the focal point of
     a parabolic mirror; parabolic mirrors also collect sunlight; a
     telescope design using a concave primary mirror; the side of a spoon
     that holds things is a concave mirror and the back of the spoon is a
     convex mirror.
   - OpenStax, University Physics Volume 3, 2.1 and 2.2: plane mirrors; a
     concave mirror has its reflecting surface on the inside ("think
     cave"); for an object beyond the focal point a concave mirror's image
     is inverted; a convex mirror's image is upright and smaller.
   - US Code of Federal Regulations, 49 CFR 571.111 (via Cornell Law
     School's Legal Information Institute): a convex mirror on a car's
     passenger side must be marked "Objects in Mirror Are Closer Than They
     Appear".
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.mirrorkinds = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,44,58,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var TAU = Math.PI * 2;
  var WAIT = 4485;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'flat', name: 'Flat mirror', short: 'Flat', secret: 'Same size' },
    { id: 'concave', name: 'Concave mirror', short: 'Concave', secret: 'Curves inwards' },
    { id: 'convex', name: 'Convex mirror', short: 'Convex', secret: 'Curves outwards' }
  ];
  var CARDS = [
    { id: 'wall', k: 'flat', name: 'The bathroom mirror', ask: 'A mirror on the bathroom wall that shows you just as big as you really are.',
      says: 'Flat mirror! A flat mirror makes an image the same size as you, which seems to be behind the glass.' },
    { id: 'behind', k: 'flat', name: 'As far behind', ask: 'Your image seems to stand just as far behind the glass as you stand in front of it.',
      says: 'Flat mirror! In a flat mirror your image seems to be as far behind the mirror as you are in front of it.' },
    { id: 'door', k: 'flat', name: 'Not curved at all', ask: 'A tall mirror on a wardrobe door, which curves neither inwards nor outwards.',
      says: 'Flat mirror! A mirror that curves neither inwards nor outwards is a flat mirror, also called a plane mirror.' },
    { id: 'facing', k: 'flat', name: 'Facing mirrors', ask: 'Two mirrors facing each other along a hallway, showing images of images that go on and on.',
      says: 'Flat mirror! Two flat mirrors facing each other make an image of an image, again and again, without end.' },
    { id: 'makeup', k: 'concave', name: 'A make-up mirror', ask: 'A mirror that makes your face look bigger, and the right way up, when you lean in close.',
      says: 'Concave mirror! Close up, a concave mirror makes a bigger image the right way up. That is how make-up mirrors work.' },
    { id: 'headlight', k: 'concave', name: 'Behind a headlight', ask: 'The shiny curved mirror behind the bulb in a car headlight.',
      says: 'Concave mirror! A car headlight\u2019s bulb sits at the focus of a curved concave mirror.' },
    { id: 'spoonin', k: 'concave', name: 'Inside a spoon', ask: 'The inside of a shiny spoon, where your face looks upside down.',
      says: 'Concave mirror! The inside of a spoon is a concave mirror. A little way off, a concave mirror makes an upside-down image.' },
    { id: 'telescope', k: 'concave', name: 'In a telescope', ask: 'The big main mirror at the bottom of some telescopes.',
      says: 'Concave mirror! Some telescopes use a big concave mirror as their main mirror.' },
    { id: 'shop', k: 'convex', name: 'A shop corner mirror', ask: 'A round mirror high up in a shop that shows the whole shop at once, small.',
      says: 'Convex mirror! Security mirrors in shops are convex: they make things look smaller, so they show a much wider area.' },
    { id: 'carside', k: 'convex', name: 'A car side mirror', ask: 'A car mirror marked with the words: Objects in Mirror Are Closer Than They Appear.',
      says: 'Convex mirror! In the United States, a convex mirror on a car\u2019s passenger side must carry those very words.' },
    { id: 'spoonback', k: 'convex', name: 'The back of a spoon', ask: 'The back of a shiny spoon, where your face looks small and the right way up.',
      says: 'Convex mirror! The back of a spoon is a convex mirror, making a smaller image the right way up.' },
    { id: 'wide', k: 'convex', name: 'A wider view', ask: 'A mirror that shows things smaller than they are, so it can show much more around you.',
      says: 'Convex mirror! Because its image is smaller, a convex mirror shows a larger area than a flat mirror would.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'cave', q: 'Which kind of mirror curves inwards, like a cave?',
      opts: ['Concave', 'Convex', 'A flat one'], right: 0,
      why: 'A concave mirror curves inwards: think of a cave. A convex mirror curves outwards.' },
    { id: 'smaller', q: 'What does a convex mirror do to the size of things?',
      opts: ['Makes them look smaller', 'Makes them look bigger', 'Keeps them the same'], right: 0,
      why: 'A convex mirror makes things look smaller, so it can show a much wider area.' },
    { id: 'size', q: 'How big is your image in a flat mirror?',
      opts: ['The same size as you', 'Twice as big', 'Half as big'], right: 0,
      why: 'A flat mirror makes an image the same size as you.' },
    { id: 'spoon', q: 'Which side of a spoon is a convex mirror?',
      opts: ['The back', 'The inside', 'The handle'], right: 0,
      why: 'The back of a spoon is a convex mirror, and the inside is a concave mirror.' },
    { id: 'bulb', q: 'Where does the bulb sit in a car headlight?',
      opts: ['At the focus of a concave mirror', 'In front of a flat mirror', 'Behind a convex mirror'], right: 0,
      why: 'A car headlight\u2019s bulb sits at the focus of a curved concave mirror.' },
    { id: 'shops', q: 'Why do shops use convex mirrors?',
      opts: ['They show a much wider area', 'They make things look bigger', 'They only show the ceiling'], right: 0,
      why: 'A convex mirror makes things look smaller, so it shows a much wider area than a flat mirror.' },
    { id: 'makeup', q: 'How does a make-up mirror show your face when you are close?',
      opts: ['Bigger and the right way up', 'Smaller and upside down', 'Exactly the same'], right: 0,
      why: 'A make-up mirror is concave. Close up, it makes a bigger image the right way up.' },
    { id: 'plane', q: 'What is another name for a flat mirror?',
      opts: ['A plane mirror', 'A cave mirror', 'A spoon mirror'], right: 0,
      why: 'A flat mirror is also called a plane mirror.' }
  ];
  GG.MIRROR_KIND_FACTS = [
    'A flat mirror makes an image the same size as you, which seems to be behind the glass.',
    'In a flat mirror, your image seems to be as far behind the mirror as you are in front of it.',
    'A concave mirror curves inwards, like the inside of a cave. A convex mirror curves outwards.',
    'Close up, a concave mirror makes things look bigger and the right way up. That is how make-up mirrors work.',
    'Further away, a concave mirror makes an upside-down image.',
    'A car headlight has its bulb at the focus of a curved concave mirror.',
    'Big concave mirrors can gather sunlight into one place, and some telescopes use a concave mirror as their main mirror.',
    'A convex mirror makes things look smaller and the right way up, so it shows a much wider area. Shops use them as security mirrors.',
    'In the United States, a convex mirror on a car\u2019s passenger side must be marked: Objects in Mirror Are Closer Than They Appear.',
    'The inside of a spoon is a concave mirror, and the back of the spoon is a convex mirror.'
  ];

  /* ---------- the pieces ---------- */
  var GLOW = '#f0b030', GLASS = '#cfe4f2', RAY = '#ffd84a', BACK = '#ff9a3c';
  /* a little face: x, y, size; upside down if down */
  function face(c, x, y, r, down) {
    c.save(); c.translate(x, y); if (down) c.rotate(Math.PI);
    c.fillStyle = '#f3c9a8'; circ(c, 0, 0, r);
    c.fillStyle = '#6a4a2a'; c.beginPath(); c.arc(0, -r * 0.15, r, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    c.fillStyle = '#2a2a3a'; circ(c, -r * 0.35, r * 0.05, r * 0.1); circ(c, r * 0.35, r * 0.05, r * 0.1);
    nib(c, '#a04a3a', Math.max(1.5, r * 0.08)); c.beginPath(); c.arc(0, r * 0.3, r * 0.32, 0.2, Math.PI - 0.2); c.stroke();
    c.restore();
  }
  function glassFill(c) { var g = c.createLinearGradient(0, 80, 0, 280); g.addColorStop(0, '#e6f2fa'); g.addColorStop(1, '#a8c8dc'); return g; }
  function spoon(c, back) {
    c.fillStyle = '#9aa4ae'; GG.roundRect(c, 104, 200, 12, 96, 6); c.fill();
    var g = c.createRadialGradient(back ? 98 : 122, back ? 120 : 150, 6, 110, 140, 62);
    g.addColorStop(0, back ? '#ffffff' : '#7a8692'); g.addColorStop(1, back ? '#8a96a2' : '#dfe6ec');
    c.fillStyle = g; ell(c, 110, 140, 50, 66);
    nib(c, '#6a7480', 2); c.beginPath(); c.ellipse(110, 140, 50, 66, 0, 0, TAU); c.stroke();
  }
  /* each card's thing, painted once */
  var THINGS = {
    wall: function (c) {
      rect(c, '#8a6a4a', 52, 82, 116, 176); c.fillStyle = glassFill(c); c.fillRect(60, 90, 100, 160);
      face(c, 110, 150, 30); c.fillStyle = '#5a8ac0'; GG.roundRect(c, 76, 186, 68, 64, 18); c.fill();
      rect(c, '#e8e0d4', 40, 262, 140, 12);
    },
    behind: function (c) {
      rect(c, '#b8a890', 24, 268, 172, 8);
      rect(c, '#8aa8c0', 106, 110, 8, 158);
      var kid = function (x, a) { c.save(); c.globalAlpha = a; face(c, x, 160, 16); nib(c, '#3a5a8a', 6); c.lineCap = 'round'; sline(c, x, 178, x, 228); sline(c, x, 228, x - 10, 264); sline(c, x, 228, x + 10, 264); sline(c, x - 14, 196, x + 14, 196); c.restore(); };
      kid(58, 1); kid(162, 0.4);
      nib(c, '#c04a2a', 2.5); sline(c, 60, 286, 106, 286); sline(c, 114, 286, 160, 286);
      sline(c, 60, 280, 60, 292); sline(c, 160, 280, 160, 292); sline(c, 110, 280, 110, 292);
    },
    door: function (c) {
      rect(c, '#7a5232', 44, 66, 132, 226); c.fillStyle = glassFill(c); c.fillRect(58, 80, 104, 198);
      nib(c, 'rgba(255,255,255,0.7)', 4); sline(c, 72, 120, 100, 92); sline(c, 72, 146, 120, 98);
      c.fillStyle = '#d8b860'; circ(c, 168, 180, 4);
    },
    makeup: function (c) {
      rect(c, '#9a9aa8', 104, 214, 12, 60); rect(c, '#7a7a88', 74, 270, 72, 10);
      c.fillStyle = '#b0b0bc'; circ(c, 110, 150, 64); c.fillStyle = glassFill(c); circ(c, 110, 150, 56);
      /* a big, close eye */
      c.fillStyle = '#ffffff'; ell(c, 110, 150, 40, 22); c.fillStyle = '#4a7ab0'; circ(c, 110, 150, 16); c.fillStyle = '#1a1a2a'; circ(c, 110, 150, 7);
      c.fillStyle = '#ffffff'; circ(c, 104, 144, 3); nib(c, '#3a2a2a', 3); c.beginPath(); c.ellipse(110, 150, 40, 22, 0, 0, TAU); c.stroke();
    },
    headlight: function (c) {
      c.fillStyle = '#c0483a'; GG.roundRect(c, 24, 120, 120, 120, 26); c.fill();
      c.fillStyle = '#2a2a30'; circ(c, 86, 180, 46);
      c.fillStyle = '#e8eef4'; c.beginPath(); c.arc(86, 180, 40, Math.PI / 2, Math.PI * 1.5, false); c.lineTo(110, 140); c.lineTo(110, 220); c.closePath(); c.fill();
      c.fillStyle = '#fff6b0'; circ(c, 72, 180, 9);
      c.fillStyle = 'rgba(255,240,150,0.45)'; c.beginPath(); c.moveTo(112, 142); c.lineTo(200, 120); c.lineTo(200, 240); c.lineTo(112, 218); c.closePath(); c.fill();
    },
    spoonin: function (c) { spoon(c, false); face(c, 110, 136, 18, true); },
    telescope: function (c) {
      c.fillStyle = '#ffe680'; c.beginPath(); for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 6 : 14; c.lineTo(168 + r * Math.cos(a), 74 + r * Math.sin(a)); } c.closePath(); c.fill();
      c.save(); c.translate(110, 190); c.rotate(-0.5);
      rect(c, '#4a5a7a', -28, -90, 56, 180); rect(c, '#2a3448', -22, -84, 44, 160);
      nib(c, GLASS, 6); c.beginPath(); c.arc(0, 150, 84, -Math.PI / 2 - 0.26, -Math.PI / 2 + 0.26); c.stroke();
      c.restore();
      rect(c, '#6a5a4a', 70, 250, 8, 40); rect(c, '#6a5a4a', 128, 250, 8, 40);
    },
    facing: function (c) {
      /* a hallway between two mirrors: frames inside frames, smaller and smaller */
      rect(c, '#e8dcc8', 24, 60, 172, 236);
      for (var i = 0; i < 6; i++) {
        var w = 150 * Math.pow(0.72, i), h = 200 * Math.pow(0.72, i), x = 110 - w / 2, y = 176 - h / 2;
        rect(c, '#8a6a4a', x, y, w, h); c.fillStyle = i % 2 ? '#bcd6e8' : '#d4e6f2'; c.fillRect(x + 5, y + 5, w - 10, h - 10);
      }
      face(c, 110, 176, 7);
    },
    solar: function (c) {
      c.fillStyle = '#ffd040'; circ(c, 52, 84, 20);
      nib(c, 'rgba(255,210,60,0.7)', 2);
      [70, 110, 150].forEach(function (x) { sline(c, x, 96, x, 196 + Math.abs(x - 110) * 0.1); });
      nib(c, GLASS, 8); c.beginPath(); c.arc(110, 150, 70, Math.PI * 0.2, Math.PI * 0.8); c.stroke();
      c.fillStyle = '#2a2a2a'; circ(c, 110, 176, 8);
      rect(c, '#8a8a90', 104, 222, 12, 64); rect(c, '#b8a890', 40, 284, 140, 8);
    },
    shop: function (c) {
      rect(c, '#efe6d4', 24, 64, 172, 230);
      for (var j = 0; j < 3; j++) { rect(c, '#b08a5a', 30, 190 + j * 34, 120, 6); for (var i = 0; i < 6; i++) rect(c, ['#d0584a', '#4a8ad0', '#5aa04a'][(i + j) % 3], 36 + i * 19, 172 + j * 34, 12, 18); }
      rect(c, '#8a8a90', 160, 84, 4, 26);
      c.fillStyle = '#9a9aa8'; circ(c, 162, 120, 30); c.fillStyle = glassFill(c); circ(c, 162, 120, 26);
      for (var k = 0; k < 3; k++) { nib(c, '#b08a5a', 2); c.beginPath(); c.arc(162, 168 + k * 6, 40, Math.PI * 1.35, Math.PI * 1.65); c.stroke(); }
    },
    carside: function (c) {
      rect(c, '#c0483a', 24, 200, 172, 90);
      c.fillStyle = '#2a2a30'; GG.roundRect(c, 40, 92, 140, 98, 20); c.fill();
      c.fillStyle = glassFill(c); GG.roundRect(c, 50, 102, 120, 78, 14); c.fill();
      rect(c, '#2a2a30', 100, 190, 20, 14);
      /* the words along the bottom of the glass, too small to read here */
      nib(c, 'rgba(60,60,70,0.7)', 2); sline(c, 64, 170, 156, 170);
      c.fillStyle = '#5aa04a'; ell(c, 84, 140, 10, 14); ell(c, 132, 136, 8, 12); rect(c, '#8a8a90', 60, 152, 100, 4);
    },
    spoonback: function (c) { spoon(c, true); face(c, 110, 136, 12); },
    wide: function (c) {
      c.fillStyle = '#9a9aa8'; circ(c, 110, 170, 82); c.fillStyle = glassFill(c); circ(c, 110, 170, 74);
      c.save(); c.beginPath(); c.arc(110, 170, 74, 0, TAU); c.clip();
      rect(c, '#8ac06a', 30, 190, 160, 60);
      for (var i = 0; i < 9; i++) { var x = 44 + i * 16, h = 10 + (i % 3) * 4; c.fillStyle = i % 2 ? '#4a8a4a' : '#5aa05a'; ell(c, x, 186 - h / 2, 6, h / 2 + 2); }
      c.fillStyle = '#d0584a'; rect(c, '#e8d8b0', 96, 176, 22, 16); c.beginPath(); c.moveTo(94, 177); c.lineTo(107, 166); c.lineTo(120, 177); c.fill();
      c.restore();
      rect(c, '#9a9aa8', 104, 252, 12, 40);
    }
  };
  function paintThing(c, id) {
    rect(c, '#fbf8f2', 20, 56, 180, 244);
    nib(c, 'rgba(60,70,80,0.2)', 1.5); c.strokeRect(20, 56, 180, 244);
    c.save(); c.beginPath(); c.rect(20, 56, 180, 244); c.clip(); THINGS[id](c); c.restore();
  }

  /* the light box: three rays at a mirror */
  var BX0 = 214, BX1 = 402, BY0 = 56, BY1 = 300, YS = [124, 178, 232], MC = 178;
  function mirrorX(k, y) {
    var u = (y - MC) / 84;
    return k === 'flat' ? 368 : k === 'concave' ? 376 - u * u * 30 : 352 + u * u * 26;
  }
  var FOC = { concave: [296, MC], convex: [398, MC] };
  /* the path of the ray at height y: in to the mirror and out again, as x, y points */
  function rayPath(k, y) {
    var hx = mirrorX(k, y), x0 = BX0 + 8, ox = x0, oy = y + 6;
    if (k !== 'flat') {
      /* towards the focus (concave), or away from the point behind it (convex) */
      var F = FOC[k], dx = k === 'concave' ? F[0] - hx : hx - F[0], dy = k === 'concave' ? F[1] - y : y - F[1], s = (x0 - hx) / dx;
      ox = hx + dx * s; oy = y + dy * s;
      if (oy < BY0 + 6 || oy > BY1 - 6) { var lim = oy < BY0 + 6 ? BY0 + 6 : BY1 - 6, r = (lim - y) / (oy - y); ox = hx + (ox - hx) * r; oy = lim; }
    }
    return [x0, y, hx, y, ox, oy];
  }
  function drawMirror(c, k) {
    c.beginPath();
    for (var y = BY0 + 22; y <= BY1 - 22; y += 4) { var x = mirrorX(k, y); if (y === BY0 + 22) c.moveTo(x, y); else c.lineTo(x, y); }
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    GG.dr.frame(c, '#1e2a34', '#dfe6ec', true);
    var e = play ? ease(clamp((t - 0.4) / 1.1, 0, 1)) : 0, g = play ? 0.6 + 0.4 * Math.sin(t * 6) : 0, i, k = C.k;
    GG.dr.backdrop(c, '#eef2f6', '#e0e6ec');
    GG.dr.still(c, 'screen-mirrorkinds', 'thing', C.id, MK._dpr || 1, 18, 54, 184, 248, function (e2) { paintThing(e2, C.id); });
    rect(c, '#22303c', BX0, BY0, BX1 - BX0, BY1 - BY0);
    /* the three rays coming in */
    var f = play ? clamp((t - 0.5) / 1.0, 0, 1) : 1, f2 = play ? clamp((t - 1.5) / 1.0, 0, 1) : 0;
    nib(c, RAY, 3); c.lineCap = 'round';
    for (i = 0; i < 3; i++) {
      var P = rayPath(e > 0 ? k : 'flat', YS[i]), hx = e > 0 ? P[2] : 336;
      sline(c, P[0], P[1], P[0] + (hx - P[0]) * f, P[1]);
      if (f2 > 0) { nib(c, BACK, 3); sline(c, P[2], P[3], P[2] + (P[4] - P[2]) * f2, P[3] + (P[5] - P[3]) * f2); nib(c, RAY, 3); }
    }
    if (e > 0) {
      /* the mirror, shown and glowing */
      c.save(); c.globalAlpha = e; nib(c, '#e8f2fa', 6); drawMirror(c, k); c.stroke();
      c.globalAlpha = e * g; nib(c, GLOW, 9); drawMirror(c, k); c.stroke(); c.globalAlpha = e; nib(c, '#e8f2fa', 5); drawMirror(c, k); c.stroke(); c.restore();
      if (f2 > 0.6 && k !== 'flat') {
        var F = FOC[k], m = clamp((f2 - 0.6) / 0.4, 0, 1);
        c.save(); c.globalAlpha = m;
        if (k === 'convex') { c.setLineDash([4, 4]); nib(c, 'rgba(255,154,60,0.7)', 2); for (i = 0; i < 3; i++) sline(c, mirrorX(k, YS[i]), YS[i], F[0], F[1]); c.setLineDash([]); }
        c.fillStyle = '#ffffff'; circ(c, F[0], F[1], 5);
        if (k === 'concave') {
          /* its name, on a dark patch so the rays do not hide it */
          rect(c, 'rgba(34,48,60,0.9)', F[0] - 24, F[1] + 13, 48, 20);
          GG.dr.cfont(c, '800 15px Nunito, sans-serif'); c.fillStyle = '#ffffff'; c.fillText('focus', F[0], F[1] + 23);
        }
        c.restore();
      }
    } else {
      /* the mirror, hidden behind a card */
      rect(c, '#5a6a78', 336, BY0 + 14, 56, BY1 - BY0 - 28);
      GG.dr.cfont(c, '900 34px Nunito, sans-serif'); c.fillStyle = '#e8eef4'; c.fillText('?', 364, (BY0 + BY1) / 2);
    }
    if (play) GG.dr.lateLabel(c, label, t, 'a ' + MK.kindOf(k).name.toLowerCase(), 110, 318);
    c.restore();
  }

  /* the key at the side: each mirror's curve */
  function icon(c, id, x, y) {
    c.save();
    rect(c, '#22303c', x - 16, y - 16, 32, 32);
    nib(c, '#e8f2fa', 3); c.lineCap = 'round'; c.beginPath();
    if (id === 'flat') { c.moveTo(x + 4, y - 11); c.lineTo(x + 4, y + 11); }
    else if (id === 'concave') { c.moveTo(x - 2, y - 11); c.quadraticCurveTo(x + 12, y, x - 2, y + 11); }
    else { c.moveTo(x + 8, y - 11); c.quadraticCurveTo(x - 6, y, x + 8, y + 11); }
    c.stroke();
    c.restore();
  }
  var effect = GG.dr.keyFx('Which mirror?', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var MK = GG.MirrorKinds = GG.dr.kit('mirrorkinds', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = MK.order, cardOf = MK.cardOf, kindOf = MK.kindOf;
  GG.pickTable(MK, {
    key: 'mirrorkinds', pre: 'mz', per: PER_DAY, order: order, qs: QS, facts: GG.MIRROR_KIND_FACTS, next: 'nextCard',
    intro: 'Mirrors can be flat, or curved. A concave mirror curves inwards, like a cave, and a convex mirror curves outwards. Each bounces light its own way.',
    q: 'Is it a flat mirror, a concave mirror or a convex mirror?',
    run: 'Watch the light\u2026', more: 'And a question about mirrors:',
    at: 'the mirror board'
  });
  GG.tableBase(MK, { label: ['MIRRORS', 'mirror board'], prompt: ['Tap to find out about kinds of mirror', 'Tap to look at today\u2019s mirror cards'], spot: [148, -1180, 300, 6, true, 2], key: 'mirrorkinds', pre: 'mz', hint: 'Near here there is a mirror board. Is each one a flat, a concave or a convex mirror?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* three little mirrors on a board on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#22303c'; c.fillRect(-18, -46, 36, 30);
      c.strokeStyle = '#e8f2fa'; c.lineWidth = 2; c.lineCap = 'round'; c.beginPath();
      c.moveTo(-11, -42); c.lineTo(-11, -20);
      c.moveTo(-2, -42); c.quadraticCurveTo(6, -31, -2, -20);
      c.moveTo(14, -42); c.quadraticCurveTo(6, -31, 14, -20);
      c.stroke();
    }], draw: ['mz-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
