/* Guin's Garden - v1.281: Crest, trough, wavelength or amplitude?

   A wave board: on the left of the card, a picture of a wave, like waves
   on the sea, a toy spring shaken up and down, a loudspeaker or the line an
   earthquake draws; on the right, a dark board with a wave drawn across
   it. Each day three cards come up, one at a time, out of twelve, and she
   says which part of a wave the card is about: the crest (the very top),
   the trough (the very bottom), the wavelength (from one crest to the
   next) or the amplitude (from the resting line up to the crest). Then the
   board draws its wave from left to right and shows that part in gold.
   It goes with the sea movement board (v1.199), which says that waves
   carry energy, and the sound and earthquake boards, which do not name a
   wave's parts.
   Every fact was checked (December 2026):
   - NOAA National Data Buoy Center, "How are ocean waves described?": the
     wave top is called the wave crest and the bottom of the wave the wave
     trough; wave height is the height from the crest to the trough; the
     wavelength is the horizontal distance between two crests, or two
     troughs, one after the other; during storms wave heights increase
     while wavelengths decrease; storm waves may be more than 10 metres
     high.
   - OpenStax, Physics, 13.2 "Wave properties: speed, amplitude, frequency
     and period": amplitude is the distance between the resting position
     and the greatest displacement of the wave, either the crest or the
     trough; the crest is sometimes called the peak; wavelength is the
     distance between identical parts of a wave next to each other, from
     crest to crest or trough to trough; frequency is the number of waves
     passing a point each second, and the period the time one wave cycle
     takes; the energy a wave carries is related to its amplitude; a sound
     wave's amplitude matches how loud it is; large-amplitude earthquakes
     shake the ground further and do more damage; a woman shakes a toy
     spring up and down to make waves; lower sounds come from the large
     speaker, called a woofer.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.waveparts = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,32,48,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  /* a filled shape from a list of [x, y] corners */
  var poly = function (c, P) { GG.dr.poly(c, [].concat.apply([], P)); };
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6285;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'crest', name: 'Crest', short: 'Crest', secret: 'The very top' },
    { id: 'trough', name: 'Trough', short: 'Trough', secret: 'The very bottom' },
    { id: 'length', name: 'Wavelength', short: 'Wavelength', secret: 'Crest to crest' },
    { id: 'amp', name: 'Amplitude', short: 'Amplitude', secret: 'Middle line to top' }
  ];
  var CARDS = [
    { id: 'top', k: 'crest', name: 'Highest point', ask: 'The highest point of a wave.',
      says: 'Crest! The top of a wave is called its crest.' },
    { id: 'peak', k: 'crest', name: 'A second name', ask: 'The part of a wave that is sometimes called its peak.',
      says: 'Crest! The crest of a wave is sometimes called its peak.' },
    { id: 'springup', k: 'crest', name: 'The spring rises', ask: 'On a toy spring shaken up and down, the highest point of each wave.',
      says: 'Crest! Every wave along the spring rises to a crest.' },
    { id: 'bottom', k: 'trough', name: 'Lowest point', ask: 'The lowest point of a wave.',
      says: 'Trough! The bottom of a wave is called its trough.' },
    { id: 'dip', k: 'trough', name: 'Between two tops', ask: 'The dip between one wave top and the next.',
      says: 'Trough! Between two crests the water dips down to a trough.' },
    { id: 'springdown', k: 'trough', name: 'The spring dips', ask: 'On a toy spring shaken up and down, the lowest point of each wave.',
      says: 'Trough! Every wave along the spring dips to a trough.' },
    { id: 'cc', k: 'length', name: 'Measured sideways', ask: 'The distance from one wave top to the next one along.',
      says: 'Wavelength! The wavelength is the distance from one crest to the next.' },
    { id: 'tt', k: 'length', name: 'Bottom to bottom', ask: 'The distance from one trough to the next one along.',
      says: 'Wavelength! It can be measured from one trough to the next, too.' },
    { id: 'storm', k: 'length', name: 'Shorter in storms', ask: 'In a storm, the waves pile up higher, but this gets shorter.',
      says: 'Wavelength! In storms the waves get higher, but their wavelength gets shorter.' },
    { id: 'rest', k: 'amp', name: 'From the middle', ask: 'How far a wave rises above the level the water rests at when it is calm.',
      says: 'Amplitude! The amplitude is how far a wave rises from its resting line.' },
    { id: 'loud', k: 'amp', name: 'A louder sound', ask: 'The size of a sound wave, which grows when the sound gets louder.',
      says: 'Amplitude! A louder sound has sound waves of a bigger amplitude.' },
    { id: 'quake', k: 'amp', name: 'A big earthquake', ask: 'The size of the waves in a big earthquake, which shake the ground further.',
      says: 'Amplitude! Earthquake waves of a big amplitude shake the ground further and do more damage.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'height', q: 'Wave height is measured between which two parts of a wave?',
      opts: ['The crest and the trough', 'Two crests', 'The sea floor and the crest'], right: 0,
      why: 'Wave height is the height from a wave\u2019s crest down to its trough.' },
    { id: 'peak', q: 'What is another name for the crest of a wave?',
      opts: ['Its peak', 'Its trough', 'Its valley'], right: 0,
      why: 'The crest of a wave is sometimes called its peak.' },
    { id: 'storm', q: 'What happens to the height of ocean waves in a storm?',
      opts: ['It grows', 'It shrinks', 'It stays the same'], right: 0,
      why: 'Storm waves get higher, and can be more than 10 metres high.' },
    { id: 'loud', q: 'What does the amplitude of a sound wave tell you?',
      opts: ['How loud it is', 'How high it sounds', 'What colour it is'], right: 0,
      why: 'A sound wave\u2019s amplitude matches how loud the sound is.' },
    { id: 'freq', q: 'What is the frequency of a wave?',
      opts: ['How many waves pass a point each second', 'How tall each wave is', 'How long one wave is'], right: 0,
      why: 'Frequency is the number of waves that pass a point each second.' },
    { id: 'period', q: 'What is the period of a wave?',
      opts: ['The time one wave takes to pass', 'The height of one wave', 'The distance between waves'], right: 0,
      why: 'A wave\u2019s period is the time it takes for one whole wave to go by.' },
    { id: 'energy', q: 'A wave carries more energy. Which part of it gets bigger?',
      opts: ['Its amplitude', 'Its trough', 'None at all'], right: 0,
      why: 'The more energy a wave carries, the bigger its amplitude.' },
    { id: 'woofer', q: 'What is the big speaker that gives out the low sounds called?',
      opts: ['A woofer', 'A tweeter', 'A crest'], right: 0,
      why: 'The large speaker that gives out the lower sounds is called a woofer.' }
  ];
  GG.WAVE_PART_FACTS = [
    'The top of a wave is its crest, sometimes called its peak. The bottom of a wave is its trough.',
    'Wave height is measured from a wave\u2019s crest down to its trough.',
    'The wavelength is the distance from one crest to the next, or from one trough to the next.',
    'The amplitude is how far a wave rises, or dips, from its resting line.',
    'The more energy a wave carries, the bigger its amplitude.',
    'A sound wave\u2019s amplitude matches how loud the sound is.',
    'Frequency is the number of waves that pass a point each second, and the period is the time one wave takes.',
    'In a storm, ocean waves get higher but their wavelength gets shorter. Storm waves can be more than 10 metres high.',
    'Earthquake waves of a big amplitude shake the ground further and do more damage.',
    'Shake one end of a long toy spring up and down and waves run along it, each with a crest and a trough.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, INK = '#2a3040', WHITE = '#ffffff', RED = '#d8402a';
  var SKY = '#bfe0f0', SEA = '#3a7ac0', SEA2 = '#2a5a98';
  /* a sea seen side on: its surface a wave of wavelength L and height h
     about the line y0, starting at phase p */
  function seaY(x, y0, h, L, p) { return y0 - h * Math.cos((x - p) / L * TAU); }
  function sea(c, y0, h, L, p) {
    rect(c, SKY, 18, 54, 184, 248);
    c.fillStyle = SEA; c.beginPath(); c.moveTo(18, 302);
    for (var x = 18; x <= 202; x += 3) c.lineTo(x, seaY(x, y0, h, L, p));
    c.lineTo(202, 302); c.closePath(); c.fill();
    c.fillStyle = SEA2; c.fillRect(18, 280, 184, 22);
  }
  /* a little red buoy floating at (x, y) */
  function buoy(c, x, y) {
    c.fillStyle = RED; poly(c, [[x - 8, y], [x + 8, y], [x + 5, y - 14], [x - 5, y - 14]]);
    nib(c, INK, 2); sline(c, x, y - 14, x, y - 26); c.fillStyle = '#ffd84a'; circ(c, x, y - 27, 3);
  }
  /* a gold measuring arrow with a head at each end */
  function span(c, x0, y0, x1, y1) {
    var a = Math.atan2(y1 - y0, x1 - x0), ca = Math.cos(a), sa = Math.sin(a), h = 8;
    nib(c, '#3a2010', 6); sline(c, x0, y0, x1, y1);
    nib(c, '#ffc83a', 3); sline(c, x0, y0, x1, y1);
    c.fillStyle = '#ffc83a';
    poly(c, [[x0, y0], [x0 + ca * h - sa * 6, y0 + sa * h + ca * 6], [x0 + ca * h + sa * 6, y0 + sa * h - ca * 6]]);
    poly(c, [[x1, y1], [x1 - ca * h - sa * 6, y1 - sa * h + ca * 6], [x1 - ca * h + sa * 6, y1 - sa * h - ca * 6]]);
  }
  /* a long toy spring along a wave, held by a hand at the left */
  function spring(c, up) {
    rect(c, '#e8e2d6', 18, 54, 184, 248);
    var y0 = 180, h = 44, L = 120, x;
    nib(c, '#8a8e9a', 3);
    for (x = 40; x <= 196; x += 5) {
      var y = y0 - h * Math.cos((x - 40) / L * TAU + Math.PI / 2);
      c.beginPath(); c.ellipse(x, y, 4, 14, 0, 0, TAU); c.stroke();
    }
    c.fillStyle = '#e8b890'; ell(c, 30, y0, 12, 16);
    rect(c, '#4a6ac8', 18, y0 - 12, 8, 24);
    /* the buoy-like marker: a red dot at the top or the bottom of the first wave */
    var mx = 40 + L * (up ? 0.75 : 0.25), my = y0 - h * Math.cos((mx - 40) / L * TAU + Math.PI / 2);
    c.fillStyle = RED; circ(c, mx, my + (up ? -22 : 22), 7);
    nib(c, RED, 3); sline(c, mx, my + (up ? -14 : 14), mx, my + (up ? -6 : 6));
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'top') { sea(c, 200, 30, 120, 110); buoy(c, 110, seaY(110, 200, 30, 120, 110)); }
    else if (id === 'bottom') { sea(c, 200, 30, 120, 50); buoy(c, 110, seaY(110, 200, 30, 120, 50)); }
    else if (id === 'dip') {
      sea(c, 200, 34, 110, 55); buoy(c, 110, seaY(110, 200, 34, 110, 55));
      c.fillStyle = WHITE; for (i = 0; i < 2; i++) ell(c, 55 + i * 110, seaY(55 + i * 110, 200, 34, 110, 55) + 2, 14, 4);
    } else if (id === 'peak') {
      rect(c, SKY, 18, 54, 184, 248);
      c.fillStyle = '#8a8e9a'; poly(c, [[18, 200], [80, 96], [140, 200]]); c.fillStyle = WHITE; poly(c, [[66, 120], [80, 96], [94, 120], [86, 116], [80, 124], [72, 116]]);
      c.fillStyle = SEA; c.beginPath(); c.moveTo(18, 302);
      for (var x = 18; x <= 202; x += 3) c.lineTo(x, seaY(x, 236, 26, 92, 150));
      c.lineTo(202, 302); c.closePath(); c.fill();
      c.fillStyle = RED; circ(c, 80, 84, 6); circ(c, 150, 196, 6);
    } else if (id === 'springup') spring(c, true);
    else if (id === 'springdown') spring(c, false);
    else if (id === 'cc') { sea(c, 210, 30, 120, 50); span(c, 50, 160, 170, 160); nib(c, 'rgba(255,255,255,0.8)', 2); c.setLineDash([4, 5]); sline(c, 50, 166, 50, 180); sline(c, 170, 166, 170, 180); c.setLineDash([]); }
    else if (id === 'tt') { sea(c, 170, 30, 110, 0); nib(c, 'rgba(255,255,255,0.85)', 2); c.setLineDash([4, 5]); sline(c, 55, 206, 55, 232); sline(c, 165, 206, 165, 232); c.setLineDash([]); span(c, 55, 238, 165, 238); }
    else if (id === 'storm') {
      rect(c, '#5a6a7a', 18, 54, 184, 248);
      c.fillStyle = '#3a4450'; ell(c, 70, 84, 60, 22); ell(c, 150, 92, 56, 20);
      nib(c, '#ffe26a', 4); c.beginPath(); c.moveTo(120, 104); c.lineTo(108, 132); c.lineTo(120, 132); c.lineTo(106, 162); c.stroke();
      c.fillStyle = '#2a4a78'; c.beginPath(); c.moveTo(18, 302);
      for (var x2 = 18; x2 <= 202; x2 += 2) c.lineTo(x2, seaY(x2, 226, 46, 70, 40));
      c.lineTo(202, 302); c.closePath(); c.fill();
      c.fillStyle = WHITE; for (i = 0; i < 3; i++) ell(c, 40 + i * 70, seaY(40 + i * 70, 226, 46, 70, 40) + 3, 12, 4);
    } else if (id === 'rest') {
      sea(c, 200, 34, 130, 110);
      nib(c, 'rgba(255,255,255,0.9)', 2); c.setLineDash([6, 6]); sline(c, 18, 200, 202, 200); c.setLineDash([]);
      span(c, 110, 200, 110, 166 + 2);
    } else if (id === 'loud') {
      rect(c, '#e8e2d6', 18, 54, 184, 248);
      rect(c, '#3a3e48', 34, 116, 60, 110); c.fillStyle = '#1e2028'; circ(c, 64, 196, 22); c.fillStyle = '#5a5e6a'; circ(c, 64, 196, 8); c.fillStyle = '#1e2028'; circ(c, 64, 140, 10);
      nib(c, '#3a6ac8', 4);
      for (i = 0; i < 3; i++) { c.beginPath(); c.arc(84, 172, 30 + i * 26, -0.6, 0.6); c.stroke(); }
    } else if (id === 'quake') {
      rect(c, '#e8e2d6', 18, 54, 184, 248);
      rect(c, '#c8c2b4', 28, 120, 164, 110); rect(c, WHITE, 34, 126, 152, 98);
      nib(c, INK, 2); c.beginPath(); c.moveTo(34, 175);
      for (var x3 = 34; x3 <= 186; x3 += 2) { var big = x3 > 90 && x3 < 150; c.lineTo(x3, 175 + Math.sin(x3 * 0.9) * (big ? 34 : 4) * (big ? Math.sin((x3 - 90) / 60 * Math.PI) : 1)); }
      c.stroke();
      rect(c, '#8a5a3a', 18, 262, 184, 40);
      nib(c, '#5a3a22', 3); c.beginPath(); c.moveTo(70, 262); c.lineTo(80, 276); c.lineTo(74, 288); c.lineTo(86, 302); c.stroke();
    }
    c.restore();
  }

  /* ---------- the board on the right: a wave, drawn from left to right ---------- */
  var BG = '#14202e', GOLD = '#ffd84a';
  var IX = { crest: 238, trough: 284, length: 330, amp: 376 }, IY = 86;
  var X0 = 226, X1 = 390, Y0 = 210, H = 34, L = 82;
  /* the wave on the board: crests at X0 + L / 4 and X0 + 5 L / 4 */
  function wy(x) { return Y0 - H * Math.sin((x - X0) / L * TAU); }
  /* each kind's sign: a little wave with that part marked */
  function sign(c, k, x, y) {
    c.fillStyle = '#0c141e'; circ(c, x, y, 15);
    nib(c, '#8ab8e8', 2); c.beginPath();
    for (var i = -12; i <= 12; i++) { var yy = y - 6 * Math.sin(i / 12 * Math.PI * 1.5); if (i === -12) c.moveTo(x + i, yy); else c.lineTo(x + i, yy); }
    c.stroke();
    c.fillStyle = GOLD; nib(c, GOLD, 2);
    if (k === 'crest') circ(c, x - 4, y - 6, 2.6);
    else if (k === 'trough') circ(c, x + 4, y + 6, 2.6);
    else if (k === 'length') { sline(c, x - 12, y - 11, x + 4, y - 11); }
    else { sline(c, x - 4, y, x - 4, y - 7); }
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-waveparts', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#0c141e'; e2.fillRect(218, 136, 180, 136);
      e2.strokeStyle = 'rgba(138,184,232,0.35)'; e2.lineWidth = 1.5; e2.setLineDash([4, 5]);
      e2.beginPath(); e2.moveTo(222, Y0); e2.lineTo(394, Y0); e2.stroke(); e2.setLineDash([]);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.45, 0, 1)), m = ease(clamp((e - 0.5) / 0.25, 0, 1)), d = clamp((e - 0.6) / 0.25, 0, 1), x;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = 1;
    /* the wave itself, drawn from the left */
    var xe = X0 + (X1 - X0) * g;
    nib(c, '#8ab8e8', 4); c.beginPath(); c.moveTo(X0, wy(X0));
    for (x = X0 + 2; x <= xe; x += 2) c.lineTo(x, wy(x));
    c.stroke();
    if (m > 0) {
      c.globalAlpha = m;
      var cx1 = X0 + L / 4, cx2 = X0 + 5 * L / 4, tx = X0 + 3 * L / 4;
      if (k === 'crest') { c.fillStyle = GOLD; circ(c, cx1, wy(cx1), 7); circ(c, cx2, wy(cx2), 7); }
      else if (k === 'trough') { c.fillStyle = GOLD; circ(c, tx, wy(tx), 7); }
      else if (k === 'length') {
        nib(c, GOLD, 3); c.setLineDash([3, 4]); sline(c, cx1, wy(cx1), cx1, 158); sline(c, cx2, wy(cx2), cx2, 158); c.setLineDash([]);
        GG.dr.arrowP(c, (cx1 + cx2) / 2, 158, cx1 + 6, 158, GOLD, 3); GG.dr.arrowP(c, (cx1 + cx2) / 2, 158, cx2 - 6, 158, GOLD, 3);
      } else {
        nib(c, GOLD, 3); GG.dr.arrowP(c, cx2, Y0, cx2, wy(cx2) + 10, GOLD, 3);
      }
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef0ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { crest: 'the top of the wave', trough: 'the bottom of the wave', length: 'one whole wave long', amp: 'how high it rises' };

  /* the key at the side: the four signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which part?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.WaveParts = GG.dr.kit('waveparts', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'waveparts', pre: 'wa', per: PER_DAY, order: order, qs: QS, facts: GG.WAVE_PART_FACTS, next: 'nextCard',
    intro: 'Every wave has the same parts. The crest is its top and the trough its bottom. The wavelength is from one crest to the next, and the amplitude is how high it rises from its middle line.',
    q: 'Which part of a wave is it?',
    run: 'Watch the wave\u2026', more: 'And a question about waves:',
    at: 'the wave board'
  });
  GG.tableBase(SET, { label: ['WAVES', 'wave board'], prompt: ['Tap to find out the parts of a wave', 'Tap to look at today\u2019s wave cards'], spot: [208, -1180, 300, 11, true, 2], key: 'waveparts', pre: 'wa', hint: 'Near here there is a wave board. Is each card about a wave\u2019s crest, trough, wavelength or amplitude?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a wave on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#14202e'; c.fillRect(-18, -46, 36, 30);
      c.strokeStyle = '#8ab8e8'; c.lineWidth = 2; c.beginPath();
      for (var i = -14; i <= 14; i++) { var yy = -31 - 6 * Math.sin(i / 14 * Math.PI * 2); if (i === -14) c.moveTo(i, yy); else c.lineTo(i, yy); }
      c.stroke();
    }], draw: ['wa-stage', GG.dr.scene(SET, 'screen-waveparts', BG, '#eef0ff', '#f6f8ff', '#eef0ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
