/* Guin's Garden - v1.165: Which orchestra family?

   A little table with a music stand and a tiny drum on it. Each day three
   cards come up, one at a time, out of twelve instruments: the violin, the
   cello, the double bass, the flute, the clarinet, the bassoon, the
   trumpet, the trombone, the tuba, the timpani, the snare drum and the
   cymbals. She says which family of the orchestra each one belongs to:
   strings, woodwind, brass or percussion. Then the instrument is played -
   a bow drawn, a reed shaking, lips buzzing, a drum struck - and the sound
   spreads out from it.

   Every fact was checked (December 2026):
   - San Francisco Symphony, "Meet the Instrument Families" (activity
     sheet): string instruments (violin, viola, cello, double bass) make
     their sound when a bow is drawn across the strings or the strings are
     pulled with the fingers, are made of wood and come in different sizes;
     in woodwinds (flute, oboe, clarinet, bassoon) the reed vibrates and
     makes the sound when you blow, all woodwinds were once made of wood,
     and the modern flute is made of metal; brass players (trumpet, French
     horn, trombone, tuba) buzz into cup-shaped mouthpieces, brass
     instruments are long brass tubes curled up into different shapes, and
     the bell, the flared end of the tube, is where the sound comes out;
     percussion instruments (timpani, snare drum, bass drum, cymbals) make
     sounds when they are hit, shaken, scraped or rubbed, many are played
     with a stick or mallet, and most keep the rhythm or make special
     sounds.
   - Carnegie Hall, Link Up, "Instrument Families": the four families are
     woodwinds, brass, percussion and strings.
   - Oak National Academy, KS2 science, "Louder and quieter sounds" (as in
     loudness.js): sounds are made when an object vibrates.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.orchestra = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'strings', 'wood',
   'brass' or 'perc'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease;

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the ocean model */
  var WAIT = 2805;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var BRASS = '#e0b040', BRASS_D = '#a87c20', WOOD = '#b0602a', SILVER = '#c8ccd4';

  var KINDS = [
    { id: 'strings', name: 'Strings', secret: 'Bowed or plucked' },
    { id: 'wood', name: 'Woodwind', secret: 'Blown, often a reed' },
    { id: 'brass', name: 'Brass', secret: 'Buzzing lips' },
    { id: 'perc', name: 'Percussion', secret: 'Hit, shaken, scraped' }
  ];
  var CARDS = [
    { id: 'violin', k: 'strings', name: 'The violin', ask: 'A small wooden instrument, played by drawing a bow across its strings.',
      says: 'Strings! The violin makes its sound when a bow is drawn across its strings.' },
    { id: 'cello', k: 'strings', name: 'The cello', ask: 'A big wooden instrument that stands on the floor, played with a bow drawn across its strings.',
      says: 'Strings! The violin, viola, cello and double bass are all made of wood, in different sizes.' },
    { id: 'bass', k: 'strings', name: 'The double bass', ask: 'A very big wooden instrument whose strings can be pulled with the fingers.',
      says: 'Strings! The double bass can be played with a bow, or by pulling its strings with the fingers.' },
    { id: 'flute', k: 'wood', name: 'The flute', ask: 'A shiny metal tube, held out to the side and blown across to play.',
      says: 'Woodwind! The modern flute is made of metal, but it is a woodwind: all woodwinds were once made of wood.' },
    { id: 'clarinet', k: 'wood', name: 'The clarinet', ask: 'A long tube with a reed at the mouthpiece, which shakes when the player blows.',
      says: 'Woodwind! In the clarinet, a reed vibrates when you blow, and that makes the sound.' },
    { id: 'bassoon', k: 'wood', name: 'The bassoon', ask: 'A tall wooden tube, played by blowing through a reed.',
      says: 'Woodwind! The bassoon is played by blowing through a reed, which vibrates.' },
    { id: 'trumpet', k: 'brass', name: 'The trumpet', ask: 'A curled metal tube, played by buzzing the lips into a cup-shaped mouthpiece.',
      says: 'Brass! Brass players buzz their lips into a cup-shaped mouthpiece.' },
    { id: 'trombone', k: 'brass', name: 'The trombone', ask: 'Long metal tubes with a slide, ending in a wide bell where the sound comes out.',
      says: 'Brass! The sound comes out of the bell, the wide end of the brass tube.' },
    { id: 'tuba', k: 'brass', name: 'The tuba', ask: 'A very big instrument made of a long metal tube curled round and round, played into a mouthpiece.',
      says: 'Brass! The tuba, like all brass instruments, is a long brass tube curled up into shape.' },
    { id: 'timpani', k: 'perc', name: 'The timpani', ask: 'Big round drums, played by striking them with soft mallets.',
      says: 'Percussion! The timpani are drums, played by striking them with mallets.' },
    { id: 'snare', k: 'perc', name: 'The snare drum', ask: 'A small drum, hit with two sticks to keep the rhythm.',
      says: 'Percussion! Many percussion instruments are played with sticks or mallets, and most keep the rhythm.' },
    { id: 'cymbals', k: 'perc', name: 'The cymbals', ask: 'Two round metal plates, crashed together.',
      says: 'Percussion! Percussion instruments make their sounds when they are hit, shaken, scraped or rubbed.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'lips', q: 'How do brass players make a sound?',
      opts: ['They buzz their lips into a mouthpiece', 'They pluck strings', 'They shake beads'], right: 0,
      why: 'Brass players buzz their lips into a cup-shaped mouthpiece.' },
    { id: 'flute', q: 'Which family is the flute in, even though it is made of metal?',
      opts: ['Woodwind', 'Brass', 'Percussion'], right: 0,
      why: 'The flute is a woodwind. All woodwinds were once made of wood.' },
    { id: 'reed', q: 'What makes the sound in a clarinet?',
      opts: ['A reed that vibrates', 'A tight string that is plucked', 'A drum skin'], right: 0,
      why: 'When the player blows, the reed vibrates and makes the sound.' },
    { id: 'bow', q: 'How do you play a violin?',
      opts: ['Draw a bow across the strings', 'Blow through a reed', 'Strike it with a mallet'], right: 0,
      why: 'A string instrument sounds when a bow is drawn across its strings, or the strings are pulled.' },
    { id: 'bell', q: 'Where does the sound come out of a trumpet?',
      opts: ['The bell, at the wide end', 'The small end', 'A little hole in the side'], right: 0,
      why: 'The bell is the flared end of the brass tube, and that is where the sound comes out.' },
    { id: 'vib', q: 'Every sound is made when something...',
      opts: ['vibrates', 'gets cold', 'turns blue'], right: 0,
      why: 'Sounds are made when something vibrates.' },
    { id: 'wood', q: 'Were all woodwinds once made of wood?',
      opts: ['Yes', 'No, always of metal', 'No, always of glass'], right: 0,
      why: 'All woodwinds were once made of wood. The modern flute is made of metal.' },
    { id: 'perc', q: 'Which of these is in the percussion family?',
      opts: ['The cymbals', 'The cello', 'The oboe'], right: 0,
      why: 'The cymbals are percussion: they sound when they are hit together.' }
  ];

  GG.ORCHESTRA_FACTS = [
    'The four families of the orchestra are the strings, the woodwinds, the brass and the percussion.',
    'Every sound is made when something vibrates.',
    'String instruments make their sound when a bow is drawn across the strings, or the strings are pulled with the fingers.',
    'The violin, viola, cello and double bass are made of wood, and come in different sizes.',
    'In a woodwind like the oboe, the clarinet or the bassoon, a reed vibrates when the player blows.',
    'All woodwinds were once made of wood. The modern flute is made of metal, but it is still a woodwind.',
    'Brass players buzz their lips into a cup-shaped mouthpiece. The sound comes out of the bell, the wide end of the tube.',
    'The trumpet, French horn, trombone and tuba are all long brass tubes, curled up into different shapes.',
    'Percussion instruments make sounds when they are hit, shaken, scraped or rubbed. Many are played with a stick or a mallet, and most keep the rhythm.'
  ];

  function poly(c, P) { pen(c, P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); shut(c); }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, TAU); c.fill(); }
  function oval(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function kindOf(id) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i].id === id) return KINDS[i]; return KINDS[0]; }
  /* today's three: never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('orchestra-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.k === T.k; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  var label = GG.dr.cardLabel;
  /* sound spreading out from (x, y), towards angle a */
  function waves(c, x, y, a, t, e) {
    if (e <= 0) return;
    for (var i = 0; i < 3; i++) {
      var r = 16 + ((t * 70 + i * 34) % 100), al = e * (1 - r / 120);
      nib(c, 'rgba(90,60,160,' + al.toFixed(3) + ')', 3); c.beginPath(); c.arc(x, y, r, a - 0.6, a + 0.6); c.stroke();
    }
  }
  /* a stringed instrument standing up: s is its size, bow or pluck */
  function fiddle(c, x, y, s, t, play, pluck) {
    var h = 110 * s, w = 46 * s;
    rect(c, '#2a1a10', x - 5 * s, y - h - 70 * s, 10 * s, 80 * s);
    c.fillStyle = '#2a1a10'; circ(c, x, y - h - 74 * s, 7 * s);
    c.fillStyle = WOOD; oval(c, x, y - h * 0.62, w * 0.8, h * 0.3); oval(c, x, y - h * 0.18, w, h * 0.34);
    rect(c, WOOD, x - w * 0.62, y - h * 0.5, w * 1.24, h * 0.24);
    c.fillStyle = '#5a2a10'; oval(c, x - w * 0.42, y - h * 0.38, 3 * s, 12 * s); oval(c, x + w * 0.42, y - h * 0.38, 3 * s, 12 * s);
    rect(c, '#2a1a10', x - 7 * s, y - h * 0.02, 14 * s, 16 * s);
    if (s > 1) rect(c, '#5a5a5a', x - 2, y + 10 * s, 4, 30 * s);
    var v = play ? Math.sin(t * 60) * 1.6 : 0;
    nib(c, '#f4ecd8', 1.2);
    for (var i = 0; i < 4; i++) { var sx = x - 6 * s + i * 4 * s; c.beginPath(); c.moveTo(sx, y - h - 66 * s); c.quadraticCurveTo(sx + v * (i % 2 ? 1 : -1), y - h * 0.45, sx, y); c.stroke(); }
    if (pluck) {
      var px = x + (play ? Math.sin(t * 6) * 6 : 0);
      c.fillStyle = '#f0c8a0'; oval(c, px + 6 * s, y - h * 0.3, 9 * s, 6 * s);
    } else {
      var bx = play ? Math.sin(t * 3) * 40 * s : 0;
      nib(c, '#5a3a1a', 3); sline(c, x - 70 * s + bx, y - h * 0.33 - 18 * s, x + 70 * s + bx, y - h * 0.33 + 18 * s);
      nib(c, '#f8f4e8', 1.5); sline(c, x - 70 * s + bx, y - h * 0.33 - 14 * s, x + 70 * s + bx, y - h * 0.33 + 22 * s);
    }
    return [x + w + 10, y - h * 0.4, 0];
  }
  /* a woodwind: the flute across, the clarinet and the bassoon upright */
  function windy(c, C, t, play) {
    var v = play ? Math.sin(t * 50) * 1.5 : 0, i;
    if (C.id === 'flute') {
      rect(c, SILVER, 60, 200, 300, 12); rect(c, 'rgba(255,255,255,0.6)', 60, 202, 300, 3);
      c.fillStyle = '#9aa0aa'; for (i = 0; i < 9; i++) circ(c, 140 + i * 24, 206, 5);
      c.fillStyle = '#4a4a50'; oval(c, 82, 203, 5, 3);
      if (play) { c.fillStyle = 'rgba(200,230,255,0.7)'; for (i = 0; i < 3; i++) circ(c, 82 - 8 - ((t * 40 + i * 10) % 30), 190 - i * 3, 3); }
      return [370, 206, 0];
    }
    var bas = C.id === 'bassoon', x = bas ? 220 : 200, top = bas ? 70 : 100, bot = bas ? 330 : 310, col = bas ? '#8a4a2a' : '#2a2626';
    rect(c, col, x - (bas ? 11 : 8), top, bas ? 22 : 16, bot - top);
    if (!bas) { c.fillStyle = col; poly(c, [x - 8, bot - 30, x + 8, bot - 30, x + 20, bot, x - 20, bot]); }
    c.fillStyle = SILVER; for (i = 0; i < 7; i++) circ(c, x + (i % 2 ? 5 : -5), top + 40 + i * 26, 4);
    /* the reed at the top: on a curved silver pipe for the bassoon */
    var rx = x, ry = top;
    if (bas) { nib(c, SILVER, 4); c.beginPath(); c.moveTo(x - 6, top + 20); c.quadraticCurveTo(x - 40, top - 10, x - 60, top + 10); c.stroke(); rx = x - 60; ry = top + 10; }
    else rect(c, '#1a1a1a', x - 6, top - 22, 12, 22);
    c.fillStyle = '#e8d098'; poly(c, [rx - 3, ry, rx + 3, ry, rx + 2 + v, ry - 16, rx - 2 + v, ry - 16]);
    return [x + 30, (top + bot) / 2, 0];
  }
  /* a brass instrument: a tube ending in a bell */
  function bell(c, x, y, len, r, a) {
    c.fillStyle = BRASS;
    var ca = Math.cos(a), sa = Math.sin(a), px = -sa, py = ca;
    poly(c, [x + px * 5, y + py * 5, x - px * 5, y - py * 5, x + ca * len - px * r, y + sa * len - py * r, x + ca * len + px * r, y + sa * len + py * r]);
    c.fillStyle = BRASS_D; oval(c, x + ca * len, y + sa * len, 6, r, a);
  }
  function horn(c, C, t, play) {
    var lip = play ? Math.sin(t * 70) * 1.2 : 0, i;
    nib(c, BRASS, 10); c.lineCap = 'round';
    if (C.id === 'trumpet') {
      sline(c, 90, 200, 300, 200);
      c.beginPath(); c.moveTo(170, 200); c.lineTo(170, 230); c.quadraticCurveTo(170, 246, 190, 246); c.lineTo(260, 246); c.quadraticCurveTo(280, 246, 280, 226); c.lineTo(280, 200); c.stroke();
      c.lineCap = 'butt';
      for (i = 0; i < 3; i++) { rect(c, BRASS_D, 196 + i * 20, 184, 12, 34); rect(c, SILVER, 198 + i * 20, 176, 8, 8); }
      bell(c, 290, 200, 60, 30, 0);
      c.fillStyle = SILVER; oval(c, 86 + lip, 200, 6, 9);
      return [360, 200, 0];
    }
    if (C.id === 'trombone') {
      var sl = play ? 40 + Math.sin(t * 2.5) * 40 : 40;
      sline(c, 80, 170, 250, 170);
      c.beginPath(); c.moveTo(100, 204); c.lineTo(250 + sl, 204); c.quadraticCurveTo(270 + sl, 204, 270 + sl, 220); c.quadraticCurveTo(270 + sl, 236, 250 + sl, 236); c.lineTo(100, 236); c.stroke();
      c.beginPath(); c.moveTo(80, 170); c.quadraticCurveTo(60, 170, 60, 186); c.quadraticCurveTo(60, 204, 100, 204); c.stroke();
      c.lineCap = 'butt';
      bell(c, 250, 170, 70, 32, 0);
      c.fillStyle = SILVER; oval(c, 96 + lip, 236, 6, 9);
      return [330, 170, 0];
    }
    /* the tuba: tubing curled round, the bell pointing up */
    nib(c, BRASS, 14); c.beginPath(); c.ellipse(200, 250, 56, 66, 0, 0, TAU); c.stroke();
    nib(c, BRASS, 10); c.beginPath(); c.ellipse(200, 250, 32, 40, 0, 0, TAU); c.stroke();
    c.lineCap = 'butt';
    for (i = 0; i < 4; i++) rect(c, BRASS_D, 236 + i * 12, 220, 9, 30);
    bell(c, 220, 190, 110, 50, -Math.PI / 2);
    nib(c, BRASS, 6); sline(c, 150, 220, 120, 200);
    c.fillStyle = SILVER; oval(c, 116 + lip, 198, 6, 8);
    return [220, 70, -Math.PI / 2];
  }
  function drums(c, C, t, play) {
    var i, hit = play ? Math.max(0, Math.sin(t * 7)) : 0;
    if (C.id === 'timpani') {
      for (i = 0; i < 2; i++) {
        var x = 130 + i * 150, r = i ? 62 : 72;
        nib(c, '#5a5a5a', 4); sline(c, x - r * 0.6, 300, x - r * 0.7, 340); sline(c, x + r * 0.6, 300, x + r * 0.7, 340);
        c.fillStyle = '#c87a3a'; c.beginPath(); c.ellipse(x, 250, r, 70, 0, 0, Math.PI); c.fill();
        c.fillStyle = '#f4ecd8'; oval(c, x, 250, r, 16);
        if (play) { nib(c, 'rgba(160,120,60,' + (0.6 * hit).toFixed(3) + ')', 2); for (var k = 1; k < 3; k++) { c.beginPath(); c.ellipse(x, 250, r * 0.3 * k, 5 * k, 0, 0, TAU); c.stroke(); } }
      }
      var my = 236 - (1 - hit) * 30;
      nib(c, '#6a4a2a', 4); sline(c, 160, my, 210, my - 50); c.fillStyle = '#f0e8e0'; circ(c, 158, my, 9);
      return [210, 200, -Math.PI / 2];
    }
    if (C.id === 'snare') {
      c.fillStyle = '#f4f4f8'; rect(c, '#f4f4f8', 130, 240, 140, 50);
      c.fillStyle = '#c83a3a'; rect(c, '#c83a3a', 128, 236, 144, 8); rect(c, '#c83a3a', 128, 286, 144, 8);
      c.fillStyle = '#ece4d4'; oval(c, 200, 240, 72, 14);
      nib(c, '#5a5a5a', 3); sline(c, 150, 294, 140, 340); sline(c, 250, 294, 260, 340); sline(c, 200, 294, 200, 340);
      var h1 = play ? Math.max(0, Math.sin(t * 9)) : 0.6, h2 = play ? Math.max(0, Math.sin(t * 9 + Math.PI)) : 0.6;
      nib(c, '#c89a5a', 5); c.lineCap = 'round';
      sline(c, 175, 238 - h1 * 30, 120, 170 - h1 * 30); sline(c, 225, 238 - h2 * 30, 280, 170 - h2 * 30);
      c.lineCap = 'butt';
      return [200, 200, -Math.PI / 2];
    }
    /* the cymbals: two plates that come together */
    var d = play ? 10 + Math.abs(Math.sin(t * 3)) * 60 : 60;
    for (i = -1; i <= 1; i += 2) {
      var cx = 200 + i * d;
      c.fillStyle = '#d8b040'; oval(c, cx, 200, 14, 70);
      c.fillStyle = '#b08a20'; oval(c, cx, 200, 6, 14);
      rect(c, '#6a4a2a', cx + i * 8, 194, i * 24, 12);
    }
    return [200, 200, -Math.PI / 2];
  }

  /* draws a card's scene; u goes 0 to 1 over the run, then holds */
  function scene(c, C, t, u, play) {
    var g = c.createLinearGradient(0, 0, 0, CH);
    g.addColorStop(0, '#5a3a5a'); g.addColorStop(0.7, '#8a5a6a'); g.addColorStop(0.7, '#c8a070'); g.addColorStop(1, '#a87c50');
    c.fillStyle = g; c.fillRect(0, 0, CW, CH);
    nib(c, 'rgba(90,60,30,0.35)', 1.5); for (var i = 0; i < 6; i++) sline(c, 0, 290 + i * 20, CW, 290 + i * 20);
    c.fillStyle = 'rgba(255,240,200,0.22)'; poly(c, [170, 0, 250, 0, 360, 340, 60, 340]);
    c.fillStyle = 'rgba(255,240,200,0.25)'; oval(c, 210, 340, 160, 22);
    var e = play ? clamp((t - 0.4) / 0.4, 0, 1) : 0, P;
    if (C.k === 'strings') P = C.id === 'violin' ? fiddle(c, 210, 300, 0.75, t, play, false) : C.id === 'cello' ? fiddle(c, 210, 320, 1.05, t, play, false) : fiddle(c, 210, 330, 1.3, t, play, true);
    else if (C.k === 'wood') P = windy(c, C, t, play);
    else if (C.k === 'brass') P = horn(c, C, t, play);
    else P = drums(c, C, t, play);
    waves(c, P[0], P[1], P[2], t, e);
  }

  /* the key at the side: the four families, the one it is lit up */
  function icon(c, id, x, y) {
    if (id === 'strings') { c.fillStyle = WOOD; oval(c, x, y + 3, 7, 8); rect(c, '#2a1a10', x - 1.5, y - 11, 3, 10); }
    else if (id === 'wood') { rect(c, '#2a2626', x - 3, y - 11, 6, 20); c.fillStyle = '#2a2626'; poly(c, [x - 3, y + 5, x + 3, y + 5, x + 6, y + 11, x - 6, y + 11]); }
    else if (id === 'brass') { nib(c, BRASS, 3); sline(c, x - 11, y, x + 2, y); c.fillStyle = BRASS; poly(c, [x + 1, y - 2, x + 1, y + 2, x + 11, y + 8, x + 11, y - 8]); }
    else { c.fillStyle = '#c83a3a'; rect(c, '#c83a3a', x - 9, y - 3, 18, 10); c.fillStyle = '#ece4d4'; oval(c, x, y - 3, 9, 3); }
  }
  function effect(c, C, f, t) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 420, 82, 170, 252);
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which family?', 505, 102, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var id = KINDS[i].id, y = 134 + i * 40, on = id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 428, y - 16, 154, 32);
      rect(c, '#f4ece0', 434, y - 13, 26, 26); icon(c, id, 447, y);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.textAlign = 'left'; c.fillText(KINDS[i].name, 466, y, 112); c.textAlign = 'center';
    }
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 505, 306, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var OC = GG.Orchestra = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, orchestra: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 92, -1180, -300, 5, true, 2); },
    labelOf: function () { return ['MUSIC', 'orchestra music stand']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to sort the instruments' : 'Tap to look at today\u2019s instruments';
    },

    /* ---------- in the world ---------- */
    /* a little table with a music stand and a small red drum. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 40;
      cv.width = 52 * S; cv.height = 44 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        GG.dr.stand(c);
        rect(c, '#3a3a3a', -7, -30, 1.2, 16);
        rect(c, '#2a2a2a', -14, -36, 14, 9);
        rect(c, '#f8f4e8', -13, -35, 12, 7);
        nib(c, '#3a3a3a', 0.5); for (var i = 0; i < 3; i++) sline(c, -12, -33.5 + i * 2, -2, -33.5 + i * 2);
        rect(c, '#c83a3a', 3, -21, 11, 6); c.fillStyle = '#ece4d4'; oval(c, 8.5, -21, 5.5, 1.6);
        nib(c, '#c89a5a', 0.8); sline(c, 6, -22, 2, -27); sline(c, 11, -22, 15, -27);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('oc-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now();
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var C = v.run || (v.stage === 'guess' ? this.nextCard() : null), t = -1;
      if (!C && v.last) C = cardOf(v.last);
      if (!C) C = order()[0];
      if (v.stage === 'run' && v.run) {
        t = GG.dr.run(this, v, now, RUN, HOLD);
        if (t === null) return;
      } else if (v.last === C.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, 0, play);
      if (play) effect(c, C, f, t);
      else { c.fillStyle = '#f0b030'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 500, 120); }
      c.restore();
      if (t >= RUN) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      label(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      GG.dr.topCards(c, order(), C, G, v, 'k', 12, 152);
    }
  };
  GG.pickTable(OC, {
    key: 'orchestra', pre: 'oc', per: PER_DAY, order: order, qs: QS, facts: GG.ORCHESTRA_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'An orchestra has four families of instruments: strings, woodwind, brass and percussion. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which family is it in?';
    },
    run: 'Listen to it play\u2026', more: 'And a question about music:',
    rest: 'Those were today\u2019s three instruments. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three instruments for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the music stand: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(OC, { key: 'orchestra', pre: 'oc', hint: 'Near here there is a music stand with a little drum. Which family of the orchestra does each instrument belong to?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
