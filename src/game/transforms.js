/* Guin's Garden - v1.232: Slide, turn or flip?

   A moves board: on the left, something that moves, like a sliding door,
   the hand of a clock or a tree and its picture in a still lake; on the
   right, a dark board with three little signs along the top: an arrow for
   a slide, a curved arrow for a turn and a dashed line for a flip. Each
   day three cards come up, one at a time, out of twelve, and she says
   which move it is: a translation, a rotation or a reflection. Then the
   board makes that move with a letter F, which looks different every way
   round, so she can see what changed and what stayed the same.
   Every fact was checked (December 2026):
   - OpenStax, Contemporary Mathematics, 10.5 Tessellations: transformational
     geometry is the study of the ways objects can be moved while keeping
     the same shape and size; a translation shifts a shape vertically,
     horizontally or on the diagonal, each corner moved by the same number
     of units in the same direction, and it is still the exact same shape
     and size; a rotation turns a shape about a point by a set angle (90°
     in its example); a reflection is about a line, and the new shape is a
     mirror image; a glide reflection is a reflection and a translation
     together; these are rigid motions; a regular tessellation is made of
     congruent regular polygons; only the equilateral triangle, the square
     and the hexagon tessellate the plane by themselves; the angles that
     meet at a vertex add up to 360° (four of 90°, or three of 120°);
     M. C. Escher, the Dutch graphic artist, made tessellations of figures,
     faces, animals and fish.
   - The other things are everyday moves: a sliding door, a drawer, a lift,
     a rook (which moves along its row or column), the minute hand from 12
     to 3 (a quarter turn), windmill sails, a garden gate on its hinges, a
     steering wheel, a tree in a still lake, a pair of boots, a folded
     paint blot and mirror writing.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.transforms = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(26,30,44,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 4815;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'slide', name: 'Translation', short: 'Translation', secret: 'Slides along' },
    { id: 'turn', name: 'Rotation', short: 'Rotation', secret: 'Turns about a point' },
    { id: 'flip', name: 'Reflection', short: 'Reflection', secret: 'Flips over a line' }
  ];
  var CARDS = [
    { id: 'sliding', k: 'slide', name: 'A sliding door', ask: 'A sliding door glides along its track to open.',
      says: 'Translation! The door slides along without turning, so every part of it moves the same way.' },
    { id: 'drawer', k: 'slide', name: 'A drawer', ask: 'A drawer is pulled straight out of a desk.',
      says: 'Translation! Every corner of the drawer moves the same distance in the same direction.' },
    { id: 'lift', k: 'slide', name: 'A lift', ask: 'A lift carries a box straight up to the next floor.',
      says: 'Translation! A slide can go up or down, not only sideways.' },
    { id: 'rook', k: 'slide', name: 'A chess rook', ask: 'A rook moves three squares straight along a chessboard.',
      says: 'Translation! The rook slides along its row and still faces the same way.' },
    { id: 'clock', k: 'turn', name: 'A clock hand', ask: 'The minute hand of a clock moves from 12 to 3.',
      says: 'Rotation! It turns a quarter of the way round, 90\u00b0, about the middle of the clock.' },
    { id: 'windmill', k: 'turn', name: 'A windmill', ask: 'A windmill\u2019s sails go round in the wind.',
      says: 'Rotation! The sails turn about the hub in the middle.' },
    { id: 'gate', k: 'turn', name: 'A garden gate', ask: 'A garden gate swings open on its hinges, seen from above.',
      says: 'Rotation! The gate turns about its hinges, so its far end moves furthest.' },
    { id: 'wheel', k: 'turn', name: 'A steering wheel', ask: 'A steering wheel is turned a quarter of the way round.',
      says: 'Rotation! The wheel turns about its middle, and the mark on its rim goes round with it.' },
    { id: 'lake', k: 'flip', name: 'A still lake', ask: 'A tree and its upside-down picture in a still lake.',
      says: 'Reflection! The edge of the water is the mirror line, and the picture is a mirror image.' },
    { id: 'boots', k: 'flip', name: 'A pair of boots', ask: 'A left wellington boot beside a right one.',
      says: 'Reflection! A left boot is a mirror image of a right boot.' },
    { id: 'blot', k: 'flip', name: 'A paint blot', ask: 'Paint on one half of a page, folded over to print on the other half.',
      says: 'Reflection! The fold is the mirror line, so the print is a mirror image.' },
    { id: 'mirror', k: 'flip', name: 'Mirror writing', ask: 'A word written back to front, so it reads the right way in a mirror.',
      says: 'Reflection! A mirror flips it over, so back-to-front writing reads the right way round.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'slide', q: 'What does a translation do to a shape?',
      opts: ['Slides it', 'Turns it', 'Flips it'], right: 0,
      why: 'A translation slides a shape. Every corner moves the same distance in the same direction.' },
    { id: 'turn', q: 'A rotation turns a shape about what?',
      opts: ['A point', 'A line', 'A corner of the page'], right: 0,
      why: 'A rotation turns a shape about a point, by an angle such as 90\u00b0.' },
    { id: 'flip', q: 'A reflection flips a shape over what?',
      opts: ['A line', 'A point', 'Nothing at all'], right: 0,
      why: 'A reflection flips a shape over a line, and the new shape is its mirror image.' },
    { id: 'size', q: 'After a translation, how big is the shape?',
      opts: ['Just the same size', 'Bigger', 'Smaller'], right: 0,
      why: 'It is exactly the same shape and size. Only where it is has changed.' },
    { id: 'glide', q: 'A glide reflection is a reflection and what?',
      opts: ['A translation', 'A rotation', 'A bigger copy'], right: 0,
      why: 'A glide reflection is a reflection and a translation together.' },
    { id: 'tiles', q: 'Which regular shape can cover a floor with no gaps?',
      opts: ['A hexagon', 'A pentagon', 'An octagon'], right: 0,
      why: 'Only three regular shapes can do it by themselves: the equilateral triangle, the square and the hexagon.' },
    { id: 'angles', q: 'Where tiles meet, their corners add up to what?',
      opts: ['360\u00b0', '180\u00b0', '90\u00b0'], right: 0,
      why: 'They add up to 360\u00b0, like four squares with corners of 90\u00b0.' },
    { id: 'escher', q: 'M. C. Escher, who drew fish that fit together, came from which country?',
      opts: ['The Netherlands', 'France', 'Japan'], right: 0,
      why: 'M. C. Escher was a Dutch artist, from the Netherlands.' }
  ];
  GG.TRANSFORM_FACTS = [
    'Transformational geometry is about the ways a shape can be moved while keeping the same shape and size.',
    'A translation slides a shape up, down, sideways or on a slant. Every corner moves the same distance in the same direction.',
    'After a translation, a shape is exactly the same shape and size as before.',
    'A rotation turns a shape about a point, by an angle such as 90\u00b0.',
    'A reflection flips a shape over a line, and the new shape is its mirror image.',
    'A glide reflection is a reflection and a translation together.',
    'Translations, rotations, reflections and glide reflections are called rigid motions.',
    'Only three regular shapes cover a flat surface with no gaps by themselves: the equilateral triangle, the square and the hexagon.',
    'Where the tiles of a tessellation meet, their corners add up to 360\u00b0: four squares with corners of 90\u00b0, or three hexagons with corners of 120\u00b0.',
    'M. C. Escher was a Dutch artist who made tessellations from fish, animals, faces and other figures.'
  ];

  /* ---------- the things on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', GHOST = 'rgba(60,70,90,0.35)';
  function dash(c, on) { if (c.setLineDash) c.setLineDash(on ? [7, 6] : []); }
  /* an arrow from (x0, y0) to (x1, y1), its head at the end */
  function arrow(c, col, x0, y0, x1, y1) {
    nib(c, col, 4); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0);
    c.fillStyle = col; c.beginPath(); c.moveTo(x1 + Math.cos(a) * 6, y1 + Math.sin(a) * 6);
    c.lineTo(x1 + Math.cos(a + 2.5) * 12, y1 + Math.sin(a + 2.5) * 12); c.lineTo(x1 + Math.cos(a - 2.5) * 12, y1 + Math.sin(a - 2.5) * 12); c.closePath(); c.fill();
  }
  /* a curved arrow round (x, y), from angle a0 to a1 */
  function arc(c, col, x, y, r, a0, a1) {
    nib(c, col, 4); c.beginPath(); c.arc(x, y, r, a0, a1, a1 < a0); c.stroke();
    var s = a1 < a0 ? -1 : 1, hx = x + Math.cos(a1) * r, hy = y + Math.sin(a1) * r, d = a1 + s * Math.PI / 2;
    c.fillStyle = col; c.beginPath(); c.moveTo(hx + Math.cos(d) * 8, hy + Math.sin(d) * 8);
    c.lineTo(hx + Math.cos(a1) * 8, hy + Math.sin(a1) * 8); c.lineTo(hx - Math.cos(a1) * 8, hy - Math.sin(a1) * 8); c.closePath(); c.fill();
  }
  function tree(c, x, y, s, top, trunk) {
    rect(c, trunk, x - 5 * s, y - 40 * s, 10 * s, 40 * s);
    c.fillStyle = top; c.beginPath(); c.moveTo(x - 34 * s, y - 34 * s); c.lineTo(x, y - 110 * s); c.lineTo(x + 34 * s, y - 34 * s); c.closePath(); c.fill();
  }
  function boot(c, x, y, f) {
    c.save(); c.translate(x, y); c.scale(f, 1);
    c.fillStyle = '#e8b830'; c.beginPath(); c.moveTo(-14, -80); c.lineTo(14, -80); c.lineTo(16, -18); c.lineTo(44, -14); c.quadraticCurveTo(52, -6, 46, 0); c.lineTo(-16, 0); c.closePath(); c.fill();
    rect(c, '#b88a18', -16, -6, 62, 6); rect(c, '#f4d870', -14, -80, 28, 8);
    c.restore();
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var x = 110, y = 178, i, j;
    if (id === 'sliding') {
      rect(c, '#efe4d2', 18, 54, 184, 248); rect(c, '#b89870', 18, 284, 184, 18);
      rect(c, '#8a6a4a', 30, 84, 160, 8);
      nib(c, GHOST, 2); dash(c, true); c.strokeRect(36, 92, 70, 192); dash(c, false);
      rect(c, '#7ab0d8', 104, 92, 70, 192); nib(c, '#4a7898', 4); c.strokeRect(104, 92, 70, 192);
      rect(c, '#d8e8f4', 112, 100, 54, 120);
      arrow(c, '#d0503a', 60, 250, 140, 250);
    } else if (id === 'drawer') {
      rect(c, '#eef0e6', 18, 54, 184, 248); rect(c, '#c8b8a0', 18, 284, 184, 18);
      rect(c, '#9a6a3a', 30, 120, 130, 164); rect(c, '#b07a44', 30, 112, 150, 12);
      nib(c, GHOST, 2); dash(c, true); c.strokeRect(44, 140, 100, 44); dash(c, false);
      rect(c, '#c88a4e', 84, 150, 100, 44); rect(c, '#e0a868', 84, 150, 100, 8);
      c.fillStyle = '#5a3a1a'; circ(c, 134, 176, 5);
      arrow(c, '#d0503a', 60, 228, 140, 228);
    } else if (id === 'lift') {
      rect(c, '#e6e8ee', 18, 54, 184, 248);
      rect(c, '#9aa0ac', 54, 60, 112, 236); rect(c, '#c8ccd6', 60, 60, 100, 236);
      rect(c, '#7a808c', 54, 172, 112, 6);
      nib(c, GHOST, 2); dash(c, true); c.strokeRect(84, 230, 52, 52); dash(c, false);
      rect(c, '#c8904a', 84, 116, 52, 52); nib(c, '#8a5a2a', 3); sline(c, 84, 142, 136, 142);
      arrow(c, '#d0503a', 176, 270, 176, 130);
    } else if (id === 'rook') {
      rect(c, '#e8e0d0', 18, 54, 184, 248);
      for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) rect(c, (i + j) % 2 ? '#8a5a3a' : '#f0d8b0', 30 + i * 40, 100 + j * 40, 40, 40);
      var rk = function (cx, cy, col) {
        c.fillStyle = col; c.fillRect(cx - 11, cy - 6, 22, 18); c.fillRect(cx - 14, cy + 10, 28, 6);
        c.fillRect(cx - 14, cy - 14, 6, 9); c.fillRect(cx - 3, cy - 14, 6, 9); c.fillRect(cx + 8, cy - 14, 6, 9);
      };
      c.globalAlpha = 0.35; rk(50, 218, '#2a2a3a'); c.globalAlpha = 1;
      rk(170, 218, '#2a2a3a');
      arrow(c, '#d0503a', 64, 252, 150, 252);
    } else if (id === 'clock') {
      rect(c, '#e8eef4', 18, 54, 184, 248);
      c.fillStyle = '#ffffff'; circ(c, x, y, 72); nib(c, '#3a4a6a', 6); c.beginPath(); c.arc(x, y, 72, 0, TAU); c.stroke();
      nib(c, '#3a4a6a', 3); for (i = 0; i < 12; i++) { var a = i * TAU / 12; sline(c, x + Math.cos(a) * 58, y + Math.sin(a) * 58, x + Math.cos(a) * 66, y + Math.sin(a) * 66); }
      nib(c, GHOST, 6); sline(c, x, y, x, y - 54);
      nib(c, '#2a3048', 6); sline(c, x, y, x + 54, y);
      arc(c, '#d0503a', x, y, 40, -Math.PI / 2 + 0.25, -0.25);
      c.fillStyle = '#2a3048'; circ(c, x, y, 6);
    } else if (id === 'windmill') {
      rect(c, '#cfe6f6', 18, 54, 184, 248); rect(c, '#8ab86a', 18, 262, 184, 40);
      c.fillStyle = '#c8b8a0'; c.beginPath(); c.moveTo(x - 30, 272); c.lineTo(x - 16, 160); c.lineTo(x + 16, 160); c.lineTo(x + 30, 272); c.closePath(); c.fill();
      for (i = 0; i < 4; i++) {
        c.save(); c.translate(x, 150); c.rotate(i * Math.PI / 2 + 0.4);
        rect(c, '#f4f0e8', 6, -9, 62, 18); nib(c, '#8a7a6a', 2); c.strokeRect(6, -9, 62, 18); c.restore();
      }
      c.fillStyle = '#6a5a4a'; circ(c, x, 150, 8);
      arc(c, '#d0503a', x, 150, 84, -2.2, -0.9);
    } else if (id === 'gate') {
      rect(c, '#8ab86a', 18, 54, 184, 248);
      rect(c, '#c8a878', 18, 188, 184, 30);
      rect(c, '#7a5a3a', 18, 196, 40, 12); rect(c, '#7a5a3a', 160, 196, 42, 12);
      nib(c, GHOST, 3); dash(c, true); sline(c, 60, 202, 158, 202); dash(c, false);
      nib(c, '#8a6040', 12); sline(c, 60, 202, 60 + Math.cos(-1.05) * 98, 202 + Math.sin(-1.05) * 98);
      c.fillStyle = '#3a3a3a'; circ(c, 60, 202, 8);
      arc(c, '#d0503a', 60, 202, 74, -0.15, -0.95);
    } else if (id === 'wheel') {
      rect(c, '#e4e6ea', 18, 54, 184, 248);
      nib(c, '#3a3e48', 16); c.beginPath(); c.arc(x, y, 64, 0, TAU); c.stroke();
      nib(c, '#4a4e58', 10); sline(c, x - 60, y + 6, x + 60, y + 6); sline(c, x, y + 6, x, y + 62);
      c.fillStyle = '#5a5e68'; circ(c, x, y + 6, 18);
      c.fillStyle = 'rgba(240,140,40,0.35)'; circ(c, x, y - 64, 8);
      c.fillStyle = '#f08a28'; circ(c, x + 64, y, 8);
      arc(c, '#d0503a', x, y, 92, -Math.PI / 2 + 0.2, -0.2);
    } else if (id === 'lake') {
      rect(c, '#cfe6f6', 18, 54, 184, 124); rect(c, '#8ab86a', 18, 166, 184, 12);
      rect(c, '#5a98c8', 18, 178, 184, 124);
      tree(c, x, 168, 1, '#3a8a4a', '#7a5a3a');
      c.save(); c.translate(0, 356); c.scale(1, -1); c.globalAlpha = 0.5; tree(c, x, 178, 1, '#3a8a4a', '#7a5a3a'); c.restore();
      nib(c, '#ffffff', 2); dash(c, true); sline(c, 18, 178, 202, 178); dash(c, false);
    } else if (id === 'boots') {
      rect(c, '#e6eef0', 18, 54, 184, 248); rect(c, '#b8c4c8', 18, 252, 184, 50);
      boot(c, 76, 252, -1); boot(c, 144, 252, 1);
      nib(c, GHOST, 2); dash(c, true); sline(c, x, 100, x, 290); dash(c, false);
    } else if (id === 'blot') {
      rect(c, '#e8dfe8', 18, 54, 184, 248);
      rect(c, '#fffdf6', 30, 80, 160, 200);
      nib(c, 'rgba(120,110,140,0.6)', 2); dash(c, true); sline(c, x, 80, x, 280); dash(c, false);
      var blob = function (s) {
        c.save(); c.translate(x, 180); c.scale(s, 1);
        c.fillStyle = s < 0 ? 'rgba(150,60,170,0.7)' : '#9a3ab0';
        c.beginPath(); c.moveTo(-6, -60); c.quadraticCurveTo(-60, -70, -54, -20); c.quadraticCurveTo(-74, 10, -40, 30); c.quadraticCurveTo(-30, 70, -6, 52); c.closePath(); c.fill();
        circ(c, -62, 44, 6); c.restore();
      };
      blob(-1); blob(1);
    } else {
      rect(c, '#efe8de', 18, 54, 184, 248); rect(c, '#b89870', 18, 270, 184, 32);
      rect(c, '#9a7a5a', 106, 72, 92, 198); rect(c, '#d8ecf4', 112, 78, 80, 186);
      rect(c, '#fffdf6', 24, 190, 78, 56);
      c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.save(); c.translate(63, 218); c.scale(-1, 1); c.fillStyle = '#2a4a8a'; c.fillText('GARDEN', 0, 0); c.restore();
      c.fillStyle = 'rgba(42,74,138,0.8)'; c.fillText('GARDEN', 152, 218);
    }
  }

  /* ---------- the board on the right ---------- */
  var BX0 = 214, BX1 = 402, BY0 = 56, BY1 = 300, MX = 308, BG = '#1a1e2c';
  var IX = { slide: 252, turn: 308, flip: 364 }, IY = 86;
  /* the three signs, small: an arrow, a curved arrow, a dashed line with two triangles */
  function sign(c, k, x, y, s, col) {
    col = col || '#d8dce8';
    if (k === 'slide') { nib(c, col, s * 0.18); sline(c, x - s, y, x + s * 0.5, y); c.fillStyle = col; c.beginPath(); c.moveTo(x + s, y); c.lineTo(x + s * 0.4, y - s * 0.5); c.lineTo(x + s * 0.4, y + s * 0.5); c.closePath(); c.fill(); }
    else if (k === 'turn') { nib(c, col, s * 0.18); c.beginPath(); c.arc(x, y, s * 0.75, -2.6, 0.9); c.stroke(); c.fillStyle = col; var hx = x + Math.cos(0.9) * s * 0.75, hy = y + Math.sin(0.9) * s * 0.75; c.beginPath(); c.moveTo(hx - s * 0.5, hy + s * 0.1); c.lineTo(hx + s * 0.35, hy - s * 0.35); c.lineTo(hx + s * 0.3, hy + s * 0.45); c.closePath(); c.fill(); }
    else { c.fillStyle = col; c.beginPath(); c.moveTo(x - s * 0.2, y - s * 0.7); c.lineTo(x - s, y + s * 0.6); c.lineTo(x - s * 0.2, y + s * 0.6); c.closePath(); c.fill(); c.globalAlpha *= 0.5; c.beginPath(); c.moveTo(x + s * 0.2, y - s * 0.7); c.lineTo(x + s, y + s * 0.6); c.lineTo(x + s * 0.2, y + s * 0.6); c.closePath(); c.fill(); c.globalAlpha /= 0.5; nib(c, col, 1.5); sline(c, x, y - s, x, y + s); }
  }
  /* the letter F as a shape, its foot at (0, 0), drawn in place */
  function letterF(c, col) {
    c.fillStyle = col; c.beginPath();
    c.moveTo(0, 0); c.lineTo(0, -60); c.lineTo(38, -60); c.lineTo(38, -46); c.lineTo(14, -46); c.lineTo(14, -36); c.lineTo(32, -36); c.lineTo(32, -22); c.lineTo(14, -22); c.lineTo(14, 0);
    c.closePath(); c.fill();
  }
  var SAY = { slide: 'slides along', turn: 'turns about a point', flip: 'flips over a line' };
  function board(c, C, e, t) {
    GG.dr.still(c, 'screen-transforms', 'board', 'signs', TF._dpr || 1, BX0, BY0, BX1 - BX0, BY1 - BY0, function (e2) {
      rect(e2, BG, BX0, BY0, BX1 - BX0, BY1 - BY0);
      e2.fillStyle = 'rgba(255,255,255,0.07)'; e2.fillRect(BX0 + 10, IY - 24, BX1 - BX0 - 20, 48);
      e2.globalAlpha = 0.6; KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY, 13); });
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.15) / 0.6, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = clamp(e * 2.5, 0, 1); c.lineCap = 'round';
    var FY = 236;
    if (k === 'slide') {
      /* the F where it was, faint, and the same F sliding to the right */
      c.save(); c.translate(238, FY); c.globalAlpha *= 0.3; letterF(c, '#d8dce8'); c.restore();
      nib(c, GOLD, 2); dash(c, true); sline(c, 244, FY + 14, 244 + 90 * g, FY + 14); dash(c, false);
      c.save(); c.translate(238 + 90 * g, FY); letterF(c, '#7ab8f0'); c.restore();
    } else if (k === 'turn') {
      /* the F turning a quarter turn about the gold point at its foot */
      var px = MX - 6, py = FY - 10;
      c.save(); c.translate(px, py); c.globalAlpha *= 0.3; letterF(c, '#d8dce8'); c.restore();
      c.save(); c.translate(px, py); c.rotate(g * Math.PI / 2); letterF(c, '#f0a05a'); c.restore();
      nib(c, GOLD, 2); dash(c, true); c.beginPath(); c.arc(px, py, 50, -Math.PI / 2, -Math.PI / 2 + g * Math.PI / 2); c.stroke(); dash(c, false);
      c.fillStyle = GOLD; circ(c, px, py, 5);
    } else {
      /* the F flipping over the dashed mirror line */
      nib(c, GOLD, 2); dash(c, true); sline(c, MX, 150, MX, 262); dash(c, false);
      c.save(); c.translate(MX - 54, FY); letterF(c, '#a0e070'); c.restore();
      c.save(); c.translate(MX, FY); c.scale(1 - 2 * g, 1); c.translate(-54, 0); c.globalAlpha *= 0.5 + 0.5 * g; letterF(c, '#a0e070'); c.restore();
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], MX, 282);
    c.fillStyle = '#cfd6e8'; c.fillText(kindOf(k).name.toLowerCase(), MX, 128);
    c.globalAlpha = 1;
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  var SHORT = { slide: 'a slide', turn: 'a turn', flip: 'a flip' };
  function scene(c, C, t, play) {
    GG.dr.frame(c, BG, '#e0e4ec', true);
    GG.dr.backdrop(c, '#f2f4f8', '#e2e6ee');
    GG.dr.still(c, 'screen-transforms', 'thing', C.id, TF._dpr || 1, 18, 54, 184, 248, function (e2) { paintThing(e2, C.id); });
    board(c, C, play ? clamp((t - 0.4) / 2.2, 0, 1) : 0, t);
    if (play) GG.dr.lateLabel(c, label, t, SHORT[C.k], 110, 318);
    c.restore();
  }

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y, 11);
  }
  var effect = GG.dr.keyFx('Which move', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var TF = GG.Transforms = GG.dr.kit('transforms', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = TF.order, cardOf = TF.cardOf, kindOf = TF.kindOf;
  GG.pickTable(TF, {
    key: 'transforms', pre: 'tf', per: PER_DAY, order: order, qs: QS, facts: GG.TRANSFORM_FACTS, next: 'nextCard',
    intro: 'A shape can be moved in three ways and keep its size and shape. A translation slides it along. A rotation turns it about a point. A reflection flips it over a line, like a mirror.',
    q: 'Is it a translation, a rotation or a reflection?',
    run: 'Watch the move\u2026', more: 'And a question about moves:',
    at: 'the moves board'
  });
  GG.tableBase(TF, { label: ['MOVES', 'moves board'], prompt: ['Tap to find out about slides, turns and flips', 'Tap to look at today\u2019s moves cards'], spot: [159, 1180, 300, 7, true, 2], key: 'transforms', pre: 'tf', hint: 'Near here there is a moves board. Is each one a slide, a turn or a flip?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a board with an F and its mirror image, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.strokeStyle = GOLD; c.lineWidth = 1; c.beginPath(); c.moveTo(0, -44); c.lineTo(0, -18); c.stroke();
      c.fillStyle = '#a0e070'; c.fillRect(-12, -40, 4, 18); c.fillRect(-12, -40, 9, 4); c.fillRect(-12, -33, 7, 3);
      c.fillRect(8, -40, 4, 18); c.fillRect(3, -40, 9, 4); c.fillRect(5, -33, 7, 3);
    }], draw: ['tf-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
