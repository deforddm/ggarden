/* Guin's Garden - v1.236: Certain, possible or impossible?

   A chances board: on the left, something that might or might not happen,
   like rolling a dice, tossing a coin or picking a marble from a bag; on
   the right, a dark board with three little signs along the top and a
   probability line below them, from 0 to 1. Each day three cards come up,
   one at a time, out of twelve, and she says whether it is certain,
   possible or impossible. Then a gold marker slides along the line to its
   probability: 0 for impossible, 1 for certain, and somewhere between for
   possible, with how likely it is written under it.
   Every fact was checked (December 2026):
   - OpenStax, Contemporary Mathematics, 7.5 Basic Concepts of Probability:
     the probability of an event is a number between 0 and 1 (inclusive);
     an event with probability 0 is impossible, and one with probability 1
     is certain to occur; the sample space is the collection of all the
     possible outcomes of an experiment; with equally likely outcomes, the
     probability is the number of outcomes in the event over the number in
     the sample space; a six-sided die's sample space is 1 to 6, and
     rolling a number greater than 1 has probability 5/6; in a standard
     52-card deck, the probability of a heart is 1/4.
   - The rest is counting: a coin has two sides, so heads is 1 out of 2; a
     dice has six faces, so a 6 is 1 out of 6.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.chances = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,28,40,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 4935;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'cert', name: 'Certain', short: 'Certain', secret: 'It always happens' },
    { id: 'poss', name: 'Possible', short: 'Possible', secret: 'It might happen' },
    { id: 'imp', name: 'Impossible', short: 'Impossible', secret: 'It never happens' }
  ];
  /* p: its probability, from 0 to 1; pt: how the board writes it */
  var CARDS = [
    { id: 'under7', k: 'cert', p: 1, pt: '6 out of 6', name: 'Less than 7', ask: 'Rolling an ordinary dice and getting a number less than 7.',
      says: 'Certain! Every face of an ordinary dice shows 1 to 6, so it always happens.' },
    { id: 'allblue', k: 'cert', p: 1, pt: 'every marble', name: 'All blue', ask: 'Picking a blue marble from a bag of only blue marbles.',
      says: 'Certain! Every marble in the bag is blue, so whichever you pick is blue.' },
    { id: 'allred', k: 'cert', p: 1, pt: 'all red', name: 'A red spinner', ask: 'Spinning a spinner that is red all over, and landing on red.',
      says: 'Certain! There is nothing but red for it to land on.' },
    { id: 'tuesday', k: 'cert', p: 1, pt: 'always', name: 'After Monday', ask: 'Tomorrow being Tuesday, when today is Monday.',
      says: 'Certain! Tuesday always comes straight after Monday.' },
    { id: 'heads', k: 'poss', p: 0.5, pt: '1 out of 2', name: 'Heads', ask: 'Tossing a coin and getting heads.',
      says: 'Possible! It might land heads or tails: heads is 1 out of 2.' },
    { id: 'six', k: 'poss', p: 1 / 6, pt: '1 out of 6', name: 'A six', ask: 'Rolling an ordinary dice and getting a 6.',
      says: 'Possible! A 6 is one of six faces, so it could happen, but it might not.' },
    { id: 'redblue', k: 'poss', p: 0.5, pt: '3 out of 6', name: 'Red or blue', ask: 'Picking a red marble from a bag of three red and three blue.',
      says: 'Possible! Half the marbles are red, so it might be red, and it might be blue.' },
    { id: 'heart', k: 'poss', p: 0.25, pt: '1 out of 4', name: 'A heart', ask: 'Picking a heart from a full pack of playing cards.',
      says: 'Possible! A quarter of the cards in a pack are hearts.' },
    { id: 'seven', k: 'imp', p: 0, pt: '0 out of 6', name: 'A seven', ask: 'Rolling an ordinary dice and getting a 7.',
      says: 'Impossible! The faces of an ordinary dice only go up to 6.' },
    { id: 'green', k: 'imp', p: 0, pt: 'no green', name: 'A green marble', ask: 'Picking a green marble from a bag of only red marbles.',
      says: 'Impossible! There are no green marbles in the bag to pick.' },
    { id: 'spingreen', k: 'imp', p: 0, pt: 'no green', name: 'A green spin', ask: 'Spinning a red and blue spinner, and landing on green.',
      says: 'Impossible! The spinner has no green on it at all.' },
    { id: 'both', k: 'imp', p: 0, pt: 'never', name: 'Both sides', ask: 'Tossing one coin once, and getting heads and tails at the same time.',
      says: 'Impossible! A coin lands on one side or the other, never both.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'zero', q: 'What is the probability of something impossible?',
      opts: ['0', '1', '1 out of 2'], right: 0,
      why: 'Something impossible has a probability of 0: it never happens.' },
    { id: 'one', q: 'What is the probability of something certain?',
      opts: ['1', '0', '1 out of 6'], right: 0,
      why: 'Something certain has a probability of 1: it always happens.' },
    { id: 'four', q: 'On an ordinary dice, what is the probability of rolling a 4?',
      opts: ['1 out of 6', '1 out of 4', '4 out of 6'], right: 0,
      why: 'A 4 is one of the six faces, so it is 1 out of 6.' },
    { id: 'coin', q: 'What is the probability of a coin landing heads?',
      opts: ['1 out of 2', '1 out of 3', 'Certain'], right: 0,
      why: 'A coin has two sides, so heads is 1 out of 2.' },
    { id: 'hearts', q: 'What share of a full pack of playing cards are hearts?',
      opts: ['A quarter', 'A half', 'All of them'], right: 0,
      why: 'A quarter of a full pack are hearts: 13 of the 52 cards.' },
    { id: 'between', q: 'Something that might happen, but might not, has a probability\u2026',
      opts: ['Between 0 and 1', 'Of exactly 0', 'Bigger than 1'], right: 0,
      why: 'Anything that might or might not happen has a probability between 0 and 1.' },
    { id: 'over', q: 'Can a probability be bigger than 1?',
      opts: ['No, 1 is certain', 'Yes, up to 10', 'Yes, any number'], right: 0,
      why: 'A probability is always from 0 to 1, and 1 means certain.' },
    { id: 'space', q: 'What is the list of everything that could happen called?',
      opts: ['The sample space', 'The answer', 'The probability line'], right: 0,
      why: 'All the things that could happen make up the sample space.' }
  ];
  GG.CHANCE_FACTS = [
    'Probability tells you how likely something is to happen, as a number from 0 to 1.',
    'If something is impossible, its probability is 0. It never happens.',
    'If something is certain, its probability is 1. It always happens.',
    'Anything that might happen, but might not, has a probability between 0 and 1.',
    'All the things that could happen make up what is called the sample space.',
    'When every outcome is equally likely, the probability is how many ways it can happen out of how many things could happen.',
    'An ordinary dice has six faces, 1 to 6, so rolling a 4 is 1 out of 6.',
    'Rolling a number bigger than 1 on an ordinary dice is 5 out of 6.',
    'A coin has two sides, so tossing heads is 1 out of 2.',
    'A full pack of 52 playing cards has 13 hearts: a quarter of the pack.'
  ];

  /* ---------- the things on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  var PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  function dice(c, x, y, s, n) {
    rect(c, '#f8f8f4', x - s, y - s, s * 2, s * 2); nib(c, '#8a8a90', 2); c.strokeRect(x - s, y - s, s * 2, s * 2);
    c.fillStyle = '#2a2a3e'; PIPS[n].forEach(function (p) { circ(c, x + p[0] * s * 0.5, y + p[1] * s * 0.5, s * 0.16); });
  }
  function bag(c, cols) {
    c.fillStyle = '#d8b890'; ell(c, 110, 214, 70, 62);
    c.beginPath(); c.moveTo(80, 168); c.lineTo(94, 128); c.lineTo(126, 128); c.lineTo(140, 168); c.closePath(); c.fill();
    c.fillStyle = '#c8a878'; c.beginPath(); c.moveTo(86, 114); c.lineTo(134, 114); c.lineTo(124, 132); c.lineTo(96, 132); c.closePath(); c.fill();
    nib(c, '#8a5a2a', 5); sline(c, 94, 134, 126, 134);
    /* (v1.268.1) the bag is open at the front, so its six marbles show
       inside it, big; they used to sit in a small row under it, and the
       three bags looked the same */
    c.fillStyle = '#f2e4c8'; ell(c, 110, 222, 54, 42);
    nib(c, '#b8966a', 3); c.beginPath(); c.ellipse(110, 222, 54, 42, 0, 0, TAU); c.stroke();
    cols.forEach(function (col, i) { var x = 80 + (i % 3) * 30, y = 206 + Math.floor(i / 3) * 30; c.fillStyle = col; circ(c, x, y, 13); c.fillStyle = 'rgba(255,255,255,0.6)'; circ(c, x - 4, y - 4, 4); });
  }
  function spinner(c, cols) {
    var n = cols.length, i;
    for (i = 0; i < n; i++) { c.fillStyle = cols[i]; c.beginPath(); c.moveTo(110, 180); c.arc(110, 180, 72, -Math.PI / 2 + i * TAU / n, -Math.PI / 2 + (i + 1) * TAU / n); c.closePath(); c.fill(); }
    nib(c, '#3a3a4a', 4); c.beginPath(); c.arc(110, 180, 72, 0, TAU); c.stroke();
    nib(c, '#2a2a3e', 6); sline(c, 110, 180, 140, 140); c.fillStyle = '#2a2a3e'; circ(c, 110, 180, 7);
  }
  function coin(c, x, y, r, face) {
    c.fillStyle = '#c8a030'; circ(c, x, y + 3, r); c.fillStyle = '#f0c840'; circ(c, x, y, r);
    nib(c, '#a87a20', 3); c.beginPath(); c.arc(x, y, r * 0.78, 0, TAU); c.stroke();
    c.font = '800 ' + Math.round(r * 0.9) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#8a5a10'; c.fillText(face, x, y + 1);
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var i;
    rect(c, id === 'tuesday' ? '#eef2f8' : '#e6e8ee', 18, 54, 184, 248);
    if (id === 'under7' || id === 'six' || id === 'seven') {
      rect(c, '#3a7a4a', 18, 54, 184, 248);
      if (id === 'under7') { [1, 2, 3, 4, 5, 6].forEach(function (n, j) { dice(c, 58 + (j % 3) * 52, 130 + Math.floor(j / 3) * 70, 20, n); }); }
      else { dice(c, 90, 160, 34, id === 'six' ? 6 : 5); dice(c, 150, 236, 26, id === 'six' ? 3 : 2); }
    } else if (id === 'allblue') bag(c, ['#3a6ac8', '#3a6ac8', '#3a6ac8', '#3a6ac8', '#3a6ac8', '#3a6ac8']);
    else if (id === 'redblue') bag(c, ['#d0302a', '#3a6ac8', '#d0302a', '#3a6ac8', '#d0302a', '#3a6ac8']);
    else if (id === 'green') bag(c, ['#d0302a', '#d0302a', '#d0302a', '#d0302a', '#d0302a', '#d0302a']);
    else if (id === 'allred') spinner(c, ['#d0302a']);
    else if (id === 'spingreen') spinner(c, ['#d0302a', '#3a6ac8', '#d0302a', '#3a6ac8']);
    else if (id === 'heads') { coin(c, 110, 170, 54, 'H'); nib(c, '#9a9aa8', 2); for (i = 0; i < 3; i++) c.beginPath(), c.arc(110, 170, 66 + i * 10, -2.6, -2.0), c.stroke(); }
    else if (id === 'both') { coin(c, 74, 180, 40, 'H'); coin(c, 146, 180, 40, 'T'); }
    else if (id === 'heart') {
      for (i = 0; i < 4; i++) { var cx = 32 + i * 32, cy = 104 + i * 22; rect(c, '#fdfdfb', cx, cy, 62, 92); nib(c, '#9a9aa8', 2); c.strokeRect(cx, cy, 62, 92); }
      /* a heart in the middle of the top card */
      c.fillStyle = '#d0302a'; c.beginPath(); c.moveTo(159, 222); c.bezierCurveTo(159, 210, 141, 206, 141, 220); c.bezierCurveTo(141, 232, 159, 244, 159, 250); c.bezierCurveTo(159, 244, 177, 232, 177, 220); c.bezierCurveTo(177, 206, 159, 210, 159, 222); c.fill();
    } else {
      /* a calendar page: Monday, with Tuesday next */
      rect(c, '#ffffff', 40, 84, 140, 180); rect(c, '#d0402a', 40, 84, 140, 40);
      nib(c, '#8a8a90', 2); c.strokeRect(40, 84, 140, 180);
      c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffffff'; c.fillText('MONDAY', 110, 104);
      c.fillStyle = '#2a2a3e'; c.font = '800 64px Nunito, sans-serif'; c.fillText('7', 110, 184);
      c.font = '700 16px Nunito, sans-serif'; c.fillStyle = '#6a6a7a'; c.fillText('next: TUESDAY', 110, 244);
    }
  }

  /* ---------- the board on the right ---------- */
  var MX = 308, BG = '#1e1c2a';
  var IX = { cert: 252, poss: 308, imp: 364 }, IY = 86;
  function sign(c, k, x, y, s, col) {
    col = col || '#d8dee8';
    nib(c, col, 2.5); c.fillStyle = col;
    if (k === 'cert') { c.beginPath(); c.moveTo(x - s * 0.8, y); c.lineTo(x - s * 0.2, y + s * 0.6); c.lineTo(x + s * 0.9, y - s * 0.6); c.stroke(); }
    else if (k === 'poss') { c.beginPath(); c.arc(x, y - s * 0.25, s * 0.45, Math.PI * 1.1, Math.PI * 2.4); c.stroke(); circ(c, x, y + s * 0.75, s * 0.14); }
    else { sline(c, x - s * 0.7, y - s * 0.7, x + s * 0.7, y + s * 0.7); sline(c, x + s * 0.7, y - s * 0.7, x - s * 0.7, y + s * 0.7); }
  }
  var LX0 = 236, LX1 = 380, LY = 200;
  function board(c, C, e, t) {
    GG.dr.signs(c, PR, 'screen-chances', BG, 0.6, function (e2) { KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY, 13); }); });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.15) / 0.6, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = clamp(e * 2.5, 0, 1);
    /* the probability line, 0 to 1, and a gold marker sliding from the middle to the card's probability */
    nib(c, '#8a94a4', 4); sline(c, LX0, LY, LX1, LY); nib(c, '#8a94a4', 3); sline(c, LX0, LY - 10, LX0, LY + 10); sline(c, LX1, LY - 10, LX1, LY + 10); sline(c, MX, LY - 6, MX, LY + 6);
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#d4dae4';
    c.fillText('0', LX0, LY + 26); c.fillText('1', LX1, LY + 26);
    var px = MX + ((LX0 + (LX1 - LX0) * C.p) - MX) * g;
    if (k === 'poss') { c.fillStyle = 'rgba(255,216,74,0.25)'; c.fillRect(LX0 + 6, LY - 5, LX1 - LX0 - 12, 10); }
    c.fillStyle = GOLD; c.beginPath(); c.moveTo(px, LY - 6); c.lineTo(px - 9, LY - 22); c.lineTo(px + 9, LY - 22); c.closePath(); c.fill(); circ(c, px, LY, 6);
    c.globalAlpha = d;
    c.fillStyle = GOLD; c.fillText(C.pt, MX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), MX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { cert: 'it always happens', poss: 'it might happen', imp: 'it never happens' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y, 10);
  }
  var effect = GG.dr.keyFx('How likely is it', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var PR = GG.Chances = GG.dr.kit('chances', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = PR.order, cardOf = PR.cardOf, kindOf = PR.kindOf;
  GG.pickTable(PR, {
    key: 'chances', pre: 'pv', per: PER_DAY, order: order, qs: QS, facts: GG.CHANCE_FACTS, next: 'nextCard',
    intro: 'Probability is how likely something is to happen, from 0 to 1. Something impossible is 0, something certain is 1, and anything that might happen is in between.',
    q: 'Is it certain, possible or impossible?',
    run: 'Watch its chance shown\u2026', more: 'And a question about probability:',
    at: 'the chances board'
  });
  GG.tableBase(PR, { label: ['CHANCES', 'chances board'], prompt: ['Tap to find out about certain, possible and impossible', 'Tap to look at today\u2019s chances cards'], spot: [163, 1180, -300, 8, true, 2], key: 'chances', pre: 'pv', hint: 'Near here there is a chances board. Is each one certain, possible or impossible?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a board with a gold dice face, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = GOLD; c.fillRect(-9, -40, 18, 18); c.fillStyle = BG; [[-4, -35], [4, -27], [0, -31]].forEach(function (p) { c.beginPath(); c.arc(p[0], p[1], 2, 0, TAU); c.fill(); });
    }], draw: ['pv-stage', GG.dr.scene(PR, 'screen-chances', BG, '#e4e2ec', '#f4f2f8', '#e4e2ee', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
