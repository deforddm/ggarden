/* Guin's Garden - v1.367: Semibreve, minim, crotchet or quaver?

   A note lengths board: on the left of the card, a picture about one of
   four musical notes that say how long a sound lasts: the semibreve (an
   American whole note, the only one with no stem, half of an older note
   called the breve), the minim (once the shortest note of all, an open
   head with a stem, an American half note), the crotchet (a name meaning
   a little hook, one beat in four-four time, called black in French) or
   the quaver (a name meaning to tremble, a flag on its stem, joined to
   others by beams); on the right, four little windows, each with a bar
   of music, where the card's one lights up in gold and plays, each note
   turning orange as its beat comes round. Each day
   three cards come up, one at a time, out of twelve, and she says which
   it is. The sound boards have loudness, an orchestra and the parts of a
   wave, but nothing on how music is written down.
   Checked (December 2026):
   - The Open University, OpenLearn, "An introduction to music theory",
     section 3.1: each value is half the one above it, so two minims, four
     crotchets or eight quavers make a semibreve; all have stems apart
     from the semibreve; the semibreve's and minim's heads are open and
     the shorter ones filled in; a quaver's flag, or tail, is always on the
     right-hand side of the stem.
   - musicteachers.co.uk, "Guide to time values": a semibreve lasts four
     beats, a minim two, a crotchet one and a quaver half a beat.
   - teoria.com, "Note values": whole, half, quarter, eighth and sixteenth
     notes, the British semibreve, minim, crotchet, quaver and semiquaver;
     a breve is two whole notes; a hemidemisemiquaver is a 64th note, half
     a demisemiquaver; shorter notes are grouped with a beam.
   - MusicRadar, "Can you guess how small a hemidemisemiquaver is?": a
     semibreve is hollow with no stem; quavers and shorter notes can be
     beamed at their stem ends, but crotchets and minims cannot; a
     semiquaver has a double tail; rests have the same values as notes but
     are written differently.
   - The Saturday Evening Post, "In a Word: Fascinatin' Rhythms" (2024):
     breve from the Latin brevis, short; minim from semibrevis minima, the
     shortest, once the shortest note but not for long; crotchet from the
     Old French crochet, a little hook; quaver from a verb for a singer's
     trembling voice, the note named for its speed.
   - Wikipedia, "Half note": named minima, least or smallest, as the
     shortest of the five values of early medieval notation; a hollow head
     with a straight stem; its rest a filled-in block on top of the middle
     line. Wikipedia, "Quarter note": from the Old French for a little
     hook, after the hook on the note in medieval writing; a filled-in
     head and a stem with no flag; one beat in a bar of four-four time;
     stems point up below the middle line and down on or above it.
   - Classical Music magazine, "What is a crotchet in music?": the French
     call it a noire, black; Americans a quarter note; quaver from a word
     meaning tremble or shake.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.notevalues = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(46,36,52,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8865;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'sem', name: 'Semibreve', short: 'Semibreve', secret: 'Four beats long' },
    { id: 'min', name: 'Minim', short: 'Minim', secret: 'Two beats long' },
    { id: 'cro', name: 'Crotchet', short: 'Crotchet', secret: 'One beat long' },
    { id: 'qua', name: 'Quaver', short: 'Quaver', secret: 'Half a beat long' }
  ];
  var CARDS = [
    { id: 'whole', k: 'sem', name: 'A whole note', ask: 'Americans call this note a whole note, and they name the shorter notes as parts of it.',
      says: 'Semibreve! A minim is half of it, and a crotchet a quarter of it.' },
    { id: 'nostem', k: 'sem', name: 'No stem at all', ask: 'Of the four notes here, it is the only one with no stem: just an open oval.',
      says: 'Semibreve! It lasts as long as eight quavers.' },
    { id: 'breve', k: 'sem', name: 'Half a breve', ask: 'Its name means half of an older note called the breve, from the Latin word for short.',
      says: 'Semibreve! A breve lasts as long as two of them.' },
    { id: 'shortest', k: 'min', name: 'Once the shortest', ask: 'In early music it was the shortest note of all, so it was named from the Latin for least or smallest.',
      says: 'Minim! It did not stay the shortest for long.' },
    { id: 'hollow', k: 'min', name: 'Hollow with a stem', ask: 'It has an open oval head, like the longest of the four, with a straight stem added.',
      says: 'Minim! It lasts half as long as a semibreve.' },
    { id: 'halfnote', k: 'min', name: 'A half note', ask: 'Americans call it a half note, because two of them last as long as a whole note.',
      says: 'Minim! Two crotchets fit in the time of one.' },
    { id: 'hook', k: 'cro', name: 'A little hook', ask: 'Its name comes from an Old French word for a little hook, after a hook on the note in medieval writing.',
      says: 'Crotchet! Americans call it a quarter note.' },
    { id: 'fourfour', k: 'cro', name: 'Four in a bar', ask: 'In four-four time it is one beat long, so four of them fill a bar.',
      says: 'Crotchet! Two quavers last just as long.' },
    { id: 'noire', k: 'cro', name: 'Black in French', ask: 'It has a filled-in head and a plain stem, and in France it is called a noire, meaning black.',
      says: 'Crotchet! Its stem points down when it sits on or above the middle line.' },
    { id: 'tremble', k: 'qua', name: 'A trembling voice', ask: 'Its name comes from an old word meaning to tremble or shake, like a singer\u2019s trembling voice.',
      says: 'Quaver! The note was named for how quick it is.' },
    { id: 'flag', k: 'qua', name: 'A flag on its stem', ask: 'It has a filled-in head and a flag, or tail, always drawn on the right of its stem.',
      says: 'Quaver! Americans call it an eighth note.' },
    { id: 'beams', k: 'qua', name: 'Joined by beams', ask: 'Two or more of these notes can be joined at their stem ends by a beam instead of flags.',
      says: 'Quaver! Crotchets and minims can never be joined this way.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'eight', q: 'How many quavers last as long as one semibreve?',
      opts: ['Eight', 'Four', 'Two'], right: 0,
      why: 'Each note lasts half as long as the one before, so a semibreve lasts as long as eight quavers.' },
    { id: 'brevis', q: 'What does the Latin word brevis, which gave the breve its name, mean?',
      opts: ['Short', 'Very long indeed', 'Loud'], right: 0,
      why: 'Brevis means short. A semibreve is half a breve.' },
    { id: 'nostemq', q: 'Which of these notes has no stem?',
      opts: ['Semibreve', 'Minim', 'Hemidemisemiquaver'], right: 0,
      why: 'The semibreve is just an open oval. All the shorter notes have stems.' },
    { id: 'american', q: 'What do Americans call a crotchet?',
      opts: ['A quarter note', 'A half note', 'A sixteenth note'], right: 0,
      why: 'A crotchet lasts a quarter as long as a semibreve, so Americans call it a quarter note.' },
    { id: 'minima', q: 'What does minima, the Latin word that gave the minim its name, mean?',
      opts: ['Least or smallest', 'Middle-sized', 'The most important one'], right: 0,
      why: 'It was the shortest note in early music, so it was named minima, meaning least or smallest.' },
    { id: 'side', q: 'Which side of the stem is a quaver\u2019s flag drawn on?',
      opts: ['The right', 'The left', 'Either side, at random'], right: 0,
      why: 'A quaver\u2019s flag, or tail, is always drawn on the right-hand side of the stem.' },
    { id: 'noireq', q: 'What is a crotchet called in French?',
      opts: ['Noire, meaning black', 'Petite, meaning small', 'Grande, meaning big'], right: 0,
      why: 'In France the crotchet is called a noire, which means black.' },
    { id: 'rest', q: 'Where does a minim rest sit on the stave?',
      opts: ['On top of the middle line', 'Hanging under the top line of all', 'Below the stave'], right: 0,
      why: 'A minim rest is a filled-in block sitting on top of the middle line of the stave.' }
  ];
  GG.NOTEVALUES_FACTS = [
    'Each of these four notes lasts half as long as the one before it: two minims, four crotchets or eight quavers last as long as one semibreve.',
    'Americans name these notes by fractions: whole notes, half notes, quarter notes and eighth notes.',
    'The breve, named from the Latin brevis, meaning short, lasts as long as two semibreves.',
    'The minim was named minima, meaning least or smallest, because it was once the shortest note of all.',
    'The crotchet takes its name from an Old French word for a little hook.',
    'The quaver was named after an old word meaning to tremble or shake, for how quick it is.',
    'All four notes have stems apart from the semibreve, and a quaver also has a flag on the right of its stem.',
    'A semiquaver has two tails and lasts half as long as a quaver. Americans call it a sixteenth note.',
    'Half a demisemiquaver is a hemidemisemiquaver, which Americans call a sixty-fourth note.',
    'Rests last just as long as the notes they match, but they are written differently. A minim rest is a filled-in block on top of the middle line.',
    'A note\u2019s stem points up when it sits below the middle line of the stave, and down when it is on or above it.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e2434', PLAY = '#e0820a';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function word(c, txt, x, y, col) {
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || '#5a4206'; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function paper(c, x, y, w, h) { backdrop(c, x, y, w, h, '#f8f2e4', '#ece0c8'); }
  /* five lines, sp apart, the middle one at y */
  function stave(c, x0, x1, y, sp, col) {
    nib(c, col || 'rgba(46,36,52,0.55)', 1.2);
    for (var i = -2; i <= 2; i++) sline(c, x0, y + i * sp, x1, y + i * sp);
  }
  /* a note at x,y (the centre of its head), s big: open or filled, with a
     stem going up or not, and flags on the right of its stem */
  function note(c, x, y, s, kind, col, down) {
    var rx = 6 * s, ry = 4.3 * s, a = -0.35;
    col = col || INK;
    c.save(); c.lineCap = 'round';
    if (kind === 'sem' || kind === 'min') {
      nib(c, col, (kind === 'sem' ? 2.4 : 2) * s);
      c.beginPath(); c.ellipse(x, y, rx - s, ry - s * 0.8, kind === 'sem' ? 0 : a, 0, TAU); c.stroke();
    } else { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, TAU); c.fill(); }
    if (kind !== 'sem') {
      var sx = down ? x - rx + 0.8 * s : x + rx - 0.8 * s, sy = down ? y + 30 * s : y - 30 * s;
      nib(c, col, 1.6 * s); sline(c, sx, y + (down ? 1 : -1) * s, sx, sy);
      if (kind === 'qua' && !down) {
        c.beginPath(); c.moveTo(sx, sy); c.bezierCurveTo(sx + 1 * s, sy + 8 * s, sx + 10 * s, sy + 10 * s, sx + 7 * s, sy + 20 * s); c.stroke();
      }
    }
    c.restore();
  }
  /* quavers joined by a beam: heads at xs, all at y */
  function beamed(c, xs, y, s, col, lit, litCol) {
    var top = y - 30 * s;
    xs.forEach(function (x, i) { note(c, x, y, s, 'cro', lit === i ? (litCol || GOLD) : col); });
    nib(c, col || INK, 4 * s); c.lineCap = 'butt';
    sline(c, xs[0] + 6 * s - 0.8 * s, top + 1.5 * s, xs[xs.length - 1] + 6 * s - 0.8 * s, top + 1.5 * s);
    c.lineCap = 'round';
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    paper(c, 18, 54, 184, 248);
    if (id === 'whole') {
      stave(c, 28, 192, 170, 10);
      note(c, 110, 170, 2.2, 'sem');
      word(c, 'whole', 110, 100, '#5a4206');
      tag(c, 'what Americans call it', 110, 282);
    } else if (id === 'nostem') {
      note(c, 110, 168, 4.2, 'sem');
      tag(c, 'just an open oval', 110, 282);
    } else if (id === 'breve') {
      /* a breve: an oval between two pairs of upright lines */
      stave(c, 28, 192, 130, 9);
      note(c, 110, 130, 1.8, 'sem');
      nib(c, INK, 2.4); for (i = 0; i < 2; i++) { var bx = i ? 128 : 92; sline(c, bx - 2, 116, bx - 2, 144); sline(c, bx + 2, 116, bx + 2, 144); }
      word(c, 'brevis', 80, 204); word(c, 'short', 148, 204, '#8a5a20');
      tag(c, 'half of a breve', 110, 282);
    } else if (id === 'shortest') {
      /* old music, with diamond-shaped heads on long stems */
      backdrop(c, 18, 54, 184, 248, '#efe0bc', '#dcc89c');
      stave(c, 28, 192, 140, 10, 'rgba(150,40,30,0.55)');
      for (i = 0; i < 5; i++) {
        var dx = 46 + i * 32, dy = 150 - (i % 3) * 10;
        c.fillStyle = INK; c.beginPath(); c.moveTo(dx, dy - 7); c.lineTo(dx + 5, dy); c.lineTo(dx, dy + 7); c.lineTo(dx - 5, dy); c.closePath(); c.fill();
        nib(c, INK, 2); sline(c, dx, dy - 7, dx, dy - 34);
      }
      word(c, 'least or smallest', 110, 214);
      tag(c, 'the shortest, once', 110, 282);
    } else if (id === 'hollow') {
      note(c, 96, 210, 3.6, 'min');
      tag(c, 'open, with a stem', 110, 282);
    } else if (id === 'halfnote') {
      stave(c, 28, 192, 160, 9);
      note(c, 56, 160, 1.6, 'sem');
      word(c, '=', 86, 160, INK);
      note(c, 116, 160, 1.6, 'min'); note(c, 160, 160, 1.6, 'min');
      tag(c, 'two halves', 110, 282);
    } else if (id === 'hook') {
      /* a shepherd's crook, the shape of a little hook */
      nib(c, '#8a5f36', 7); c.beginPath(); c.moveTo(110, 262); c.lineTo(110, 130); c.arc(130, 130, 20, Math.PI, Math.PI * 2 + 0.9); c.stroke();
      word(c, 'a little hook', 110, 86);
      tag(c, 'from Old French', 110, 282);
    } else if (id === 'fourfour') {
      stave(c, 28, 192, 170, 9);
      c.font = '900 22px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = INK;
      c.fillText('4', 42, 160); c.fillText('4', 42, 180);
      for (i = 0; i < 4; i++) { note(c, 74 + i * 32, 179 - (i % 2) * 9, 1.2, 'cro'); word(c, String(i + 1), 74 + i * 32, 112); }
      nib(c, INK, 2); sline(c, 190, 152, 190, 188);
      tag(c, 'four-four time', 110, 282);
    } else if (id === 'noire') {
      note(c, 92, 212, 3.6, 'cro');
      word(c, 'noire', 160, 110); word(c, 'black', 160, 134, '#8a5a20');
      tag(c, 'in France', 110, 282);
    } else if (id === 'tremble') {
      /* a trembling line of song */
      c.fillStyle = '#ffffff'; GG.roundRect(c, 32, 112, 156, 96, 18); c.fill();
      c.beginPath(); c.moveTo(60, 204); c.lineTo(48, 232); c.lineTo(84, 204); c.closePath(); c.fill();
      nib(c, '#8a4ac8', 3); c.beginPath();
      for (i = 0; i <= 60; i++) { var f = i / 60; c.lineTo(46 + f * 128, 160 + Math.sin(f * TAU * 6) * (4 + 8 * f)); }
      c.stroke();
      word(c, 'to tremble or shake', 110, 86);
      tag(c, 'an old word', 110, 282);
    } else if (id === 'flag') {
      note(c, 92, 214, 3.6, 'qua');
      tag(c, 'a flag on the right', 110, 282);
    } else if (id === 'beams') {
      stave(c, 28, 192, 180, 9);
      beamed(c, [56, 92, 128, 164], 189, 1.3);
      word(c, 'a beam', 110, 112);
      tag(c, 'joined together', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2e2434';
  var IX = { sem: 238, min: 284, cro: 330, qua: 376 }, IY = 86;
  var WX = { sem: 222, min: 310, cro: 222, qua: 310 }, WY = { sem: 140, min: 140, cro: 206, qua: 206 }, WW = 84, WH = 62;
  var HOW_MANY = { sem: 1, min: 2, cro: 4, qua: 8 }, BAR = 2.4;
  /* which note of the bar is sounding at time t, and which of the four
     beats: one bar every BAR seconds */
  function playing(k, t) {
    var f = ((t % BAR) + BAR) % BAR / BAR;
    return { note: Math.floor(f * HOW_MANY[k]), beat: Math.floor(f * 4) };
  }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    paper(c, x, y, WW, WH);
    var n = HOW_MANY[k], p = lit ? playing(k, t) : { note: -1, beat: -1 }, i, w = 66 / n, s = k === 'qua' ? 0.62 : 0.86, my = y + 44;
    /* the four beats of the bar, along the top */
    for (i = 0; i < 4; i++) { c.fillStyle = i === p.beat ? PLAY : 'rgba(46,36,52,0.3)'; circ(c, x + 17 + i * 16.5, y + 7, i === p.beat ? 3.6 : 3); }
    stave(c, x + 4, x + WW - 4, my - 6, 4);
    nib(c, 'rgba(46,36,52,0.6)', 1.2); sline(c, x + WW - 5, my - 14, x + WW - 5, my + 2);
    if (k === 'qua') {
      for (i = 0; i < 4; i++) beamed(c, [x + 10 + (2 * i + 0.5) * w - 4, x + 10 + (2 * i + 1.5) * w - 4], my, s, INK, p.note - 2 * i, PLAY);
    } else {
      for (i = 0; i < n; i++) note(c, x + 10 + (i + 0.5) * w - 4, my, s, k, i === p.note ? PLAY : INK);
    }
    c.restore();
  }
  var SAY = { sem: 'one to a bar', min: 'two to a bar', cro: 'four to a bar', qua: 'eight to a bar' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-notevalues', BG, 0.6, function (e2) {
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

  /* the key at the side: a little sign for each, the note itself */
  function sign(c, k, x, y) {
    c.fillStyle = '#f6f0e0'; circ(c, x, y, 15);
    note(c, k === 'sem' ? x : x - 3, k === 'sem' ? y : y + 6, k === 'sem' ? 1 : 0.62, k, INK);
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which note is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.NoteValues = GG.dr.kit('notevalues', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.playing = playing;
  GG.pickTable(SET, {
    key: 'notevalues', pre: 'qp', per: PER_DAY, order: order, qs: QS, facts: GG.NOTEVALUES_FACTS, next: 'nextCard',
    intro: 'Here are four notes that show how long a sound lasts in music.',
    q: 'Which note is it?',
    run: 'Off to find out\u2026', more: 'And a question about the note lengths:',
    at: 'the note lengths board'
  });
  GG.tableBase(SET, { label: ['NOTE LENGTHS', 'note lengths board'], prompt: ['Tap to look at four lengths of musical note', 'Tap to look at today\u2019s note lengths cards'], spot: [294, -300, -1180, 14, true, 2], key: 'notevalues', pre: 'qp', hint: 'Near here there is a note lengths board. Is each card about the semibreve, the minim, the crotchet or the quaver?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a gold quaver on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#2e2434'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#ffd84a'; c.beginPath(); c.ellipse(-4, -24, 5, 3.6, -0.35, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#ffd84a'; c.lineWidth = 2.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0.4, -25); c.lineTo(0.4, -45); c.bezierCurveTo(1.2, -40, 8, -38, 6, -31); c.stroke();
    }], draw: ['qp-stage', GG.dr.scene(SET, 'screen-notevalues', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
