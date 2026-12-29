/* Guin's Garden - v1.389: Peak, ridge, valley or saddle?

   A hill shapes board, four shapes that hilly land makes and how a map
   shows them with contour lines: on the left of the card, a picture of
   something about one of them: peak (its contour lines make rings inside
   rings, like a target; from its very top every step goes downhill; how
   much it stands out is measured down to the lowest point you must cross
   to reach higher ground), ridge (long and narrow, its sides sloping
   away from a narrow crest; rain on each side runs off different ways;
   its contour lines run side by side, one set on each side), valley (on
   a map the contour lines bend into Vs that point upstream; often a river
   runs from one end to the other; a river cuts a V shape and a glacier a
   U) or saddle (the lowest place on the high ground joining two summits;
   the land rises in front and behind and falls away to each side; roads,
   tracks and railways over mountains often cross there); on the right,
   four little windows, where the card's one lights up in gold and comes
   to life. Each day three cards come up, one at a time, out of twelve,
   and she says which it is. The landscape boards have glaciers, deserts,
   coasts and grasslands, and a map board has the key, scale and compass
   rose, but none on the shapes of hills.
   Checked (December 2026):
   - Ordnance Survey MapZone, Relief and Contours: contour lines join
     points of equal height and never cross; close together, the land is
     steep; far apart, flatter; usually drawn at 10 metre intervals on a
     1:50 000 map and 5 metre intervals on a 1:25 000 map; U-shaped and
     V-shaped valleys.
   - Wikipedia, Summit: a point higher than all the points immediately
     around it; peak means the same.
   - Physical Geology Lab (Virginia), Topographic Features: hills have
     contour lines in concentric curves, like a target from above; ridges
     have contour lines parallel to each other on each side; in valleys
     the Vs point upstream.
   - LibreTexts, Contour Lines: where contour lines cross a stream valley
     they form a V whose point is upstream, so the water flows the other
     way; closely spaced lines mean a steep slope.
   - Wikipedia, Ridge: a long, narrow, raised landform whose sides slope
     away from a narrow top, the crest.
   - Wikipedia, Drainage divide: raised land that separates neighbouring
     drainage basins; on a continental divide the water on each side
     flows to different oceans.
   - Wikipedia, Valley: a long low area between hills or mountains,
     typically with a river or stream running from one end to the other;
     river valleys tend to be V-shaped, glacial valleys U-shaped, with
     steep walls and a fairly flat floor.
   - Wikipedia, Saddle (landform): the lowest area between two highlands,
     on the line of the drainage divide joining the peaks; it curves up in
     one direction and down in another; it is the likely high point of a
     pass if a track, road or railway crosses it; the height of a summit
     above its highest saddle measures its prominence.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.hillshapes = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(48,64,44,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9525;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'pk', name: 'Peak', short: 'Peak', secret: 'Highest point around' },
    { id: 'rg', name: 'Ridge', short: 'Ridge', secret: 'A long, narrow crest' },
    { id: 'vl', name: 'Valley', short: 'Valley', secret: 'Long, low land' },
    { id: 'sd', name: 'Saddle', short: 'Saddle', secret: 'Dip between tops' }
  ];
  var CARDS = [
    { id: 'target', k: 'pk', name: 'Like a target', ask: 'On a map, the contour lines around it make rings inside rings, like a target.',
      says: 'Peak! The smallest ring is at the very top.' },
    { id: 'nowhere', k: 'pk', name: 'Nowhere higher', ask: 'From its very top, every step you take goes downhill.',
      says: 'Peak! It is higher than all the land right around it.' },
    { id: 'standing', k: 'pk', name: 'Standing out', ask: 'How much it stands out is measured from its top down to the lowest point you must cross to reach higher ground.',
      says: 'Peak! That height is called its prominence.' },
    { id: 'crest', k: 'rg', name: 'A narrow top', ask: 'It is long and narrow, and its sides slope away from a narrow top called the crest.',
      says: 'Ridge! Walk along it and the ground falls away on both sides.' },
    { id: 'rainparts', k: 'rg', name: 'Rain parts ways', ask: 'Rain landing on one side of it runs off one way, and rain on the other side runs off the other way.',
      says: 'Ridge! It can be a drainage divide, between land that drains to one river and land that drains to another.' },
    { id: 'sidelines', k: 'rg', name: 'Lines side by side', ask: 'On a map, its contour lines run side by side, one set along each side of it.',
      says: 'Ridge! The lines show the land falling away on both sides.' },
    { id: 'vees', k: 'vl', name: 'Vs on the map', ask: 'Where a stream runs through it, the contour lines on a map bend into Vs that point upstream.',
      says: 'Valley! The stream flows the opposite way to where the Vs point.' },
    { id: 'streambed', k: 'vl', name: 'A stream below', ask: 'It is a long, low place between hills, and often a river runs from one end of it to the other.',
      says: 'Valley! Rivers often flow along the bottom.' },
    { id: 'vandu', k: 'vl', name: 'V or U', ask: 'A river cuts it into a V shape, but a glacier wears it into a U shape.',
      says: 'Valley! A glacier leaves it with steep sides and a fairly flat floor.' },
    { id: 'joining', k: 'sd', name: 'Joining two summits', ask: 'It is the lowest place on the high ground that joins two summits.',
      says: 'Saddle! From there the ground rises towards each top.' },
    { id: 'uptwo', k: 'sd', name: 'Up two ways', ask: 'Standing here, the land rises in front of you and behind you, and falls away to your left and right.',
      says: 'Saddle! A saddle for riding a horse curves in the same way.' },
    { id: 'across', k: 'sd', name: 'A way across', ask: 'Roads, tracks and railways over mountains often cross at this low point.',
      says: 'Saddle! It is the highest point of the way over, which is called a pass.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'closeq', q: 'What do contour lines that are close together on a map tell you?',
      opts: ['The ground is steep', 'The ground is flat', 'There is a lake'], right: 0,
      why: 'Close together, they show land that slopes sharply and would be steep to climb.' },
    { id: 'vq', q: 'Where contour lines cross a stream valley, which way does the V point?',
      opts: ['Upstream', 'Downstream', 'Towards the sea'], right: 0,
      why: 'The V points upstream, so the water flows the other way.' },
    { id: 'targetq', q: 'What do the contour lines around a round hill look like from above?',
      opts: ['Rings inside rings', 'Straight lines', 'Zigzags'], right: 0,
      why: 'They make rings inside rings, like a target.' },
    { id: 'crestq', q: 'What is the narrow top of a ridge called?',
      opts: ['The crest', 'The floor', 'The mouth'], right: 0,
      why: 'The sides of a ridge slope away from its narrow top, the crest.' },
    { id: 'saddleq', q: 'What is a saddle, in hilly land?',
      opts: ['The lowest place between two summits', 'A flat top on a mountain', 'The bottom of a valley'], right: 0,
      why: 'A saddle is the lowest place on the high ground that joins two summits.' },
    { id: 'gapq', q: 'On a map with a scale of 1 to 25,000, how far apart in height are its contour lines usually drawn?',
      opts: ['5 metres', '10 metres', '50 metres'], right: 0,
      why: 'They are usually 5 metres apart on a 1 to 25,000 map, and 10 metres apart on a 1 to 50,000 map.' },
    { id: 'divideq', q: 'What does a drainage divide separate?',
      opts: ['Land that drains to different rivers', 'Two kinds of rock', 'Day and night'], right: 0,
      why: 'A drainage divide is raised land between the land that drains one way and the land that drains another.' },
    { id: 'promq', q: 'What do you call how much a hill stands out above the land around it?',
      opts: ['Its prominence', 'Its steepest climbing height', 'Its shadow length'], right: 0,
      why: 'Its prominence is measured from its top down to its highest saddle.' }
  ];
  GG.HILLSHAPES_FACTS = [
    'Contour lines on a map join places that are the same height, and they never cross.',
    'Where contour lines are close together the land is steep, and where they are far apart it is flatter.',
    'On a map with a scale of 1 to 25,000, contour lines are usually drawn 5 metres apart in height, and on a 1 to 50,000 map, 10 metres apart.',
    'A summit, or peak, is a point higher than all the land right around it.',
    'Round hills have contour lines that look like a target from above.',
    'A ridge is a long, narrow, raised landform whose sides slope away from a narrow top, called the crest.',
    'A drainage divide is raised land that separates the land draining one way from the land draining another. On the biggest ones, the water on each side flows to different oceans.',
    'A valley is a long, low area between hills or mountains, and often a river or stream runs from one end to the other.',
    'River valleys tend to be V-shaped, and valleys worn by glaciers are U-shaped, with steep walls and a fairly flat floor.',
    'Where contour lines cross a stream valley, they make a V that points upstream, so the water flows the other way.',
    'A saddle is the lowest place between two summits, on the high ground that joins them.',
    'At a saddle, the land curves up in one direction and down in the other.',
    'Roads, tracks and railways over mountains often cross at a saddle, the highest point of the pass.',
    'How much a hill stands out, its prominence, is measured from its top down to its highest saddle.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#30402c', BROWN = '#a8743a', MAPBG = '#f4efd8';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function poly(c, pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  /* a smooth outline of land through the points given, filled down to bottom */
  /* (a smooth curve that passes through every point, so a top is where its point says) */
  function curveThrough(c, pts) {
    var n = pts.length / 2, P = function (i) { i = Math.max(0, Math.min(n - 1, i)); return [pts[2 * i], pts[2 * i + 1]]; };
    for (var i = 0; i < n - 1; i++) {
      var p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
      c.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
    }
  }
  function land(c, pts, bottom, col) {
    c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], bottom); c.lineTo(pts[0], pts[1]);
    curveThrough(c, pts);
    c.lineTo(pts[pts.length - 2], bottom); c.closePath(); c.fill();
  }
  /* the height of a land outline at x, by straight lines between its points */
  function heightAt(pts, x) {
    /* along the same smooth curve that land() draws */
    var n = pts.length / 2, P = function (i) { i = Math.max(0, Math.min(n - 1, i)); return [pts[2 * i], pts[2 * i + 1]]; };
    for (var i = 0; i < n - 1; i++) {
      var p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
      if (x < p1[0] || x > p2[0]) continue;
      var c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      var bz = function (u, k) { var m = 1 - u; return m * m * m * p1[k] + 3 * m * m * u * c1[k] + 3 * m * u * u * c2[k] + u * u * u * p2[k]; };
      var lo = 0, hi = 1;
      for (var j = 0; j < 30; j++) { var mid = (lo + hi) / 2; if (bz(mid, 0) < x) lo = mid; else hi = mid; }
      return bz((lo + hi) / 2, 1);
    }
    return pts[pts.length - 1];
  }
  /* a little walker, its feet at (x, y), s tall, its legs swinging by step */
  function walker(c, x, y, s, step) {
    var sw = Math.sin(step || 0) * s * 0.18;
    nib(c, '#3a4a6a', s * 0.1); sline(c, x, y - s * 0.45, x - sw, y); sline(c, x, y - s * 0.45, x + sw, y);
    nib(c, '#e86a3a', s * 0.16); sline(c, x, y - s * 0.45, x, y - s * 0.78);
    c.fillStyle = '#f2c8a8'; circ(c, x, y - s * 0.9, s * 0.12);
  }
  /* a small car, its middle at (x, y), tilted by a */
  function car(c, x, y, a, s) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = '#3a6ac8'; GG.roundRect(c, -8 * s, -7 * s, 16 * s, 5 * s, 2 * s); c.fill();
    c.fillStyle = '#5a8ae8'; GG.roundRect(c, -5 * s, -10 * s, 9 * s, 4 * s, 1.5 * s); c.fill();
    c.fillStyle = '#2a2e38'; circ(c, -5 * s, -2 * s, 2 * s); circ(c, 5 * s, -2 * s, 2 * s);
    c.restore();
  }
  /* a map, with its pale paper */
  function mapPaper(c, x, y, w, h) {
    c.fillStyle = MAPBG; c.fillRect(x, y, w, h);
    nib(c, 'rgba(120,150,110,0.25)', 1); for (var i = 1; i < 4; i++) { sline(c, x + i * w / 4, y, x + i * w / 4, y + h); sline(c, x, y + i * h / 4, x + w, y + i * h / 4); }
  }
  /* closed rings round (x, y), n of them, the outer one rx by ry */
  function rings(c, x, y, rx, ry, n, wob) {
    nib(c, BROWN, 2);
    for (var i = 0; i < n; i++) {
      var f = 1 - i / n; c.beginPath();
      for (var k = 0; k <= 48; k++) { var a = k / 48 * TAU, r = 1 + (wob || 0) * Math.sin(a * 3 + i); var px = x + Math.cos(a) * rx * f * r, py = y + Math.sin(a) * ry * f * r; if (k) c.lineTo(px, py); else c.moveTo(px, py); }
      c.stroke();
    }
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var SKY0 = '#bfe0f2', SKY1 = '#eaf5fa', HILL = '#7fb86a', HILLD = '#5f9a4e', ROCK = '#9a9488';
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, P;
    if (id === 'target') {
      mapPaper(c, 18, 54, 184, 248);
      rings(c, 110, 160, 80, 70, 5, 0.06);
      c.fillStyle = '#8a4a2a'; circ(c, 110, 160, 3);
      tag(c, 'like a target', 110, 282);
    } else if (id === 'nowhere') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      P = [18, 270, 60, 220, 110, 110, 160, 210, 202, 268];
      land(c, P, 302, HILL);
      poly(c, [96, 128, 110, 110, 124, 128, 116, 132, 104, 132], '#f6f8fa');
      walker(c, 110, 112, 24, 0);
      nib(c, '#e86a3a', 3);
      c.beginPath(); c.moveTo(92, 132); c.lineTo(70, 172); c.stroke(); c.beginPath(); c.moveTo(128, 132); c.lineTo(150, 172); c.stroke();
      poly(c, [66, 180, 64, 166, 76, 172], '#e86a3a'); poly(c, [154, 180, 144, 172, 156, 166], '#e86a3a');
      tag(c, 'nowhere higher', 110, 282);
    } else if (id === 'standing') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      P = [18, 250, 50, 160, 80, 96, 112, 183, 150, 140, 180, 196, 202, 240];
      land(c, P, 302, HILL);
      /* from the lower top down to the dip you must cross to reach the higher one */
      nib(c, 'rgba(40,60,40,0.6)', 1.6); c.setLineDash([5, 5]); sline(c, 100, 183, 172, 183); c.setLineDash([]);
      nib(c, '#3a6ac8', 3); sline(c, 160, 146, 160, 178);
      poly(c, [160, 140, 154, 150, 166, 150], '#3a6ac8'); poly(c, [160, 184, 154, 174, 166, 174], '#3a6ac8');
      tag(c, 'standing out', 110, 282);
    } else if (id === 'crest') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      /* a long ridge seen from the side, going off into the distance */
      P = [18, 170, 50, 140, 90, 128, 130, 134, 170, 126, 202, 138];
      land(c, P, 302, HILL);
      nib(c, HILLD, 2); for (i = 0; i < 8; i++) sline(c, 30 + i * 22, 150 + (i % 3) * 3, 22 + i * 22, 250);
      nib(c, GOLD, 3); c.beginPath(); c.moveTo(P[0], P[1]); curveThrough(c, P); c.stroke();
      walker(c, 110, 131, 26, 0.6);
      tag(c, 'a narrow top', 110, 282);
    } else if (id === 'rainparts') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      P = [18, 260, 70, 190, 110, 120, 150, 190, 202, 260];
      land(c, P, 302, HILL);
      c.fillStyle = '#4a8ae8';
      for (i = 0; i < 7; i++) ell(c, 80 + i * 10, 72 + (i % 2) * 14, 2.2, 4.5);
      nib(c, '#3a6ac8', 3);
      c.beginPath(); c.moveTo(104, 132); c.quadraticCurveTo(80, 170, 44, 222); c.stroke();
      c.beginPath(); c.moveTo(116, 132); c.quadraticCurveTo(140, 170, 176, 222); c.stroke();
      poly(c, [38, 232, 42, 214, 52, 224], '#3a6ac8'); poly(c, [182, 232, 168, 224, 178, 214], '#3a6ac8');
      tag(c, 'rain parts ways', 110, 282);
    } else if (id === 'sidelines') {
      mapPaper(c, 18, 54, 184, 248);
      nib(c, BROWN, 2);
      for (i = 0; i < 4; i++) {
        var o = 14 + i * 16;
        c.beginPath(); c.moveTo(18, 166 - o); c.bezierCurveTo(70, 160 - o, 150, 172 - o, 202, 164 - o); c.stroke();
        c.beginPath(); c.moveTo(18, 166 + o); c.bezierCurveTo(70, 160 + o, 150, 172 + o, 202, 164 + o); c.stroke();
      }
      nib(c, 'rgba(232,106,58,0.7)', 2); c.setLineDash([6, 5]); c.beginPath(); c.moveTo(18, 166); c.bezierCurveTo(70, 160, 150, 172, 202, 164); c.stroke(); c.setLineDash([]);
      tag(c, 'lines side by side', 110, 282);
    } else if (id === 'vees') {
      mapPaper(c, 18, 54, 184, 248);
      nib(c, BROWN, 2);
      for (i = 0; i < 5; i++) {
        var yy = 100 + i * 34;
        c.beginPath(); c.moveTo(18, yy); c.lineTo(84, yy + 6); c.lineTo(110, yy - 26); c.lineTo(136, yy + 6); c.lineTo(202, yy); c.stroke();
      }
      /* the stream, flowing down the page, away from where the Vs point */
      nib(c, '#3a7ae8', 4); c.beginPath(); c.moveTo(110, 60); c.bezierCurveTo(106, 140, 114, 200, 110, 262); c.stroke();
      poly(c, [110, 272, 102, 258, 118, 258], '#3a7ae8');
      tag(c, 'Vs on the map', 110, 282);
    } else if (id === 'streambed') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      land(c, [18, 110, 50, 130, 90, 220, 110, 226], 302, HILLD);
      land(c, [110, 226, 130, 220, 170, 130, 202, 110], 302, HILL);
      c.fillStyle = '#4a8ae8'; ell(c, 110, 232, 26, 7);
      nib(c, 'rgba(255,255,255,0.7)', 1.6); sline(c, 98, 232, 106, 232); sline(c, 114, 234, 122, 234);
      tag(c, 'a stream below', 110, 282);
    } else if (id === 'vandu') {
      backdrop(c, 18, 54, 184, 248, '#eef4f0', '#f6f8f4');
      /* two valleys cut through, side by side: a river's V and a glacier's U */
      poly(c, [24, 100, 54, 100, 63, 190, 72, 100, 100, 100, 100, 250, 24, 250], HILL);
      c.fillStyle = '#4a8ae8'; ell(c, 63, 188, 5, 3);
      c.fillStyle = HILL; c.beginPath(); c.moveTo(120, 100); c.lineTo(138, 100); c.lineTo(140, 170); c.quadraticCurveTo(142, 196, 162, 196); c.quadraticCurveTo(182, 196, 184, 170); c.lineTo(186, 100); c.lineTo(198, 100); c.lineTo(198, 250); c.lineTo(120, 250); c.closePath(); c.fill();
      words(c, 'V', 62, 80, 26, INK); words(c, 'U', 162, 80, 26, INK);
      tag(c, 'V or U', 110, 282);
    } else if (id === 'joining') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      P = [18, 250, 50, 110, 110, 180, 170, 100, 202, 240];
      land(c, P, 302, HILL);
      poly(c, [40, 128, 50, 110, 60, 128], '#f6f8fa'); poly(c, [159, 120, 170, 100, 181, 120], '#f6f8fa');
      nib(c, GOLD, 3); c.beginPath(); c.arc(110, 178, 12, 0, TAU); c.stroke();
      tag(c, 'joining two summits', 110, 282);
    } else if (id === 'uptwo') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      /* a saddle of land seen from the front: up to the tops on each side, down in front */
      P = [18, 120, 60, 150, 110, 186, 160, 150, 202, 120];
      land(c, P, 302, HILL);
      c.fillStyle = HILLD; c.beginPath(); c.moveTo(70, 302); c.quadraticCurveTo(110, 200, 150, 302); c.closePath(); c.fill();
      walker(c, 110, 188, 26, 0);
      nib(c, '#e86a3a', 3);
      sline(c, 92, 178, 62, 158); sline(c, 128, 178, 158, 158); sline(c, 110, 198, 110, 236);
      poly(c, [56, 154, 70, 154, 64, 166], '#e86a3a'); poly(c, [164, 154, 150, 154, 156, 166], '#e86a3a'); poly(c, [110, 244, 104, 232, 116, 232], '#e86a3a');
      tag(c, 'up two ways', 110, 282);
    } else if (id === 'across') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      P = [18, 240, 46, 100, 110, 170, 174, 96, 202, 230];
      land(c, P, 302, HILL);
      nib(c, '#a89878', 6); c.beginPath(); c.moveTo(30, 296); c.quadraticCurveTo(70, 250, 70, 220); c.quadraticCurveTo(90, 200, 110, 176); c.quadraticCurveTo(130, 200, 150, 222); c.quadraticCurveTo(150, 250, 190, 296); c.stroke();
      car(c, 88, 202, -0.6, 1.3);
      tag(c, 'a way across', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#30402c';
  var IX = { pk: 238, rg: 284, vl: 330, sd: 376 }, IY = 86;
  var WX = { pk: 222, rg: 310, vl: 222, sd: 310 }, WY = { pk: 140, rg: 140, vl: 206, sd: 206 }, WW = 84, WH = 62;
  var PKL = [0, 58, 20, 44, 42, 10, 64, 40, 84, 58], RGL = [0, 30, 20, 22, 42, 20, 64, 22, 84, 28], SDL = [0, 54, 16, 16, 42, 34, 68, 14, 84, 50];
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far up the slope the walker has climbed, 0 at the foot to 1 at the top */
  function climb(t) { return ease(clamp(beat(t) / 0.75, 0, 1)); }
  /* how far along the crest the walker has gone, 0 to 1 */
  function along(t) { return beat(t); }
  /* how far the river's ripples have moved along, 0 to 1 */
  function flow(t) { return beat(t); }
  /* how far over the dip the car has driven, 0 to 1 */
  function drive(t) { return clamp(beat(t) / 0.9, 0, 1); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    backdrop(c, x, y, WW, WH, SKY0, SKY1);
    var shift = function (P) { var Q = []; for (var i = 0; i < P.length; i += 2) Q.push(x + P[i], y + P[i + 1]); return Q; };
    if (k === 'pk') {
      var Q = shift(PKL); land(c, Q, y + WH, HILL);
      var u = lit ? climb(t) : 0, wx = x + 6 + u * 36, wy = heightAt(Q, wx);
      if (lit) walker(c, wx, wy, 12, beat(t) * 30);
    } else if (k === 'rg') {
      var R = shift(RGL); land(c, R, y + WH, HILL);
      nib(c, HILLD, 1.4); for (var i = 0; i < 5; i++) sline(c, x + 8 + i * 17, y + 30, x + 4 + i * 17, y + WH);
      if (lit) { var ax = x + 4 + along(t) * 76; walker(c, ax, heightAt(R, ax), 12, beat(t) * 30); }
    } else if (k === 'vl') {
      land(c, [x, y + 6, x + 22, y + 18, x + 38, y + 46, x + 42, y + 48], y + WH, HILLD);
      land(c, [x + 42, y + 48, x + 46, y + 46, x + 62, y + 18, x + 84, y + 6], y + WH, HILL);
      c.fillStyle = '#4a8ae8'; ell(c, x + 42, y + 50, 12, 4);
      if (lit) { nib(c, 'rgba(255,255,255,0.8)', 1.4); for (var j = 0; j < 3; j++) { var fx = x + 32 + ((flow(t) + j / 3) % 1) * 20; sline(c, fx, y + 50, fx + 4, y + 50); } }
    } else {
      var S = shift(SDL); land(c, S, y + WH, HILL);
      nib(c, '#a89878', 3); c.beginPath(); c.moveTo(x + 4, y + WH); c.quadraticCurveTo(x + 30, y + 36, x + 42, y + 34); c.quadraticCurveTo(x + 54, y + 36, x + 80, y + WH); c.stroke();
      if (lit) {
        var d = drive(t), cx = x + 8 + d * 68, cy;
        if (d < 0.5) { var a1 = d / 0.5; cy = y + WH - (WH - 34) * Math.sin(a1 * Math.PI / 2); } else { var a2 = (d - 0.5) / 0.5; cy = y + 34 + (WH - 34) * (1 - Math.cos(a2 * Math.PI / 2)); }
        car(c, cx, cy, d < 0.5 ? -0.45 * (1 - d / 0.5) : 0.45 * ((d - 0.5) / 0.5), 0.6);
      }
    }
    c.restore();
  }
  var SAY = { pk: 'a walker on the top', rg: 'a walk along the crest', vl: 'a river along the floor', sd: 'a road over the dip' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-hillshapes', BG, 0.6, function (e2) {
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

  /* the key at the side: a little drawing of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.fillStyle = '#e6f2f8'; c.fillRect(x - 15, y - 15, 30, 30);
    if (k === 'pk') land(c, [x - 15, y + 12, x - 6, y + 2, x, y - 10, x + 6, y + 2, x + 15, y + 12], y + 15, HILL);
    else if (k === 'rg') land(c, [x - 15, y + 2, x - 6, y - 4, x + 4, y - 5, x + 15, y - 2], y + 15, HILL);
    else if (k === 'vl') { land(c, [x - 15, y - 8, x - 4, y + 4, x, y + 8], y + 15, HILLD); land(c, [x, y + 8, x + 4, y + 4, x + 15, y - 8], y + 15, HILL); c.fillStyle = '#4a8ae8'; ell(c, x, y + 9, 4, 1.8); }
    else land(c, [x - 15, y + 6, x - 9, y - 9, x, y + 1, x + 9, y - 9, x + 15, y + 6], y + 15, HILL);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which landform is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.HillShapes = GG.dr.kit('hillshapes', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.climb = climb; SET.along = along; SET.flow = flow; SET.drive = drive;
  GG.pickTable(SET, {
    key: 'hillshapes', pre: 'ut', per: PER_DAY, order: order, qs: QS, facts: GG.HILLSHAPES_FACTS, next: 'nextCard',
    intro: 'Hilly land makes four shapes again and again: peaks, ridges, valleys and saddles. A map shows them with contour lines.',
    q: 'Which landform is it?',
    run: 'Off to find out\u2026', more: 'And a question about hills and maps:',
    at: 'the hill shapes board'
  });
  GG.tableBase(SET, { label: ['HILLS', 'hill shapes board'], prompt: ['Tap to look at the shapes of hills', 'Tap to look at today\u2019s hill cards'], spot: [316, -1180, 300, 14, true, 2], key: 'hillshapes', pre: 'ut', hint: 'Near here there is a hill shapes board. Is each card about a peak, a ridge, a valley or a saddle?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with two green hills on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#30402c'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#bfe0f2'; c.fillRect(-15, -47, 30, 28);
      c.fillStyle = '#7fb86a'; c.beginPath(); c.moveTo(-15, -19); c.lineTo(-7, -40); c.lineTo(0, -30); c.lineTo(7, -43); c.lineTo(15, -19); c.closePath(); c.fill();
    }], draw: ['ut-stage', GG.dr.scene(SET, 'screen-hillshapes', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
