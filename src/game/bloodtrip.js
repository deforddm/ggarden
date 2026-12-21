/* Guin's Garden - v1.141: The blood's round trip.

   A table with a big chart of the girl's heart, lungs and blood vessels.
   Each day three puzzles come up, one at a time: where a drop of blood
   goes next on its trip round the body (to the lungs, back to the heart,
   or out to the body), or which kind of blood vessel carries it (an
   artery, a vein or a capillary). Then she watches the drop go, turning
   from low in oxygen to rich in oxygen in the lungs, and back again in a
   muscle.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Function of blood vessels": blood
     vessels transport blood all around the body, to and from the heart;
     arteries are blood vessels that carry blood away from the heart, and
     most deliver blood rich in oxygen; veins carry blood back to the
     heart, and most return blood low in oxygen; blood is always red, and
     diagrams colour vessels differently only to tell them apart (pupils
     may think blood can be red or blue); blood is pumped around the body
     by the heart; blood transports oxygen and nutrients.
   - KidsHealth (Nemours), "Your child's heart": the pulmonary artery
     carries blood to the lungs and the aorta carries blood to the body; at
     the lungs the blood picks up oxygen and drops off carbon dioxide, then
     returns to the heart; arteries carry blood away from the heart and
     veins carry it back; capillaries are tiny blood vessels that connect
     very small arteries to very small veins, and through them oxygen is
     delivered to the cells; the heart has four chambers, two on the top
     and two on the bottom.
   - US National Library of Medicine, "Circulation Station": the right
     ventricle pumps oxygen-poor blood to the lungs and the left ventricle
     pumps oxygen-rich blood out to the body; red blood cells pick up
     oxygen in the lungs and deliver it; the blood carries carbon dioxide
     back to the lungs, where it is breathed out; capillary walls are thin
     enough for oxygen to pass through.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.bloodtrip = { days, right (days with all three right),
   best, day, got (that day's answers: puzzle id -> 'lungs', 'heart',
   'body', 'artery', 'vein' or 'capillary'), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the rock shelf */
  var WAIT = 2085;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var GOES = [
    { id: 'lungs', name: 'To the lungs' },
    { id: 'heart', name: 'Back to the heart' },
    { id: 'body', name: 'Out to the body' }
  ];
  var TUBES = [
    { id: 'artery', name: 'An artery' },
    { id: 'vein', name: 'A vein' },
    { id: 'capillary', name: 'A capillary' }
  ];
  /* kind: 'next' (where it goes) or 'tube' (which blood vessel); path: the
     part of the chart the drop runs along; rich: oxygen at the start and end */
  var STOPS = [
    { id: 'fromBody', kind: 'next', name: 'Back from the body', right: 'lungs', path: 'toLungs', rich: [0, 1],
      ask: 'A drop of blood, low in oxygen, has come back from the body into the right side of her heart. Where does the heart pump it next?',
      says: 'To the lungs! The right side of the heart pumps blood low in oxygen to the lungs, where it picks up oxygen.' },
    { id: 'inLungs', kind: 'next', name: 'In the lungs', right: 'heart', path: 'fromLungs', rich: [1, 1],
      ask: 'In the lungs, the drop picks up oxygen and drops off carbon dioxide, to be breathed out. Where does it go next?',
      says: 'Back to the heart! Blood rich in oxygen goes from the lungs back into the left side of the heart.' },
    { id: 'readyBody', kind: 'next', name: 'Ready for the body', right: 'body', path: 'toBody', rich: [1, 0],
      ask: 'The drop, rich in oxygen, is in the left side of her heart. Where does the heart pump it next?',
      says: 'Out to the body! The left side of the heart pumps blood rich in oxygen out to the rest of the body.' },
    { id: 'inMuscle', kind: 'next', name: 'In a leg muscle', right: 'heart', path: 'fromBody', rich: [0, 0],
      ask: 'In a leg muscle, the drop passes its oxygen to the muscle and picks up carbon dioxide. Where does it go next?',
      says: 'Back to the heart! Blood low in oxygen goes back to the heart, and then round to the lungs again.' },
    { id: 'away', kind: 'tube', name: 'Away from the heart', right: 'artery', path: 'toBody', rich: [1, 1],
      ask: 'The drop is pumped away from the heart, out towards her legs. Which kind of blood vessel carries it?',
      says: 'An artery! Arteries carry blood away from the heart.' },
    { id: 'back', kind: 'tube', name: 'Back to the heart', right: 'vein', path: 'armBack', rich: [0, 0],
      ask: 'The drop flows from her hand back to the heart. Which kind of blood vessel carries it?',
      says: 'A vein! Veins carry blood back to the heart.' },
    { id: 'tiny', kind: 'tube', name: 'Tiny vessels', right: 'capillary', path: 'tiny', rich: [1, 0],
      ask: 'In the muscle, the drop squeezes through a tiny blood vessel, with walls so thin that oxygen can pass through. Which kind is it?',
      says: 'A capillary! Capillaries are tiny blood vessels that join the smallest arteries to the smallest veins. Oxygen passes through their thin walls.' },
    { id: 'toLungsA', kind: 'tube', name: 'Off to the lungs', right: 'artery', path: 'toLungs', rich: [0, 0],
      ask: 'The drop is pumped from the heart to the lungs. Which kind of blood vessel carries it?',
      says: 'An artery! Every artery carries blood away from the heart, even the one to the lungs, whose blood is low in oxygen.' }
  ];
  var RUN = 3.4, HOLD = 2.4;

  var QS = [
    { id: 'pump', q: 'What does the heart do?',
      opts: ['It pumps blood around the body', 'It takes air into the body', 'It cleans the germs out of blood'], right: 0,
      why: 'The heart pumps blood around the body, through the blood vessels.' },
    { id: 'red', q: 'What colour is blood?',
      opts: ['Always red', 'Always blue', 'Red or blue, it depends'], right: 0,
      why: 'Blood is always red. Diagrams often colour blood vessels red and blue just to tell them apart.' },
    { id: 'oxygen', q: 'Where does blood pick up oxygen?',
      opts: ['In the lungs', 'In the heart', 'In the muscles'], right: 0,
      why: 'Blood picks up oxygen in the lungs, and carries it to the rest of the body.' },
    { id: 'artery', q: 'Which way do arteries carry blood?',
      opts: ['Away from the heart', 'Back to the heart', 'Into the lungs only'], right: 0,
      why: 'Arteries carry blood away from the heart.' },
    { id: 'vein', q: 'Which way do veins carry blood?',
      opts: ['Back to the heart', 'Away from the heart', 'Out of the lungs only'], right: 0,
      why: 'Veins carry blood back to the heart.' },
    { id: 'capillary', q: 'What are capillaries?',
      opts: ['Tiny blood vessels', 'Parts of the lungs', 'The heart\u2019s four rooms'], right: 0,
      why: 'Capillaries are tiny blood vessels that join the smallest arteries to the smallest veins.' },
    { id: 'chambers', q: 'How many chambers does the heart have?',
      opts: ['Four', 'Two', 'Six'], right: 0,
      why: 'The heart has four chambers, two at the top and two at the bottom.' },
    { id: 'breathe', q: 'In the lungs, what does blood drop off, to be breathed out?',
      opts: ['Carbon dioxide', 'Oxygen', 'Water'], right: 0,
      why: 'In the lungs, blood drops off carbon dioxide, which is breathed out, and picks up oxygen.' }
  ];

  GG.BLOODTRIP_FACTS = [
    'The heart pumps blood around the body, through tubes called blood vessels.',
    'The right side of the heart pumps blood to the lungs. There the blood picks up oxygen, and drops off carbon dioxide, which is breathed out.',
    'Blood rich in oxygen goes back to the heart, and the left side of the heart pumps it out to the rest of the body.',
    'Arteries carry blood away from the heart, and veins carry it back. Capillaries are tiny blood vessels that join the smallest arteries to the smallest veins.',
    'Oxygen passes from the blood to the body through the thin walls of the capillaries.',
    'The heart has four chambers, two at the top and two at the bottom.',
    'Blood is always red. Diagrams often colour blood vessels red and blue just to tell them apart.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function stopOf(id) { for (var i = 0; i < STOPS.length; i++) if (STOPS[i].id === id) return STOPS[i]; return null; }
  function answersOf(S) { return S.kind === 'next' ? GOES : TUBES; }
  function nameOf(S, id) { var A = answersOf(S); for (var i = 0; i < A.length; i++) if (A[i].id === id) return A[i].name; return ''; }
  /* today's three: at least one of each kind, and three different answers */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('bloodtrip-order', STOPS.length) : STOPS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var S = STOPS[o[i]];
      if (out.some(function (U) { return U.right === S.right; })) continue;
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.kind === S.kind; })) continue;
      out.push(S);
    }
    for (i = 0; i < o.length && out.length < PER_DAY; i++) if (out.indexOf(STOPS[o[i]]) < 0) out.push(STOPS[o[i]]);
    return out;
  }

  /* the chart: where things are (the girl faces you, so her right is on your left) */
  var HX = 300, HY = 196;              // the heart
  var LUNG_L = [258, 140], LUNG_R = [342, 140];
  var MUSCLE = [338, 334];
  var PATHS = {
    toLungs: [[290, 186], [276, 166], [262, 146], [256, 130]],
    fromLungs: [[256, 130], [300, 112], [344, 130], [326, 166], [310, 186]],
    toBody: [[310, 206], [326, 236], [338, 280], [338, 334]],
    fromBody: [[338, 334], [300, 342], [262, 334], [262, 280], [274, 236], [290, 206]],
    armBack: [[420, 262], [398, 228], [372, 200], [352, 190], [300, 190]],
    tiny: [[338, 300], [338, 334], [300, 342], [262, 334]]
  };
  function at(P, f) {
    var L = 0, seg = [], i;
    for (i = 1; i < P.length; i++) { var d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); seg.push(d); L += d; }
    var want = clamp(f, 0, 1) * L;
    for (i = 0; i < seg.length; i++) { if (want <= seg[i] || i === seg.length - 1) { var k = seg[i] ? clamp(want / seg[i], 0, 1) : 0; return [P[i][0] + (P[i + 1][0] - P[i][0]) * k, P[i][1] + (P[i + 1][1] - P[i][1]) * k]; } want -= seg[i]; }
    return P[P.length - 1];
  }
  var RICH = '#e8283a', POOR = '#8a1830';
  function tube(c, P, w, col) {
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (var i = 1; i < P.length; i++) c.lineTo(P[i][0], P[i][1]); c.stroke();
    c.lineCap = 'butt'; c.lineJoin = 'miter';
  }
  function label(c, s, x, y, col, size) {
    c.font = '800 ' + (size || 14) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(s).width + 12;
    c.fillStyle = 'rgba(255,255,255,0.9)'; c.fillRect(x - w / 2, y - 10, w, 20);
    c.fillStyle = col || '#3a3a28'; c.fillText(s, x, y);
  }
  function drop(c, x, y, rich, r) {
    r = r || 9;
    c.fillStyle = rich ? RICH : POOR;
    c.beginPath(); c.moveTo(x, y - r * 1.6); c.quadraticCurveTo(x + r * 1.1, y - r * 0.2, x, y + r); c.quadraticCurveTo(x - r * 1.1, y - r * 0.2, x, y - r * 1.6); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.6)'; ell(c, x - r * 0.3, y - r * 0.3, r * 0.22, r * 0.35, -0.4);
  }
  function arrowHead(c, P, f, col) {
    var a = at(P, f), b = at(P, Math.min(1, f + 0.04)), ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    c.fillStyle = col; c.beginPath(); c.moveTo(a[0] + Math.cos(ang) * 8, a[1] + Math.sin(ang) * 8);
    c.lineTo(a[0] + Math.cos(ang + 2.5) * 7, a[1] + Math.sin(ang + 2.5) * 7); c.lineTo(a[0] + Math.cos(ang - 2.5) * 7, a[1] + Math.sin(ang - 2.5) * 7); c.closePath(); c.fill();
  }

  /* the girl's outline, her lungs, heart and the main blood vessels */
  function chart(c, hi) {
    var i;
    c.fillStyle = '#f6efe4'; c.fillRect(0, 0, CW, CH);
    c.fillStyle = '#efe4d2'; for (i = 0; i < 9; i++) c.fillRect(0, 44 + i * 40, CW, 1.5);
    /* her arms, then her outline over the tops of them */
    var ARM = [[344, 108], [362, 160], [372, 200], [398, 228], [420, 264]];
    [1, -1].forEach(function (sd) {
      var A = ARM.map(function (q) { return [sd > 0 ? q[0] : CW - q[0], q[1]]; });
      tube(c, A, 30, '#c8a088'); tube(c, A, 24, '#f2d2b8');
    });
    c.fillStyle = '#f2d2b8'; c.strokeStyle = '#c8a088'; c.lineWidth = 3;
    c.beginPath(); c.arc(300, 64, 26, 0, TAU); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(254, 96); c.quadraticCurveTo(300, 86, 346, 96); c.lineTo(360, 230); c.quadraticCurveTo(352, 262, 346, 280);
    c.lineTo(352, 380); c.lineTo(320, 380); c.lineTo(304, 290); c.lineTo(296, 290); c.lineTo(280, 380); c.lineTo(248, 380); c.lineTo(254, 280);
    c.quadraticCurveTo(248, 262, 240, 230); c.closePath(); c.fill(); c.stroke();
    /* lungs */
    c.fillStyle = '#f4a8b0'; ell(c, LUNG_L[0], LUNG_L[1], 32, 46, 0.12); ell(c, LUNG_R[0], LUNG_R[1], 32, 46, -0.12);
    c.strokeStyle = 'rgba(180,80,96,0.5)'; c.lineWidth = 1.5;
    [LUNG_L, LUNG_R].forEach(function (L, k) { for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(L[0], L[1] - 30); c.lineTo(L[0] + (k ? 1 : -1) * (i - 1.5) * 10, L[1] + 20 + i * 4); c.stroke(); } });
    /* the vessels: all red, the ones from the heart a little brighter */
    tube(c, [[290, 186], [262, 146], [256, 120]], 7, '#b03040');
    tube(c, [[256, 130], [300, 112], [344, 130], [310, 186]], 7, '#d84050');
    tube(c, PATHS.toBody, 9, hi === 'artery' ? '#ff5060' : '#d84050');
    tube(c, PATHS.fromBody.slice(2), 9, hi === 'vein' ? '#c04058' : '#a02840');
    tube(c, [[300, 190], [352, 190], [372, 200], [398, 228], [420, 262]], 6, hi === 'vein' ? '#c04058' : '#a02840');
    tube(c, [[300, 342], [338, 334]], 5, '#c03848'); tube(c, [[300, 342], [262, 334]], 5, '#c03848');
    /* the heart, her right side on your left */
    c.fillStyle = '#c8283a'; ell(c, HX - 12, HY, 18, 23, 0.25); ell(c, HX + 12, HY, 18, 23, -0.25);
    c.beginPath(); c.moveTo(HX - 27, HY + 8); c.quadraticCurveTo(HX, HY + 48, HX + 27, HY + 8); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(HX, HY - 18); c.lineTo(HX, HY + 28); c.stroke();
    /* the muscle */
    c.fillStyle = 'rgba(200,90,90,0.35)'; ell(c, 300, 340, 56, 16);
    /* names */
    c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#6a3a3a';
    c.fillText('lungs', 84, 120); c.fillText('heart', 84, 200); c.fillText('leg muscle', 84, 340);
    c.strokeStyle = 'rgba(106,58,58,0.6)'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(110, 120); c.lineTo(228, 132); c.moveTo(108, 200); c.lineTo(276, 198); c.moveTo(126, 340); c.lineTo(244, 340); c.stroke();
    /* her right side is on your left, as she faces you */
    c.fillText('her right side', 76, 236); c.fillText('her left side', 524, 176);
    c.beginPath(); c.moveTo(118, 236); c.lineTo(HX - 14, HY + 6); c.moveTo(484, 176); c.lineTo(HX + 14, HY - 4); c.stroke();
  }

  /* one puzzle at time f: before (play false) the drop waits at the start */
  function scene(c, S, f, play) {
    var P = PATHS[S.path], hi = S.kind === 'tube' && play ? S.right : null;
    chart(c, hi);
    if (S.path === 'tiny') {
      /* a round lens on the muscle, with the tiny vessels in it */
      var lx = 480, ly = 300, lr = 72;
      c.strokeStyle = 'rgba(80,60,60,0.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(338, 330); c.lineTo(lx - lr * 0.7, ly + lr * 0.3); c.stroke();
      c.save(); c.beginPath(); c.arc(lx, ly, lr, 0, TAU); c.clip();
      c.fillStyle = '#f2c8c0'; c.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);
      c.fillStyle = 'rgba(210,120,120,0.5)'; for (var j = 0; j < 14; j++) ell(c, lx - lr + (j * 37) % (lr * 2), ly - lr + (j * 53) % (lr * 2), 10, 7);
      tube(c, [[lx - lr, ly - 30], [lx - 20, ly - 26]], 10, RICH);
      tube(c, [[lx + 20, ly + 26], [lx + lr, ly + 30]], 10, POOR);
      for (j = 0; j < 4; j++) tube(c, [[lx - 20, ly - 26], [lx - 10 + j * 6, ly - 8 + j * 4], [lx + 8 + j * 3, ly + 6 + j * 3], [lx + 20, ly + 26]], 2.5, j % 2 ? '#c03848' : '#d84858');
      if (play) {
        var g = ease(f), dx = lx - 20 + 40 * g, dy = ly - 26 + 52 * g;
        drop(c, dx, dy, g < 0.5, 6);
        if (g > 0.2 && g < 0.8) { c.fillStyle = 'rgba(90,150,220,0.85)'; for (j = 0; j < 4; j++) ell(c, dx + 10 + j * 6 + g * 20, dy - 6 + j * 4, 2.2, 2.2); }
      } else drop(c, lx - 30, ly - 28, true, 6);
      c.restore();
      c.strokeStyle = '#6a4a4a'; c.lineWidth = 4; c.beginPath(); c.arc(lx, ly, lr, 0, TAU); c.stroke();
      if (!play) label(c, '?', lx + 40, ly - 50, '#c89020', 22);
      return;
    }
    var g2 = play ? ease(f) : 0, p = at(P, g2);
    var rich = S.rich[0] === S.rich[1] ? !!S.rich[0] : (S.path === 'toLungs' ? g2 > 0.82 : g2 < 0.85);
    if (S.path === 'toLungs' && play && g2 > 0.7) { c.fillStyle = 'rgba(90,150,220,0.7)'; for (var k = 0; k < 5; k++) ell(c, p[0] - 16 - k * 6, p[1] - 4 - k * 5 - g2 * 10, 2.4, 2.4); }
    if (play) for (var a = 0.1; a < 1; a += 0.3) arrowHead(c, P, a, hi ? '#fff8d8' : 'rgba(255,255,255,0.85)');
    drop(c, p[0], p[1], rich, 13);
    label(c, rich ? 'rich in oxygen' : 'low in oxygen', clamp(p[0], 70, 530), Math.max(52, p[1] - 30), rich ? '#b01828' : '#6a1828', 14);
    if (!play) label(c, '?', p[0] + (p[0] < 300 ? -26 : 26), p[1] + 16, '#c89020', 22);
  }

  /* ------------------------------------------------------------------ */
  var BT = GG.BloodTrip = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, bloodtrip: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    STOPS: STOPS, GOES: GOES, TUBES: TUBES, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order, answersOf: answersOf,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 68, -1180, -300, 4, true, 2); },
    labelOf: function () { return ['PUMP', 'heart chart']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the heart chart' : 'Tap to look at today\u2019s heart chart';
    },

    /* ---------- in the world ---------- */
    /* a table with a chart on a stand: a heart and two lungs, painted once */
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
        c.fillStyle = '#6a4a30'; c.fillRect(-1, -40, 2, 27);
        c.fillStyle = '#f6efe4'; c.fillRect(-14, -44, 28, 24);
        c.strokeStyle = '#a07a50'; c.lineWidth = 1; c.strokeRect(-14, -44, 28, 24);
        c.fillStyle = '#f4a8b0'; ell(c, -5, -35, 4, 6); ell(c, 5, -35, 4, 6);
        c.fillStyle = '#c8283a'; ell(c, -1.5, -27, 2.6, 3.2, 0.3); ell(c, 1.5, -27, 2.6, 3.2, -0.3);
        c.strokeStyle = '#d84050'; c.lineWidth = 1; c.beginPath(); c.moveTo(1, -25); c.lineTo(3, -22); c.moveTo(-1, -25); c.lineTo(-3, -22); c.stroke();
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('hc-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      var S = v.run || (v.stage === 'guess' ? this.nextStop() : null), t = -1;
      if (!S && v.last) S = stopOf(v.last);
      if (!S) S = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === S.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got();
      c.save(); scene(c, S, f, t >= 0); c.restore();
      if (t >= RUN) {
        var ok = G[S.id] === S.right;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(400, 44, 190, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(nameOf(S, S.right) + (ok ? '  \u2713' : '  \u2717'), 495, 61, 180);
      }
      /* the three puzzles along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === S ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 10 : ox, 19, dn ? 160 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.right; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.12)'; c.fillRect(0, 0, CW, CH); }
    }
  };
  GG.pickTable(BT, {
    key: 'bloodtrip', pre: 'hc', per: PER_DAY, order: order, qs: QS, facts: GG.BLOODTRIP_FACTS, next: 'nextStop',
    right: function (S) { return S.right; },
    choices: function (S) { return answersOf(S).map(function (A) { return { id: A.id, label: A.name }; }); },
    ask: function (n, S) {
      return (n === 1 ? 'Her heart pumps blood all round her body, through tubes called blood vessels. Follow a drop of blood on its trip. ' : '') +
        'Puzzle ' + n + ' of 3: ' + S.ask;
    },
    run: function (S) { return S.kind === 'next' ? 'Off goes the drop\u2026' : 'Along goes the drop\u2026'; },
    more: 'And a question about the heart and blood:',
    rest: 'Those were today\u2019s three puzzles. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three puzzles for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the heart chart: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(BT, { key: 'bloodtrip', pre: 'hc', hint: 'Near here there is a heart chart. Follow a drop of blood on its trip round the body.', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
