/* Guin's Garden - v1.257: Proton, neutron or electron?

   An atom board: on the left of the card, a picture of something about one
   of the three particles an atom is made of, like a carbon nucleus, a
   balance with a heap of tiny specks on one side or a lit bulb on a wire;
   on the right, a dark board with three little signs along the top. Each
   day three cards come up, one at a time, out of twelve, and she says
   which particle it is about. Then the gold protons in a nucleus glow and
   show their plus signs, the plain gold neutrons beside them glow, or a
   gold electron runs round and round the nucleus.
   Every fact was checked (December 2026):
   - OpenStax Chemistry 2e, 2.3 Atomic Structure and Symbolism: an atom has
     a very small nucleus of positively charged protons and uncharged
     neutrons, surrounded by a much larger volume of space containing
     negatively charged electrons; if the nucleus were the size of a
     blueberry, the atom would be about the size of a football stadium;
     protons are 1+, electrons 1-, and the neutron has a charge of zero, as
     its name suggests it is neutral; each proton and each neutron gives
     about one atomic mass unit to an atom's mass, and it takes about 1,800
     electrons to equal the mass of one proton; Table 2.2 gives the proton
     1.00727 amu and the neutron 1.00866 amu, so a neutron has a tiny bit
     more mass; the number of protons is the atomic number, which decides
     which element an atom is, and any atom with six protons is carbon,
     atomic number 6; hydrogen-1 has one proton and no neutrons; atoms of
     one element with different numbers of neutrons are isotopes; a neutral
     atom has the same number of positive and negative charges, and an atom
     with unequal numbers is an ion; atoms usually get a charge by gaining
     or losing electrons.
   - OpenStax Chemistry: Atoms First 2e, 2.2 Evolution of Atomic Theory:
     Thomson's cathode ray particle is what we now call an electron;
     Rutherford found a small, heavy, positively charged nucleus at the
     centre of each atom, and named the proton; it was not until 1932 that
     James Chadwick found evidence of neutrons.
   - US Energy Information Administration, The science of electricity: the
     nucleus holds protons and neutrons, and electrons go round it; outer
     electrons can be pushed out of their orbits and move from one atom to
     another, and these shifting electrons are what we call electricity.
   - US Nuclear Regulatory Commission, What is an atom?: protons have a
     positive charge, electrons a negative charge and neutrons none;
     electrons are attracted to the positively charged protons in the
     nucleus; the number of neutrons decides which isotope an atom is.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.atomparts = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,22,40,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5565;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'proton', name: 'Proton', short: 'Proton', secret: 'Positive charge' },
    { id: 'neutron', name: 'Neutron', short: 'Neutron', secret: 'No charge' },
    { id: 'electron', name: 'Electron', short: 'Electron', secret: 'Negative charge' }
  ];
  var CARDS = [
    { id: 'plus', k: 'proton', name: 'A plus charge', ask: 'A particle in the nucleus of an atom with a positive charge.',
      says: 'Proton! Protons have a positive charge, and they sit in the nucleus.' },
    { id: 'number', k: 'proton', name: 'The atomic number', ask: 'The particle you count in the nucleus to find an atom\u2019s atomic number.',
      says: 'Proton! The number of protons in an atom is its atomic number.' },
    { id: 'carbon', k: 'proton', name: 'Six in carbon', ask: 'Every carbon atom has six of these in its nucleus, and that is what makes it carbon.',
      says: 'Proton! Any atom with six protons is carbon, atomic number 6.' },
    { id: 'rutherford', k: 'proton', name: 'Named by Rutherford', ask: 'The particle Ernest Rutherford named, after finding a small, heavy, positive nucleus at the centre of the atom.',
      says: 'Proton! Ernest Rutherford named the proton.' },
    { id: 'zero', k: 'neutron', name: 'A charge of zero', ask: 'A particle in the nucleus whose charge is zero, so it is neutral, as its name suggests.',
      says: 'Neutron! A neutron has no charge at all: it is neutral.' },
    { id: 'chadwick', k: 'neutron', name: 'Found in 1932', ask: 'The particle James Chadwick found evidence of in 1932.',
      says: 'Neutron! James Chadwick found evidence of neutrons in 1932.' },
    { id: 'isotope', k: 'neutron', name: 'Makes an isotope', ask: 'Two atoms of one element can have different numbers of this particle. Each kind is called an isotope.',
      says: 'Neutron! Atoms of one element with different numbers of neutrons are isotopes.' },
    { id: 'heavier', k: 'neutron', name: 'A hair heavier', ask: 'The particle in the nucleus with a tiny bit more mass than a proton.',
      says: 'Neutron! A neutron has a tiny bit more mass than a proton.' },
    { id: 'minus', k: 'electron', name: 'A minus charge', ask: 'A particle with a negative charge, moving in the big space round the nucleus.',
      says: 'Electron! Electrons have a negative charge, and are found outside the nucleus.' },
    { id: 'tiny', k: 'electron', name: 'About 1,800 to one', ask: 'So light that it takes about 1,800 of them to equal the mass of one proton.',
      says: 'Electron! It takes about 1,800 electrons to equal the mass of one proton.' },
    { id: 'current', k: 'electron', name: 'Atom to atom', ask: 'The particle that can be pushed from one atom to the next. These moving particles are what we call electricity.',
      says: 'Electron! Electrons moving from atom to atom are what we call electricity.' },
    { id: 'ion', k: 'electron', name: 'Makes an ion', ask: 'An atom that gains or loses some of these gets a charge, and is then called an ion.',
      says: 'Electron! An atom that gains or loses electrons becomes an ion.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'centre', q: 'What is in the nucleus of an atom?',
      opts: ['Protons and neutrons', 'Electrons only', 'Nothing at all'], right: 0,
      why: 'The nucleus holds the protons and neutrons; the electrons are outside it.' },
    { id: 'size', q: 'If the nucleus were a blueberry, how big would the atom be?',
      opts: ['A football stadium', 'A football', 'A garden shed'], right: 0,
      why: 'The nucleus is tiny: the rest of the atom is the space the electrons move in.' },
    { id: 'neutral', q: 'A neutral atom has as many protons as what?',
      opts: ['Electrons', 'Neutrons', 'Atoms beside it'], right: 0,
      why: 'Equal numbers of positive protons and negative electrons balance out.' },
    { id: 'mass', q: 'Which two particles make up nearly all of an atom\u2019s mass?',
      opts: ['Protons and neutrons', 'Protons and electrons', 'Neutrons and electrons'], right: 0,
      why: 'Each gives about one mass unit; an electron gives far, far less.' },
    { id: 'pull', q: 'What keeps electrons near the nucleus?',
      opts: ['The protons pull them', 'The neutrons hold them', 'They are too heavy to leave'], right: 0,
      why: 'Negative electrons are pulled towards the positive protons.' },
    { id: 'element', q: 'What decides which element an atom is?',
      opts: ['How many protons it has', 'How many neutrons it has', 'How fast its electrons go'], right: 0,
      why: 'The number of protons, the atomic number, makes it that element.' },
    { id: 'chadwick', q: 'Who found evidence of the neutron in 1932?',
      opts: ['James Chadwick', 'Robert Millikan', 'J. J. Thomson'], right: 0,
      why: 'James Chadwick, in 1932.' },
    { id: 'ion', q: 'What is an atom called after it gains or loses electrons?',
      opts: ['An ion', 'An isotope', 'An element'], right: 0,
      why: 'With more or fewer electrons than protons, it has a charge, and is an ion.' }
  ];
  GG.ATOM_PART_FACTS = [
    'Atoms are made of three kinds of particle: protons, neutrons and electrons.',
    'Protons and neutrons are packed into a tiny nucleus at the centre of an atom. Electrons move in the much bigger space around it.',
    'Protons have a positive charge, electrons have a negative charge, and neutrons have no charge at all.',
    'If the nucleus were the size of a blueberry, the whole atom would be about the size of a football stadium.',
    'A proton and a neutron have about the same mass. It takes about 1,800 electrons to equal the mass of one proton.',
    'The number of protons in an atom is its atomic number, and it decides which element the atom is. Every atom with six protons is carbon.',
    'Atoms of one element can have different numbers of neutrons. These different kinds are called isotopes.',
    'A neutral atom has as many electrons as protons. An atom that gains or loses electrons has a charge, and is called an ion.',
    'Electrons can be pushed from one atom to another. Those moving electrons are what we call electricity.',
    'Ernest Rutherford named the proton, and James Chadwick found evidence of the neutron in 1932.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', DARK = '#161a2e', WHITE = '#ffffff';
  var RED = '#e0604a', GREY = '#b8bcc8', BLUE = '#5aa8f0';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  /* one particle: a shaded ball, with a plus or minus on it if it has one */
  function bead(c, x, y, r, col, mark) {
    c.fillStyle = col; circ(c, x, y, r);
    c.fillStyle = 'rgba(255,255,255,0.35)'; circ(c, x - r * 0.3, y - r * 0.3, r * 0.4);
    if (mark) {
      nib(c, WHITE, Math.max(2, r * 0.22));
      sline(c, x - r * 0.5, y, x + r * 0.5, y);
      if (mark === '+') sline(c, x, y - r * 0.5, x, y + r * 0.5);
    }
  }
  /* a nucleus of p protons and n neutrons, packed round (x, y) */
  function nucleus(c, x, y, p, n, r) {
    var cols = [], i, a, d;
    for (i = 0; i < Math.max(p, n); i++) { if (i < p) cols.push(RED); if (i < n) cols.push(GREY); }
    for (i = cols.length - 1; i >= 0; i--) {
      a = i * 2.4; d = r * 0.95 * Math.sqrt(i);
      bead(c, x + Math.cos(a) * d, y + Math.sin(a) * d, r, cols[i], '');
    }
  }
  function orbit(c, x, y, rx, ry, ang) {
    nib(c, 'rgba(200,210,240,0.45)', 2);
    c.beginPath(); c.ellipse(x, y, rx, ry, ang || 0, 0, TAU); c.stroke();
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var i;
    rect(c, DARK, 18, 54, 184, 248);
    if (id === 'plus') {
      bead(c, 110, 160, 54, RED, '+');
      words(c, '1+', 110, 250, 22, WHITE);
    } else if (id === 'number') {
      /* a tile from the table of elements: hydrogen, number 1 */
      rect(c, '#f2eee4', 50, 92, 120, 130);
      nib(c, '#8a8478', 2); c.strokeRect(50, 92, 120, 130);
      words(c, '1', 72, 112, 20, '#3a3428');
      words(c, 'H', 110, 160, 54, '#3a3428');
      words(c, 'hydrogen', 110, 204, 16, '#3a3428');
      words(c, 'atomic number', 110, 262, 16, WHITE);
    } else if (id === 'carbon') {
      nucleus(c, 110, 160, 6, 6, 15);
      words(c, 'carbon', 110, 250, 18, WHITE); words(c, 'number 6', 110, 276, 16, WHITE);
    } else if (id === 'rutherford') {
      /* a big empty atom with a tiny, heavy, bright centre */
      c.fillStyle = 'rgba(90,168,240,0.12)'; circ(c, 110, 160, 80);
      nib(c, 'rgba(200,210,240,0.4)', 2); c.beginPath(); c.arc(110, 160, 80, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(255,216,74,0.35)'; circ(c, 110, 160, 12);
      c.fillStyle = GOLD; circ(c, 110, 160, 6);
      /* most of what is fired at it goes straight through; one bounces back */
      nib(c, 'rgba(255,255,255,0.8)', 2);
      for (i = 0; i < 2; i++) { var yy = 112 + i * 96; sline(c, 30, yy, 182, yy); c.fillStyle = 'rgba(255,255,255,0.8)'; poly(c, [190, yy, 180, yy - 5, 180, yy + 5]); }
      nib(c, GOLD, 2.5); sline(c, 30, 162, 98, 160); sline(c, 98, 160, 44, 134);
      c.fillStyle = GOLD; poly(c, [36, 130, 48, 128, 44, 140]);
      words(c, 'a tiny, heavy', 110, 262, 16, WHITE); words(c, 'centre', 110, 284, 16, WHITE);
    } else if (id === 'zero') {
      bead(c, 110, 160, 54, GREY, '');
      words(c, '0', 110, 162, 40, '#4a4e5a');
      words(c, 'charge: zero', 110, 262, 18, WHITE);
    } else if (id === 'chadwick') {
      words(c, '1932', 110, 110, 40, GOLD);
      bead(c, 110, 182, 34, GREY, '');
      words(c, 'James Chadwick', 110, 266, 17, WHITE);
    } else if (id === 'isotope') {
      /* the same element twice: the same reds, a different number of greys */
      nucleus(c, 66, 150, 3, 3, 12);
      nucleus(c, 154, 150, 3, 4, 12);
      words(c, '3 + 3', 66, 206, 16, WHITE); words(c, '3 + 4', 154, 206, 16, WHITE);
      words(c, 'one element', 110, 262, 16, WHITE); words(c, 'two kinds', 110, 284, 16, WHITE);
    } else if (id === 'heavier') {
      /* a balance, dipping a hair to the grey side */
      nib(c, '#d8c8a0', 4); sline(c, 110, 236, 110, 140);
      c.fillStyle = '#d8c8a0'; poly(c, [90, 240, 130, 240, 110, 228]);
      c.save(); c.translate(110, 140); c.rotate(0.08);
      nib(c, '#d8c8a0', 4); sline(c, -70, 0, 70, 0);
      nib(c, '#d8c8a0', 2); sline(c, -70, 0, -70, 30); sline(c, 70, 0, 70, 30);
      rect(c, '#d8c8a0', -88, 30, 36, 4); rect(c, '#d8c8a0', 52, 30, 36, 4);
      bead(c, -70, 18, 12, RED, '+'); bead(c, 70, 18, 12, GREY, '');
      c.restore();
      words(c, 'a tiny bit more', 110, 274, 16, WHITE);
    } else if (id === 'minus') {
      nucleus(c, 110, 160, 2, 2, 9);
      orbit(c, 110, 160, 72, 30, -0.3);
      bead(c, 172, 140, 12, BLUE, '-');
      words(c, 'outside the', 110, 252, 16, WHITE); words(c, 'nucleus', 110, 274, 16, WHITE);
    } else if (id === 'tiny') {
      /* one proton against a heap of tiny specks */
      bead(c, 64, 150, 26, RED, '+');
      c.fillStyle = BLUE;
      for (i = 0; i < 90; i++) c.fillRect(118 + (i % 10) * 6, 126 + Math.floor(i / 10) * 6, 3, 3);
      words(c, '=', 104, 152, 24, WHITE);
      words(c, 'about 1,800', 110, 236, 18, WHITE); words(c, 'to one', 110, 262, 16, WHITE);
    } else if (id === 'current') {
      /* specks moving along a wire to a lit bulb */
      c.fillStyle = 'rgba(255,216,74,0.3)'; circ(c, 150, 120, 30);
      c.fillStyle = '#fff2a0'; circ(c, 150, 120, 18);
      rect(c, '#8a8e9a', 142, 138, 16, 12);
      nib(c, '#c8864a', 6); c.beginPath(); c.moveTo(146, 150); c.lineTo(146, 210); c.lineTo(44, 210); c.lineTo(44, 150); c.stroke();
      for (i = 0; i < 6; i++) bead(c, 52 + i * 16, 210, 5, BLUE, '');
      nib(c, WHITE, 2); sline(c, 60, 230, 130, 230); c.fillStyle = WHITE; poly(c, [138, 230, 128, 224, 128, 236]);
      words(c, 'atom to atom', 110, 270, 16, WHITE);
    } else {
      /* an atom losing one of its specks */
      nucleus(c, 96, 166, 3, 3, 10);
      orbit(c, 96, 166, 56, 40, 0);
      bead(c, 52, 140, 8, BLUE, '-'); bead(c, 132, 196, 8, BLUE, '-');
      bead(c, 176, 98, 8, BLUE, '-');
      nib(c, WHITE, 2); c.setLineDash([4, 5]); sline(c, 150, 130, 170, 106); c.setLineDash([]);
      words(c, 'one goes', 110, 252, 16, WHITE); words(c, 'a charge left', 110, 276, 16, WHITE);
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 204, BG = '#1a1c30';
  var IX = { proton: 252, neutron: 308, electron: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    col = col || '#d8dce8';
    c.fillStyle = col;
    if (k === 'proton') { circ(c, x, y, 11); nib(c, BG, 2.5); sline(c, x - 5, y, x + 5, y); sline(c, x, y - 5, x, y + 5); return; }
    if (k === 'neutron') { circ(c, x, y, 11); return; }
    nib(c, col, 2); c.beginPath(); c.ellipse(x, y, 14, 7, 0, 0, TAU); c.stroke();
    circ(c, x + 14, y, 4);
  }
  /* the gold nucleus on the board: three protons and three neutrons */
  var SPOTS = [[-11, -9, 1], [10, -10, 0], [-14, 9, 0], [12, 10, 1], [0, 2, 1], [1, -20, 0]];
  function board(c, C, e, t) {
    GG.dr.signs(c, AO, 'screen-atomparts', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1), i, s;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = g;
    var glow = 0.5 + 0.5 * Math.sin(t * 4);
    if (k === 'electron') {
      /* a dim nucleus, and a gold electron running round it */
      for (i = 0; i < SPOTS.length; i++) { c.fillStyle = 'rgba(255,216,74,0.35)'; circ(c, CX + SPOTS[i][0] * 0.7, CY + SPOTS[i][1] * 0.7, 8); }
      nib(c, 'rgba(255,216,74,0.45)', 2); c.beginPath(); c.ellipse(CX, CY, 74, 40, 0, 0, TAU); c.stroke();
      var a = t * 2.2;
      c.fillStyle = 'rgba(255,216,74,0.35)'; circ(c, CX + Math.cos(a - 0.25) * 74, CY + Math.sin(a - 0.25) * 40, 7);
      c.fillStyle = GOLD; circ(c, CX + Math.cos(a) * 74, CY + Math.sin(a) * 40, 9);
      nib(c, BG, 2.5); sline(c, CX + Math.cos(a) * 74 - 4, CY + Math.sin(a) * 40, CX + Math.cos(a) * 74 + 4, CY + Math.sin(a) * 40);
    } else {
      /* the nucleus, big: the chosen kind glows gold, the other stays dim */
      c.fillStyle = 'rgba(255,216,74,0.12)'; circ(c, CX, CY, 58 + 4 * glow);
      for (i = 0; i < SPOTS.length; i++) {
        s = SPOTS[i]; var x = CX + s[0] * 2, y = CY + s[1] * 2, me = (s[2] === 1) === (k === 'proton');
        c.fillStyle = me ? GOLD : 'rgba(255,216,74,0.3)'; circ(c, x, y, 15);
        if (me && k === 'proton') { nib(c, BG, 3); sline(c, x - 7, y, x + 7, y); sline(c, x, y - 7, x, y + 7); }
      }
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { proton: 'a positive charge', neutron: 'no charge at all', electron: 'a negative charge' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x - (id === 'electron' ? 3 : 0), y);
  }
  var effect = GG.dr.keyFx('Which particle', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var AO = GG.AtomParts = GG.dr.kit('atomparts', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = AO.order, cardOf = AO.cardOf, kindOf = AO.kindOf;
  GG.pickTable(AO, {
    key: 'atomparts', pre: 'ao', per: PER_DAY, order: order, qs: QS, facts: GG.ATOM_PART_FACTS, next: 'nextCard',
    intro: 'Every atom is made of three kinds of particle. Protons have a positive charge, neutrons have none, and both sit in the nucleus; electrons have a negative charge and move round it.',
    q: 'Is it about a proton, a neutron or an electron?',
    run: 'Watch the atom\u2026', more: 'And a question about atoms:',
    at: 'the atom board'
  });
  GG.tableBase(AO, { label: ['ATOMS', 'atom board'], prompt: ['Tap to find out about the parts of an atom', 'Tap to look at today\u2019s atom cards'], spot: [184, -1180, 300, 9, true, 2], key: 'atomparts', pre: 'ao', hint: 'Near here there is an atom board. Is each card about a proton, a neutron or an electron?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little gold atom on a dark board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = GOLD; c.beginPath(); c.arc(0, -31, 4, 0, Math.PI * 2); c.fill();
      c.strokeStyle = GOLD; c.lineWidth = 1.5;
      c.beginPath(); c.ellipse(0, -31, 14, 5, 0.5, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.ellipse(0, -31, 14, 5, -0.5, 0, Math.PI * 2); c.stroke();
    }], draw: ['ao-stage', GG.dr.scene(AO, 'screen-atomparts', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
