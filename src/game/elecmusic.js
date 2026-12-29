/* Guin's Garden - v1.399: Guitar, theremin, synthesiser or organ?

   An electric music board, four instruments that use electricity: on the
   left of the card, a picture of something about one of them: an electric
   guitar (its pickups are magnets wound with coils of very fine wire,
   which turn the strings' vibrations into electric signals; the most
   common kind has six strings; Les Paul built one with a solid body in
   1940), a theremin (it is played without being touched; one antenna sets
   the pitch and the other the volume; it was invented in October 1920 and
   named after its inventor), a synthesiser (Robert Moog's was first sold
   in 1964; it can imitate instruments such as strings and horns; its
   oscillators make waves, and its filters cut or boost some frequencies)
   or a Hammond organ (until 1975 its sound came from metal tonewheels
   turning near pickups; it was first sold to churches, costing less than
   a pipe organ blown by air; around two million have been made since
   1935); on the right, four little windows, where the card's one lights
   up in gold and comes to life: a guitar string wobbles over a pickup and
   a speaker sounds, a hand moves towards a theremin's antenna and the note
   rises, a synthesiser's wave is smoothed by its filter, and an organ's
   tonewheels turn as its drawbars slide out. Each day three cards come up,
   one at a time, out of twelve, and she says which it is. The electricity
   boards have circuits, power stations and the people behind electricity,
   but none on music.
   Checked (December 2026):
   - Wikipedia, Electric guitar: it uses one or more pickups to convert
     the vibrations of its strings into electrical signals; pickups are
     magnets wound with coils of very fine wire; it is normally plugged
     into a guitar amplifier and speaker; invented in 1932 and taken up by
     jazz players; Les Paul built a working solid-body one in 1940, and the
     first mass-produced solid-body ones were first made in 1950; the
     six-string guitar is the most common type.
   - Wikipedia, Theremin: an electronic instrument controlled without
     physical contact by the performer; the distance from one antenna sets
     the pitch and from the other the volume; higher notes are played by
     moving the hand closer to the pitch antenna; invented in October 1920
     by a Russian physicist known in the West as Leon Theremin, who
     patented it in the United States in 1928; it found great success in
     many films.
   - Wikipedia, Synthesizer (also synthesiser): an electronic instrument
     that generates audio signals; oscillators produce waveforms, and
     filters cut or boost frequencies; the Moog synthesizer, developed by
     Robert Moog, was first sold in 1964; in 1970 the smaller Minimoog was
     the first sold in music stores; it can imitate instruments such as
     strings and horns; keyboards became the standard way to play them;
     the RCA Mark II Sound Synthesizer was completed in 1957 at the RCA
     laboratories in Princeton, New Jersey.
   - Wikipedia, Hammond organ: an electric organ invented by Laurens
     Hammond and John M. Hanert, first made in 1935; until 1975 its sound
     came from a metal tonewheel turning near an electromagnetic pickup;
     Hammond got the idea from the moving gears of his electric clocks; a
     drawbar is a metal slider that sets the volume of one part of the
     sound; it was first sold to churches as a lower-cost choice than the
     wind-driven pipe organ; it is often played through a Leslie speaker;
     around two million have been made.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.elecmusic = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(46,58,74,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9825;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'eg', name: 'Electric guitar', short: 'Guitar', secret: 'Strings and pickups' },
    { id: 'th', name: 'Theremin', short: 'Theremin', secret: 'Played in the air' },
    { id: 'sy', name: 'Synthesiser', short: 'Synthesiser', secret: 'Oscillators and filters' },
    { id: 'ho', name: 'Hammond organ', short: 'Organ', secret: 'Spinning tonewheels' }
  ];
  var CARDS = [
    { id: 'magnets', k: 'eg', name: 'Magnets and wire', ask: 'Its pickups are magnets wound with coils of very fine wire, which turn the strings\u2019 wobbles into electric signals.',
      says: 'Electric guitar! The signals go to an amplifier and a speaker, which make them loud.' },
    { id: 'six', k: 'eg', name: 'Six strings', ask: 'The most common kind has six strings, which the player plucks or strums.',
      says: 'Electric guitar! It was invented in 1932, and jazz players were among the first to play it.' },
    { id: 'solid', k: 'eg', name: 'Solid in 1940', ask: 'Les Paul built one with a solid wooden body, with no hollow inside, in 1940.',
      says: 'Electric guitar! The first solid ones made in large numbers came in 1950.' },
    { id: 'notouch', k: 'th', name: 'No touching', ask: 'It is played without being touched at all: the player moves their hands in the air near it.',
      says: 'Theremin! It feels how near the player\u2019s hands are.' },
    { id: 'antennas', k: 'th', name: 'Two antennas', ask: 'One of its antennas sets how high the note is, and the other sets how loud it is.',
      says: 'Theremin! A hand moving closer to the pitch antenna makes the note higher.' },
    { id: 'oct1920', k: 'th', name: 'October 1920', ask: 'A Russian scientist invented it in October 1920, and it is named after him.',
      says: 'Theremin! He was known in the West as Leon Theremin.' },
    { id: 'moog', k: 'sy', name: 'Moog in 1964', ask: 'The one Robert Moog made was first sold in 1964.',
      says: 'Synthesiser! In 1970 his smaller one, the Minimoog, was the first sold in music shops.' },
    { id: 'horns', k: 'sy', name: 'Violins and horns', ask: 'It can copy the sounds of other instruments, such as violins and horns.',
      says: 'Synthesiser! Its name is often made shorter: a synth.' },
    { id: 'waves', k: 'sy', name: 'Waves and filters', ask: 'Its oscillators make waves of sound, and its filters cut or boost some of their frequencies.',
      says: 'Synthesiser! Most are played with a keyboard.' },
    { id: 'wheels', k: 'ho', name: 'Spinning wheels', ask: 'Until 1975, its sound came from metal wheels with wavy edges turning near pickups.',
      says: 'Hammond organ! Its inventor got the idea from the gears of his electric clocks.' },
    { id: 'church', k: 'ho', name: 'Sold to churches', ask: 'It was first sold to churches, costing less than the big kind with pipes blown by air.',
      says: 'Hammond organ! It was first made in 1935.' },
    { id: 'million', k: 'ho', name: 'Two million made', ask: 'Around two million of them have been made since the first one in 1935.',
      says: 'Hammond organ! It was invented by Laurens Hammond and John M. Hanert.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'pickupq', q: 'What turns an electric guitar\u2019s string wobbles into electric signals?',
      opts: ['Its pickups', 'Its tuning pegs', 'Its strap'], right: 0,
      why: 'An electric guitar\u2019s pickups, magnets wound with fine wire, turn the strings\u2019 wobbles into electric signals.' },
    { id: 'stringsq', q: 'How many strings does the most common electric guitar have?',
      opts: ['Six', 'Two', 'Ten'], right: 0,
      why: 'The most common electric guitar has six strings.' },
    { id: 'touchq', q: 'How is a theremin played?',
      opts: ['Without touching it', 'By blowing into it', 'By hitting it'], right: 0,
      why: 'A theremin is played without being touched: the player moves their hands in the air near its antennas.' },
    { id: 'higherq', q: 'What happens when a hand moves closer to a theremin\u2019s pitch antenna?',
      opts: ['The note gets higher', 'The note stops', 'It gets quieter'], right: 0,
      why: 'Moving a hand closer to the pitch antenna makes a theremin\u2019s note higher.' },
    { id: 'moogq', q: 'Who made a synthesiser that was first sold in 1964?',
      opts: ['Robert Moog', 'Les Paul', 'Laurens Hammond'], right: 0,
      why: 'Robert Moog\u2019s synthesiser was first sold in 1964.' },
    { id: 'copyq', q: 'Which sounds can a synthesiser copy?',
      opts: ['Violins and horns', 'Only drums', 'None at all'], right: 0,
      why: 'A synthesiser can copy the sounds of other instruments, such as violins and horns.' },
    { id: 'wheelq', q: 'What made the sound in a Hammond organ before 1975?',
      opts: ['Spinning tonewheels', 'Pipes blown by air', 'Plucked strings'], right: 0,
      why: 'Until 1975, a Hammond organ\u2019s sound came from metal tonewheels turning near pickups.' },
    { id: 'churchq', q: 'Who was the Hammond organ first sold to?',
      opts: ['Churches', 'Libraries', 'Ships'], right: 0,
      why: 'The Hammond organ was first sold to churches, as it cost less than a pipe organ.' }
  ];
  GG.ELECMUSIC_FACTS = [
    'An electric guitar\u2019s pickups are magnets wound with coils of very fine wire.',
    'An electric guitar is usually plugged into an amplifier and a speaker.',
    'The electric guitar was invented in 1932, and jazz players were among the first to take it up.',
    'The first electric guitars with solid bodies made in large numbers came in 1950.',
    'A theremin has two antennas. Moving a hand closer to the pitch antenna makes the note higher.',
    'The theremin\u2019s inventor took it to the United States, where he patented it in 1928.',
    'The theremin\u2019s sound can be heard in many films.',
    'A synthesiser is an electronic instrument that makes sound signals. It is often called a synth for short.',
    'Most synthesisers are played with a keyboard.',
    'An early synthesiser, the RCA Mark II, was finished in 1957, in a laboratory in Princeton, New Jersey.',
    'On a Hammond organ, metal sliders called drawbars set how loud each part of the sound is.',
    'A Hammond organ is often played through a Leslie speaker.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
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
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  /* an electric guitar lying on its side, its body's middle at (x,y), s its size (about 1 = 150 px long); o.wob how far the strings wobble */
  function guitar(c, x, y, s, o) {
    o = o || {};
    c.save(); c.translate(x, y); c.scale(s, s); c.rotate(o.rot || 0);
    /* the neck and the head */
    c.fillStyle = '#c89a5a'; c.fillRect(20, -6, 96, 12);
    c.fillStyle = '#3a2a1e'; rr(c, 112, -10, 26, 20, 5); c.fill();
    c.fillStyle = '#d8d0c0'; for (var p = 0; p < 3; p++) { circ(c, 118 + p * 7, -12, 2.2); circ(c, 118 + p * 7, 12, 2.2); }
    nib(c, '#e8dcc0', 1); for (var f = 0; f < 10; f++) sline(c, 30 + f * 9, -6, 30 + f * 9, 6);
    /* the body, with two horns at the neck */
    c.fillStyle = o.col || '#d84a3a';
    c.beginPath(); c.moveTo(24, -10); c.quadraticCurveTo(12, -34, -6, -24); c.quadraticCurveTo(-26, -34, -44, -26); c.quadraticCurveTo(-64, -14, -58, 0);
    c.quadraticCurveTo(-64, 14, -44, 26); c.quadraticCurveTo(-26, 34, -6, 24); c.quadraticCurveTo(12, 34, 24, 10); c.quadraticCurveTo(10, 0, 24, -10); c.closePath(); c.fill();
    nib(c, 'rgba(0,0,0,0.3)', 1.5); c.stroke();
    c.fillStyle = '#f4f0e8'; c.beginPath(); c.moveTo(14, -8); c.quadraticCurveTo(-10, -20, -34, -12); c.lineTo(-34, 14); c.quadraticCurveTo(-10, 20, 14, 8); c.closePath(); c.fill();
    /* the pickups, the bridge and the knobs */
    c.fillStyle = '#2a2a2e'; c.fillRect(-2, -9, 7, 18); c.fillRect(-16, -9, 7, 18); c.fillStyle = '#8a8a90'; c.fillRect(-30, -8, 5, 16);
    c.fillStyle = '#c8c8cc'; for (var q = 0; q < 6; q++) { circ(c, 1.5, -7 + q * 2.8, 0.8); circ(c, -12.5, -7 + q * 2.8, 0.8); }
    c.fillStyle = '#e8e0c8'; circ(c, -42, 14, 3.2); circ(c, -48, 6, 3.2);
    /* six strings, from the bridge to the head */
    nib(c, '#f0f0f0', 0.8);
    var wob = o.wob || 0;
    for (var i = 0; i < 6; i++) { var yy = -6.5 + i * 2.6; c.beginPath(); c.moveTo(-28, yy); c.quadraticCurveTo(40, yy + wob * (i % 2 ? 1 : -1), 116, yy * 0.9); c.stroke(); }
    c.restore();
  }
  /* a theremin on its stand, its box's middle at (x,y), s its size: a tall pitch antenna at the right, a loop for the volume at the left */
  function theremin(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    nib(c, '#5a5a62', 3); sline(c, 0, 12, 0, 70); sline(c, 0, 70, -18, 84); sline(c, 0, 70, 18, 84);
    c.fillStyle = '#8a5a34'; rr(c, -40, -12, 80, 24, 4); c.fill();
    c.fillStyle = '#a8744a'; c.fillRect(-36, -9, 72, 4);
    c.fillStyle = '#2a2a2e'; circ(c, -14, 4, 3); circ(c, 14, 4, 3);
    nib(c, '#b8bcc4', 3); sline(c, 34, -12, 34, -86);
    nib(c, '#b8bcc4', 3); c.beginPath(); c.moveTo(-36, -2); c.lineTo(-48, -2); c.stroke();
    c.beginPath(); c.ellipse(-62, -2, 14, 8, 0, 0, TAU); c.stroke();
    c.restore();
  }
  /* a hand, seen from the side, its palm's middle at (x,y), facing left (dir -1) or right (dir 1) */
  function hand(c, x, y, s, dir) {
    c.save(); c.translate(x, y); c.scale(s * (dir || 1), s);
    c.fillStyle = '#f2c8a4';
    rr(c, -10, -9, 20, 18, 6); c.fill();
    for (var f = 0; f < 4; f++) { rr(c, 6, -9 + f * 4.6, 14 - Math.abs(f - 1.5) * 2, 4, 2); c.fill(); }
    rr(c, -2, -15, 6, 9, 3); c.fill();
    c.fillRect(-26, -6, 18, 12);
    nib(c, '#d89c78', 1); rr(c, -10, -9, 20, 18, 6); c.stroke();
    c.restore();
  }
  /* a keyboard, its top left at (x,y), w wide and h tall, n white keys; down lights one key */
  function keys(c, x, y, w, h, n, down) {
    var kw = w / n, i;
    c.fillStyle = '#ffffff'; c.fillRect(x, y, w, h);
    for (i = 0; i < n; i++) if (i === down) { c.fillStyle = '#ffe08a'; c.fillRect(x + i * kw, y, kw, h); }
    nib(c, '#9aa0b0', 1); for (i = 0; i <= n; i++) sline(c, x + i * kw, y, x + i * kw, y + h);
    c.fillStyle = '#22242a';
    for (i = 0; i < n - 1; i++) { var m = i % 7; if (m === 2 || m === 6) continue; c.fillRect(x + (i + 0.68) * kw, y, kw * 0.64, h * 0.6); }
  }
  /* a synthesiser, its top left at (x,y), w wide: knobs above a keyboard */
  function synth(c, x, y, w, o) {
    o = o || {};
    var h = w * 0.42;
    c.fillStyle = '#3a3e48'; rr(c, x, y, w, h, 5); c.fill();
    c.fillStyle = '#c8a070'; c.fillRect(x, y + h * 0.1, w * 0.04, h * 0.8); c.fillRect(x + w * 0.96, y + h * 0.1, w * 0.04, h * 0.8);
    for (var k = 0; k < 6; k++) { c.fillStyle = '#d8d8de'; circ(c, x + w * (0.14 + k * 0.144), y + h * 0.22, w * 0.03); nib(c, '#3a3e48', 1.2); sline(c, x + w * (0.14 + k * 0.144), y + h * 0.22, x + w * (0.14 + k * 0.144) + w * 0.02 * Math.cos(k + (o.turn || 0)), y + h * 0.22 - w * 0.02 * Math.sin(k + (o.turn || 0))); }
    keys(c, x + w * 0.06, y + h * 0.42, w * 0.88, h * 0.5, 14, o.down);
  }
  /* a tonewheel, side on: a metal disc with a wavy edge, at (x,y), r across, turned by a */
  function tonewheel(c, x, y, r, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = '#d8b060'; c.beginPath();
    for (var i = 0; i <= 96; i++) { var t = i / 96 * TAU, rr2 = r * (1 + 0.05 * Math.cos(t * 8)); if (i) c.lineTo(Math.cos(t) * rr2, Math.sin(t) * rr2); else c.moveTo(Math.cos(t) * rr2, Math.sin(t) * rr2); }
    c.closePath(); c.fill(); nib(c, '#a8803a', Math.max(1, r * 0.04)); c.stroke();
    c.fillStyle = '#ecd08a'; circ(c, 0, 0, r * 0.62); c.fillStyle = '#d8b060'; circ(c, 0, 0, r * 0.5);
    c.fillStyle = '#8a6a3a'; circ(c, 0, 0, r * 0.16);
    c.fillStyle = 'rgba(255,255,255,0.5)'; circ(c, r * 0.35, -r * 0.35, r * 0.08);
    c.restore();
  }
  /* a pickup beside a wheel or a string: a little magnet with wire wound round it */
  function pickup(c, x, y, w, h) {
    c.fillStyle = '#2a2a2e'; c.fillRect(x, y, w, h);
    nib(c, '#c8783a', 1.4); for (var i = 2; i < h - 1; i += 3) sline(c, x - 2, y + i, x + w + 2, y + i);
    c.fillStyle = '#c84a3a'; c.fillRect(x + w * 0.2, y - 5, w * 0.6, 5);
  }
  /* an organ: a wooden cabinet with two keyboards and drawbars; its top left at (x,y), w wide; o.bars how far each drawbar is out */
  function organ(c, x, y, w, o) {
    o = o || {};
    var h = w * 0.8;
    c.fillStyle = '#8a5a34'; c.fillRect(x, y, w, h);
    c.fillStyle = '#6e4628'; c.fillRect(x - w * 0.04, y - w * 0.04, w * 1.08, w * 0.06);
    c.fillStyle = '#a8744a'; c.fillRect(x + w * 0.1, y + h * 0.56, w * 0.8, h * 0.4);
    var bars = o.bars || [0.6, 0.8, 0.4, 0.9, 0.3, 0.5, 0.7, 0.2, 0.5], cols = ['#6a3a2a', '#6a3a2a', '#f4f0e8', '#f4f0e8', '#22242a', '#f4f0e8', '#22242a', '#22242a', '#f4f0e8'];
    for (var i = 0; i < bars.length; i++) { var bx = x + w * (0.14 + i * 0.08); c.fillStyle = '#4a3020'; c.fillRect(bx, y + h * 0.04, w * 0.04, h * 0.2); c.fillStyle = cols[i]; c.fillRect(bx, y + h * 0.04, w * 0.04, h * 0.2 * bars[i]); c.fillStyle = cols[i]; c.fillRect(bx - w * 0.008, y + h * 0.04 + h * 0.2 * bars[i] - 2, w * 0.056, 4); }
    keys(c, x + w * 0.06, y + h * 0.28, w * 0.88, h * 0.1, 14, o.down);
    keys(c, x + w * 0.06, y + h * 0.4, w * 0.88, h * 0.1, 14);
  }
  /* a loudspeaker at (x,y), r across; p makes its cone push out */
  function speaker(c, x, y, r, p) {
    c.fillStyle = '#2a2a2e'; rr(c, x - r * 1.1, y - r * 1.3, r * 2.2, r * 2.6, 4); c.fill();
    c.fillStyle = '#5a5a62'; circ(c, x, y, r * (1 + (p || 0) * 0.08)); c.fillStyle = '#3a3a40'; circ(c, x, y, r * 0.55); c.fillStyle = '#8a8a92'; circ(c, x, y, r * 0.2);
    if (p) { nib(c, GOLD, 2); c.globalAlpha *= 1; for (var k = 1; k <= 2; k++) { c.beginPath(); c.arc(x + r * 0.6, y, r * (0.9 + k * 0.45), -0.6, 0.6); c.stroke(); } }
  }
  /* a wave across from x0 to x1 about y: kind 'saw' or 'sine', amp a, n waves */
  function wave(c, x0, x1, y, a, n, kind, col, wid) {
    nib(c, col || '#4a8ad8', wid || 2.5); c.beginPath();
    for (var i = 0; i <= 120; i++) { var u = i / 120, px = x0 + (x1 - x0) * u, ph = u * n, py = kind === 'saw' ? y + a * (1 - 2 * (ph - Math.floor(ph))) : y + a * Math.sin(ph * TAU); if (i) c.lineTo(px, py); else c.moveTo(px, py); }
    c.stroke();
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function table(c) { backdrop(c, 18, 54, 184, 248, '#e4e8f2', '#d4dae8'); }
  function stage(c) { backdrop(c, 18, 54, 184, 248, '#3a3e58', '#5a5e7a'); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'magnets') {
      table(c);
      /* a pickup, big: a magnet wound with wire, strings across its top, and its signal going off along a cable */
      c.fillStyle = '#2a2a2e'; c.fillRect(70, 120, 80, 90);
      nib(c, '#c8783a', 2); for (var i = 124; i < 208; i += 4) sline(c, 64, i, 156, i);
      c.fillStyle = '#c84a3a'; c.fillRect(84, 100, 52, 20); c.fillStyle = '#d8dce4'; c.fillRect(84, 100, 26, 20);
      nib(c, '#7a7e8a', 2); for (var s = 0; s < 6; s++) sline(c, 24, 82 + s * 4, 196, 82 + s * 4);
      nib(c, '#3a3a40', 4); c.beginPath(); c.moveTo(150, 200); c.quadraticCurveTo(180, 210, 176, 246); c.stroke();
      wave(c, 30, 66, 236, 8, 3, 'sine', '#c8642a', 2.5);
      tag(c, 'magnets and wire', 110, 282);
    } else if (id === 'six') {
      table(c);
      guitar(c, 86, 184, 0.82, { rot: -0.55 });
      box(c, '6', 162, 82, 36);
      tag(c, 'six strings', 110, 282);
    } else if (id === 'solid') {
      table(c);
      /* a plank of solid wood with strings and a pickup, as the first solid ones looked */
      c.fillStyle = '#b8864a'; c.fillRect(46, 140, 128, 34); c.fillStyle = '#c89a5a'; c.fillRect(174, 148, 28, 18);
      nib(c, '#8a5a2a', 1); for (var g = 0; g < 5; g++) sline(c, 50, 146 + g * 6, 170, 146 + g * 6);
      c.fillStyle = '#2a2a2e'; c.fillRect(98, 144, 10, 26);
      nib(c, '#f0f0f0', 1); for (var t = 0; t < 6; t++) sline(c, 56, 147 + t * 4, 202, 149 + t * 3);
      box(c, '1940', 110, 96, 70);
      tag(c, 'solid in 1940', 110, 282);
    } else if (id === 'notouch') {
      stage(c);
      theremin(c, 110, 176, 0.9);
      hand(c, 160, 130, 1.2, -1); hand(c, 40, 150, 1.2, 1);
      nib(c, GOLD, 2); for (var k = 0; k < 3; k++) { c.beginPath(); c.arc(150, 130, 14 + k * 7, 2.4, 3.9); c.stroke(); }
      tag(c, 'no touching', 110, 282);
    } else if (id === 'antennas') {
      stage(c);
      theremin(c, 110, 190, 0.95);
      c.font = '800 16px Nunito, sans-serif'; box(c, 'high', 160, 86, 56); box(c, 'loud', 54, 136, 56);
      tag(c, 'two antennas', 110, 282);
    } else if (id === 'oct1920') {
      table(c);
      c.fillStyle = '#ffffff'; c.fillRect(48, 76, 124, 132); c.fillStyle = '#4a6ab8'; c.fillRect(48, 76, 124, 34);
      words(c, 'OCTOBER', 110, 93, 18, '#ffffff'); words(c, '1920', 110, 150, 36, '#3a3e58');
      nib(c, '#b8b0a8', 1); for (var d = 0; d < 6; d++) c.strokeRect(58 + d * 18, 180, 14, 12);
      theremin(c, 156, 236, 0.4);
      tag(c, 'October 1920', 110, 282);
    } else if (id === 'moog') {
      table(c);
      /* a big box of modules with patch cords, on top of a keyboard */
      box(c, '1964', 110, 74, 70);
      c.fillStyle = '#c8a070'; c.fillRect(30, 96, 160, 84); c.fillStyle = '#2a2c34'; c.fillRect(36, 102, 148, 72);
      for (var m = 0; m < 4; m++) for (var n = 0; n < 3; n++) { c.fillStyle = '#d8d8de'; circ(c, 52 + m * 38, 116 + n * 22, 6); }
      nib(c, '#e8a83a', 3); c.beginPath(); c.moveTo(52, 116); c.quadraticCurveTo(80, 166, 128, 138); c.stroke();
      nib(c, '#5aa8e0', 3); c.beginPath(); c.moveTo(90, 160); c.quadraticCurveTo(120, 180, 166, 116); c.stroke();
      synth(c, 34, 190, 152, {});
      tag(c, 'Moog in 1964', 110, 282);
    } else if (id === 'horns') {
      table(c);
      synth(c, 30, 176, 160, { down: 5 });
      /* a violin and a horn, the sounds it can copy */
      /* a violin, with its curly scroll, f-holes and bow */
      c.fillStyle = '#b8643a'; ell(c, 66, 140, 19, 18); ell(c, 66, 104, 15, 15); c.fillRect(56, 108, 20, 30);
      c.fillStyle = '#2a1e18'; c.fillRect(63, 64, 6, 66); c.fillStyle = '#8a4a2a'; circ(c, 66, 64, 5);
      nib(c, '#2a1e18', 1.5); c.beginPath(); c.arc(58, 122, 3, -1.2, 1.2); c.stroke(); c.beginPath(); c.arc(74, 122, 3, 1.9, 4.4); c.stroke();
      c.fillStyle = '#3a2a1e'; c.fillRect(60, 148, 12, 4);
      nib(c, '#7a5a3a', 2.5); sline(c, 30, 160, 104, 86); nib(c, '#f4f0e8', 1); sline(c, 33, 155, 101, 87);
      /* a trumpet, a horn with three valves and a wide bell */
      nib(c, '#e8b83a', 5); sline(c, 116, 118, 170, 118); c.beginPath(); c.moveTo(124, 118); c.lineTo(124, 136); c.lineTo(164, 136); c.lineTo(164, 118); c.stroke();
      c.fillStyle = '#e8b83a'; c.beginPath(); c.moveTo(166, 113); c.lineTo(196, 98); c.lineTo(196, 140); c.lineTo(166, 123); c.closePath(); c.fill();
      c.fillStyle = '#c8962a'; ell(c, 196, 119, 4, 21);
      for (var v = 0; v < 3; v++) { c.fillStyle = '#d8a83a'; c.fillRect(134 + v * 10, 100, 6, 16); c.fillStyle = '#f4e0a0'; c.fillRect(133 + v * 10, 96, 8, 4); }
      c.fillStyle = '#c8962a'; c.fillRect(108, 115, 10, 6);
      tag(c, 'violins and horns', 110, 282);
    } else if (id === 'waves') {
      stage(c);
      wave(c, 26, 92, 120, 22, 2.5, 'saw', '#f0a84a', 3);
      c.fillStyle = '#5a6a8a'; rr(c, 92, 96, 36, 48, 6); c.fill(); words(c, 'filter', 110, 162, 15, '#f6f4ea');
      wave(c, 128, 196, 120, 18, 2.5, 'sine', '#6ad0f0', 3);
      synth(c, 34, 190, 152, {});
      tag(c, 'waves and filters', 110, 282);
    } else if (id === 'wheels') {
      table(c);
      tonewheel(c, 90, 150, 56, 0.2);
      pickup(c, 156, 124, 16, 52);
      nib(c, '#3a3a40', 3); c.beginPath(); c.moveTo(172, 176); c.quadraticCurveTo(190, 210, 160, 240); c.stroke();
      tag(c, 'spinning wheels', 110, 282);
    } else if (id === 'church') {
      sky(c);
      /* a little church, and the organ inside its open door */
      c.fillStyle = '#e8dcc8'; c.fillRect(46, 120, 128, 140);
      c.fillStyle = '#a84a3a'; c.beginPath(); c.moveTo(38, 124); c.lineTo(110, 76); c.lineTo(182, 124); c.closePath(); c.fill();
      c.fillStyle = '#e8dcc8'; c.fillRect(98, 58, 24, 30); c.fillStyle = '#a84a3a'; c.beginPath(); c.moveTo(94, 60); c.lineTo(110, 46); c.lineTo(126, 60); c.closePath(); c.fill();
      c.fillStyle = '#5a3a28'; c.beginPath(); c.moveTo(80, 260); c.lineTo(80, 180); c.quadraticCurveTo(110, 150, 140, 180); c.lineTo(140, 260); c.closePath(); c.fill();
      organ(c, 88, 208, 44, {});
      c.fillStyle = '#9ac8e8'; c.beginPath(); c.arc(64, 160, 10, Math.PI, 0); c.lineTo(74, 180); c.lineTo(54, 180); c.closePath(); c.fill();
      c.beginPath(); c.arc(156, 160, 10, Math.PI, 0); c.lineTo(166, 180); c.lineTo(146, 180); c.closePath(); c.fill();
      tag(c, 'sold to churches', 110, 282);
    } else if (id === 'million') {
      table(c);
      organ(c, 46, 120, 128, {});
      box(c, '2,000,000', 110, 84, 120);
      tag(c, 'two million made', 110, 282);
    }
    c.restore();
  }
  function sky(c) { backdrop(c, 18, 54, 184, 248, '#bcdcf2', '#e8f2f8'); c.fillStyle = '#8ac87a'; c.fillRect(18, 256, 184, 46); }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2e3a4a';
  var IX = { eg: 238, th: 284, sy: 330, ho: 376 }, IY = 86;
  var WX = { eg: 222, th: 310, sy: 222, ho: 310 }, WY = { eg: 140, th: 140, sy: 206, ho: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far along it is: 0, up to 1, held, then back to 0 */
  function swell(t) { var s = beat(t); return s < 0.4 ? ease(s / 0.4) : s < 0.75 ? 1 : ease(clamp((1 - s) / 0.25, 0, 1)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    c.fillStyle = '#e4e8f2'; c.fillRect(x, y, WW, WH);
    var b = lit ? beat(t) : 0, tt = +t || 0;
    if (k === 'eg') {
      /* a string is plucked over the pickup, and the speaker sounds as it wobbles */
      var pl = lit ? Math.max(0, 1 - b * 1.6) : 0, wob = pl * 3 * Math.sin(tt * 40);
      guitar(c, x + 22, y + 22, 0.3, { wob: wob / 0.3 });
      if (lit) { nib(c, GOLD, 1.5); c.beginPath(); c.moveTo(x + 14, y + 22); c.quadraticCurveTo(x + 34, y + 22 + wob * 2, x + 56, y + 22); c.stroke(); }
      nib(c, '#3a3a40', 2); c.beginPath(); c.moveTo(x + 9, y + 28); c.quadraticCurveTo(x + 20, y + 54, x + 54, y + 46); c.stroke();
      speaker(c, x + 64, y + 44, 8, pl);
    } else if (k === 'th') {
      /* a hand moves towards the pitch antenna, and the note gets higher (its wave closer together) */
      var near = lit ? swell(t) : 0;
      c.fillStyle = '#3a3e58'; c.fillRect(x, y, WW, WH);
      theremin(c, x + 30, y + 46, 0.34);
      hand(c, x + 76 - near * 22, y + 22, 0.7, -1);
      if (lit) wave(c, x + 4, x + 40, y + 10, 4, 2 + near * 6, 'sine', GOLD, 1.5);
    } else if (k === 'sy') {
      /* a key goes down; the oscillator's sharp wave comes out of the filter smooth */
      var pr = lit && b < 0.8;
      c.fillStyle = '#3a3e58'; c.fillRect(x, y, WW, 30);
      if (pr) { var sh = (tt * 1.2) % 1; wave(c, x + 2, x + 34, y + 15, 9, 2, 'saw', '#f0a84a', 2); wave(c, x + 50, x + 82, y + 15, 8, 2, 'sine', '#6ad0f0', 2); void sh; }
      c.fillStyle = '#5a6a8a'; rr(c, x + 34, y + 4, 16, 22, 3); c.fill();
      synth(c, x + 6, y + 32, 72, { down: pr ? 6 : -1, turn: tt });
    } else {
      /* the tonewheels turn, and the drawbars slide out */
      var sp = lit ? tt * 6 : 0, ou = lit ? swell(t) : 0.3;
      c.fillStyle = '#4a3a2c'; c.fillRect(x, y, WW, WH);
      for (var i = 0; i < 3; i++) { tonewheel(c, x + 14 + i * 20, y + 18, 8, sp * (1 + i * 0.3)); }
      pickup(c, x + 70, y + 10, 6, 16);
      organ(c, x + 14, y + 32, 56, { bars: [0.3 + ou * 0.6, 0.2 + ou * 0.7, 0.5 + ou * 0.3, 0.1 + ou * 0.8, 0.4, 0.2 + ou * 0.5, 0.3, 0.1 + ou * 0.4, 0.2] });
    }
    c.restore();
  }
  var SAY = { eg: 'a string is plucked', th: 'a hand comes closer', sy: 'filtering a wave', ho: 'the wheels go round' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-elecmusic', BG, 0.6, function (e2) {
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
    c.fillStyle = '#e4e8f2'; c.fillRect(x - 15, y - 15, 30, 30);
    if (k === 'eg') guitar(c, x - 2, y + 3, 0.2, { rot: -0.6 });
    else if (k === 'th') theremin(c, x + 2, y + 2, 0.18);
    else if (k === 'sy') synth(c, x - 13, y - 5, 26, {});
    else tonewheel(c, x, y, 10, 0.3);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.ElecMusic = GG.dr.kit('elecmusic', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.swell = swell;
  GG.pickTable(SET, {
    key: 'elecmusic', pre: 'vd', per: PER_DAY, order: order, qs: QS, facts: GG.ELECMUSIC_FACTS, next: 'nextCard',
    intro: 'An electric guitar, a theremin, a synthesiser and a Hammond organ all use electricity to make their music.',
    q: 'Which one is it?',
    run: 'Off to find out\u2026', more: 'And a question about electric music:',
    at: 'the electric music board'
  });
  GG.tableBase(SET, { label: ['ELECTRIC MUSIC', 'electric music board'], prompt: ['Tap to look at electric music', 'Tap to look at today\u2019s electric music cards'], spot: [326, -1180, -300, 14, true, 2], key: 'elecmusic', pre: 'vd', hint: 'Near here there is an electric music board. Is each card about an electric guitar, a theremin, a synthesiser or a Hammond organ?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a guitar. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#e4e8f2'; c.fillRect(-15, -47, 30, 28);
      guitar(c, -3, -32, 0.17, { rot: -0.6 });
    }], draw: ['vd-stage', GG.dr.scene(SET, 'screen-elecmusic', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
