/* Guin's Garden - v1.285: Beetle, butterfly, fly or bee?

   An insect group board: on the left of the card, a picture of an insect,
   like a stag beetle on a log, a moth with feathery feelers by a lamp at
   night, a daddy-long-legs on a wall, or winged ants pouring out of the
   lawn on a summer day; on the right, a dark board with an insect drawn
   from above. Each day three cards come up, one at a time, out of twelve,
   and she says which group of insects it belongs to: beetles (hard wing
   cases), butterflies and moths (wings of tiny scales), true flies (only
   one pair of wings) or bees, wasps and ants (a thin waist, and four wings
   hooked together). Then an insect of that group comes up on the board,
   and the part that marks out its group is picked out in gold: a beetle's
   wing cases open, a butterfly's scales, a fly's tiny balancing knobs, or
   a wasp's thin waist and the hooks that hold its wings together.
   It goes with the minibeast key (v1.106), which sorts insects from
   spiders, woodlice, centipedes and the rest, and the insect body board
   (v1.200), which names an insect's head, thorax and abdomen; neither
   sorts the insects themselves into their groups.
   Every fact was checked (December 2026):
   - Amateur Entomologists' Society, insect fact files. "Beetles
     (Coleoptera)": the forewings or elytra are a pair of hard shells that
     protect the membranous hindwings, which are normally folded away but
     hinge outwards in flight; beetles are the largest group of insects
     worldwide, with about 370,000 described species, and about 4,100 in
     the British Isles; the stag beetle is possibly the best known of
     Britain's beetles, and its males have large "antlers" that the
     females lack. "Butterflies and moths (Lepidoptera)": the name is from
     the Greek for scale and wing, as their wings are covered in tiny
     scales; butterflies have thin antennae with distinct clubs at the end,
     while moth antennae range from thin and tapering to wide and feathery;
     butterflies generally fly by day and moths mainly at night, though
     some moths fly by day; over 160,000 species, and in the UK around 70
     butterflies, around 900 larger moths and around 1,500 micro-moths.
     "Flies (Diptera)": the halteres are modified hind wings, used for
     balance in flight; crane flies are the daddy long legs; hoverflies are
     numerous and colourful, and play a useful pollinating role, as bees
     do. "Bees, wasps and ants (Hymenoptera)": their wings are held
     together by a series of hooks; most have a thin "waist"; the aculeates
     have changed their egg laying tube into a sting; social colonies are a
     feature of bees, wasps and ants; at least 100,000 species.
   - Royal Entomological Society, "True flies (Diptera)": the hind wings are
     halteres, used as balancing organs during flight; around 152,000 known
     species worldwide and about 7,000 in Britain; the group includes
     hoverflies, mosquitoes, house-flies, bluebottles, horse-flies and
     crane-flies.
   - Natural History Museum, London, "When and why do winged ants swarm?":
     the winged ants are almost always the queens and males of the black
     garden ant, while the ants seen the rest of the year are female
     workers; mated queens soon lose their wings; the swarming usually
     comes in July or August, in hot, humid weather; ants, bees and wasps
     belong to the insect group Hymenoptera.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.insectorders = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,30,40,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var poly = function (c, P) { GG.dr.poly(c, [].concat.apply([], P)); };
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6405;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'beetle', name: 'Beetle', short: 'Beetle', secret: 'Hard wing cases' },
    { id: 'lep', name: 'Butterfly or moth', short: 'Butterfly', secret: 'Scaly wings' },
    { id: 'fly', name: 'Fly', short: 'Fly', secret: 'Only two wings' },
    { id: 'bee', name: 'Bee, wasp or ant', short: 'Bee or wasp', secret: 'A narrow waist' }
  ];
  var CARDS = [
    { id: 'stag', k: 'beetle', name: 'Antlers on its head', ask: 'A big brown insect on an old log, whose males have great “antlers” at the front.',
      says: 'Beetle! The stag beetle may be the best known beetle in Britain, and its males have big antlers.' },
    { id: 'cases', k: 'beetle', name: 'Wings hidden away', ask: 'Its front wings are two hard shells, which cover its thin back wings until it flies.',
      says: 'Beetle! A beetle\u2019s front wings are hard cases, called elytra, that protect the thin wings underneath.' },
    { id: 'most', k: 'beetle', name: 'Most kinds of all', ask: 'With about 370,000 kinds known, this is the largest group of insects in the world.',
      says: 'Beetle! Beetles are the biggest group of insects in the world, with about 370,000 known kinds.' },
    { id: 'scales', k: 'lep', name: 'Tiny wing scales', ask: 'Its wings are covered in tiny scales, which give its group its name, “scale wings”.',
      says: 'Butterfly or moth! Lepidoptera means scale wings, as their wings are covered in tiny scales.' },
    { id: 'clubs', k: 'lep', name: 'Clubbed feelers', ask: 'A day-flying insect with big, bright wings and thin feelers that end in little clubs.',
      says: 'Butterfly or moth! Butterflies have thin feelers with a club at the end of each.' },
    { id: 'feather', k: 'lep', name: 'Feathery feelers', ask: 'It flies mainly at night, and some of its kind have wide, feathery feelers.',
      says: 'Butterfly or moth! Moths fly mainly at night, and some have wide, feathery feelers.' },
    { id: 'knobs', k: 'fly', name: 'Knobs for balance', ask: 'Its back wings are just two tiny knobs, called halteres, that help it balance as it flies.',
      says: 'Fly! A true fly has only one pair of wings; its back wings are halteres, used for balance.' },
    { id: 'crane', k: 'fly', name: 'Daddy-long-legs', ask: 'Often called a daddy-long-legs: very long, thin legs, and only one pair of see-through wings.',
      says: 'Fly! The crane fly, or daddy-long-legs, is a true fly, with only two wings.' },
    { id: 'hover', k: 'fly', name: 'Like a bee, but not', ask: 'A bright, stripy insect carrying pollen from flower to flower, but with only one pair of wings.',
      says: 'Fly! Hoverflies are colourful true flies, and they carry pollen between flowers as bees do.' },
    { id: 'waist', k: 'bee', name: 'A thin waist', ask: 'A yellow and black striped insect with a very thin waist between its middle and its back end.',
      says: 'Bee, wasp or ant! A wasp has the thin waist that most of its group have.' },
    { id: 'hooks', k: 'bee', name: 'Hooked-up wings', ask: 'It has four wings, but tiny hooks hold each front wing to the back wing, so they look like two.',
      says: 'Bee, wasp or ant! Their wings are held together by a row of tiny hooks.' },
    { id: 'swarm', k: 'bee', name: 'A summer swarm', ask: 'On a hot, still summer day, winged queens and males pour out of a nest under the lawn and fly off.',
      says: 'Bee, wasp or ant! Winged ants are new queens and males; the ones you see the rest of the year are workers.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'biggest', q: 'Which is the largest group of insects in the world?',
      opts: ['Beetles', 'Flies', 'Butterflies and moths'], right: 0,
      why: 'Beetles are the largest group of insects, with about 370,000 known kinds.' },
    { id: 'elytra', q: 'What are a beetle\u2019s hard front wings called?',
      opts: ['Elytra', 'Halteres', 'Antennae'], right: 0,
      why: 'A beetle\u2019s hard front wings are called elytra, and they protect the thin wings beneath.' },
    { id: 'halteres', q: 'What do a fly\u2019s halteres do?',
      opts: ['Help it balance', 'Help it smell', 'Help it see'], right: 0,
      why: 'Halteres are a fly\u2019s back wings, changed into tiny knobs that help it balance in flight.' },
    { id: 'scales', q: 'What covers the wings of butterflies and moths?',
      opts: ['Tiny scales', 'Hard cases', 'Fine hairs only'], right: 0,
      why: 'Butterfly and moth wings are covered in tiny scales; Lepidoptera means scale wings.' },
    { id: 'clubs', q: 'How can you often tell a butterfly\u2019s feelers from a moth\u2019s?',
      opts: ['They end in little clubs', 'They are always feathery', 'They are much shorter'], right: 0,
      why: 'Butterflies have thin feelers with clubs at the end, while moths\u2019 feelers can be thin or feathery.' },
    { id: 'night', q: 'When do most moths fly?',
      opts: ['Mainly at night', 'Only at midday', 'Only in the rain'], right: 0,
      why: 'Moths fly mainly at night, though some fly by day, and butterflies mostly fly by day.' },
    { id: 'ants', q: 'Which ants have wings?',
      opts: ['New queens and males', 'The workers', 'None of them'], right: 0,
      why: 'The winged ants that swarm out in summer are new queens and males. The workers have no wings.' },
    { id: 'sting', q: 'A bee\u2019s or a wasp\u2019s sting began as what?',
      opts: ['An egg-laying tube', 'A spare leg', 'A back wing'], right: 0,
      why: 'Stinging bees and wasps have changed their egg-laying tube into a sting.' }
  ];
  GG.INSECT_ORDER_FACTS = [
    'Beetles are the largest group of insects in the world, with about 370,000 known kinds. About 4,100 live in Britain and Ireland.',
    'A beetle\u2019s front wings are two hard shells called elytra. They protect its thin back wings, which fold away until it flies.',
    'The stag beetle may be the best known beetle in Britain. The males have big \u201cantlers\u201d, and the females do not.',
    'Lepidoptera, the name of the group of butterflies and moths, means scale wings: their wings are covered in tiny scales.',
    'Butterflies have thin feelers with a club at the end. Moths\u2019 feelers can be thin and tapering, or wide and feathery.',
    'Butterflies mostly fly by day and moths mostly at night, though some moths fly by day.',
    'There are over 160,000 kinds of butterfly and moth. Britain has around 70 kinds of butterfly and around 2,400 kinds of moth.',
    'True flies have only one pair of wings. Their back wings are tiny knobs called halteres, used for balance in flight.',
    'Hoverflies, mosquitoes, house-flies, bluebottles and crane flies are all true flies. About 7,000 kinds live in Britain.',
    'Bees, wasps and ants belong to one group. Most have a thin waist, and their four wings are held together by tiny hooks.',
    'The winged ants that swarm out of the ground on hot summer days are new queens and males. Once mated, the queens lose their wings.',
    'A stinging bee\u2019s or wasp\u2019s sting is a changed egg-laying tube.'
  ];

  /* ---------- an insect seen from above ---------- */
  var TAU = Math.PI * 2, INK = '#2a2620', GOLD = '#ffd84a';
  /* a see-through wing: an ellipse at (x, y), turned by a */
  function wing(c, x, y, rx, ry, a, fill, edge) {
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = fill || 'rgba(232,240,255,0.6)'; c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, TAU); c.fill();
    c.strokeStyle = edge || 'rgba(70,90,120,0.7)'; c.lineWidth = 1.5; c.stroke();
    c.restore();
  }
  /* o: col (body), legs (leg colour), long (long legs), ant ('thin',
     'club', 'feather'), w ('beetle', 'lep', 'fly', 'bee'), open (0 to 1,
     a beetle's cases), case (their colour), wc (a butterfly's wing colour),
     waist, stripes, hal (the halteres' colour), slim (a thin body) */
  function insect(c, x, y, s, o) {
    var i, k, sd, L = o.long ? 2.4 : 1;
    c.save(); c.translate(x, y); c.lineCap = 'round'; c.lineJoin = 'round';
    /* legs: three pairs from the thorax, each with a bend */
    nib(c, o.legs || INK, Math.max(1.5, s * 0.55));
    var LG = [[-9, 8, -9, 10, -15], [-7, 9, -7, 12, -5], [-5, 8, -2, 11, 6]];
    for (sd = -1; sd <= 1; sd += 2) for (i = 0; i < 3; i++) {
      var g = LG[i];
      c.beginPath(); c.moveTo(sd * 3 * s, g[0] * s); c.lineTo(sd * g[1] * s * (o.long ? 1.4 : 1), g[2] * s);
      c.lineTo(sd * g[3] * s * L, g[4] * s * (o.long ? 1.8 : 1)); c.stroke();
    }
    /* wings under the body */
    var mem = 'rgba(232,240,255,0.62)';
    if (o.w === 'fly') { wing(c, -7 * s, -1 * s, 8 * s, 3.2 * s, -0.35 - Math.PI, mem); wing(c, 7 * s, -1 * s, 8 * s, 3.2 * s, 0.35, mem); }
    else if (o.w === 'bee') {
      wing(c, -8 * s, -4 * s, 8 * s, 2.8 * s, -0.3 - Math.PI, mem); wing(c, 8 * s, -4 * s, 8 * s, 2.8 * s, 0.3, mem);
      wing(c, -6.5 * s, 0.5 * s, 5.5 * s, 2.2 * s, -0.55 - Math.PI, mem); wing(c, 6.5 * s, 0.5 * s, 5.5 * s, 2.2 * s, 0.55, mem);
    } else if (o.w === 'lep') {
      for (sd = -1; sd <= 1; sd += 2) {
        wing(c, sd * 11 * s, -6 * s, 11 * s, 7.5 * s, sd * 0.45, o.wc || '#e8902a', 'rgba(40,30,20,0.8)');
        wing(c, sd * 8.5 * s, 5 * s, 8 * s, 6.5 * s, -sd * 0.35, o.wc || '#e8902a', 'rgba(40,30,20,0.8)');
        if (o.spots !== false) { c.fillStyle = o.sc || 'rgba(40,30,20,0.85)'; circ(c, sd * 15 * s, -8 * s, 2.2 * s); circ(c, sd * 9 * s, 6 * s, 1.6 * s); c.fillStyle = 'rgba(255,255,255,0.8)'; circ(c, sd * 18 * s, -9.5 * s, 1 * s); }
      }
    } else if (o.w === 'beetle' && o.open > 0) {
      wing(c, -9 * s, 4 * s, 9 * s * o.open, 3.2 * s, -0.35, mem); wing(c, 9 * s, 4 * s, 9 * s * o.open, 3.2 * s, 0.35, mem);
    }
    /* the body: thorax, then abdomen (on a thin stalk for a thin waist) */
    var col = o.col || '#4a3a2a', ab = o.waist ? 8 : 5, ar = o.slim ? 2.6 : 4.6, al = o.slim ? 12 : 8.5;
    if (o.waist) { c.fillStyle = col; c.fillRect(-0.8 * s, -2.5 * s, 1.6 * s, 3 * s); }
    c.fillStyle = col; ell(c, 0, ab * s, ar * s, al * s);
    if (o.stripes) {
      c.save(); c.beginPath(); c.ellipse(0, ab * s, ar * s, al * s, 0, 0, TAU); c.clip();
      c.fillStyle = o.stripes; for (k = -2; k <= 2; k++) c.fillRect(-ar * s, (ab + k * 3.2 - 0.8) * s, ar * 2 * s, 1.6 * s);
      c.restore();
    }
    if (o.hal) { nib(c, o.hal, Math.max(1, s * 0.35)); for (sd = -1; sd <= 1; sd += 2) { sline(c, sd * 2.5 * s, -2.5 * s, sd * 4 * s, -0.5 * s); c.fillStyle = o.hal; circ(c, sd * 4.2 * s, -0.2 * s, 1.1 * s); } }
    c.fillStyle = col; ell(c, 0, -6.5 * s, 4.2 * s, 4.6 * s);
    /* a beetle's two hard cases over its back, meeting down the middle
       and swinging out from the front to open */
    if (o.w === 'beetle') {
      for (sd = -1; sd <= 1; sd += 2) {
        c.save(); c.translate(sd * 0.3 * s, -2.5 * s); c.rotate(-sd * 0.9 * (o.open || 0));
        elytron(c, s, sd); c.fillStyle = o.case || '#6a3a20'; c.fill();
        c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 1.2; c.stroke();
        c.fillStyle = 'rgba(255,255,255,0.22)'; ell(c, sd * 2.4 * s, 4 * s, 0.9 * s, 3.2 * s);
        c.restore();
      }
    }
    /* the head, and its feelers */
    c.fillStyle = o.head || col; circ(c, 0, -13.5 * s, 3.4 * s);
    nib(c, o.legs || INK, Math.max(1.2, s * 0.4));
    for (sd = -1; sd <= 1; sd += 2) {
      var ex = sd * (o.ant === 'short' ? 2.5 : 6) * s, ey = (o.ant === 'short' ? -18.5 : -23) * s;
      sline(c, sd * 1.2 * s, -16 * s, ex, ey);
      if (o.ant === 'club') { c.fillStyle = o.legs || INK; ell(c, ex, ey, 1.1 * s, 1.6 * s); }
      else if (o.ant === 'feather') for (k = 1; k <= 5; k++) { var fx = sd * 1.2 * s + (ex - sd * 1.2 * s) * k / 6, fy = -16 * s + (ey + 16 * s) * k / 6; sline(c, fx, fy, fx - sd * 2 * s, fy + 0.6 * s); sline(c, fx, fy, fx + sd * 1.4 * s, fy + 1.6 * s); }
    }
    c.restore();
  }
  /* one wing case, its straight edge down the middle from its hinge at the
     front, its outer edge rounded (sd is -1 for the left, +1 for the right) */
  function elytron(c, s, sd) {
    c.beginPath(); c.moveTo(0, 0);
    c.ellipse(0, 8.5 * s, 4.9 * s, 8.5 * s, 0, -Math.PI / 2, Math.PI / 2, sd < 0);
    c.closePath();
  }
  /* the stag beetle's antlers */
  function antlers(c, x, y, s) {
    c.save(); c.translate(x, y); nib(c, '#3a2010', s * 1.3); c.lineCap = 'round';
    for (var sd = -1; sd <= 1; sd += 2) {
      c.beginPath(); c.moveTo(sd * 1.6 * s, -16 * s); c.quadraticCurveTo(sd * 7 * s, -21 * s, sd * 3 * s, -28 * s); c.stroke();
      sline(c, sd * 5 * s, -22 * s, sd * 1.5 * s, -22.5 * s);
    }
    c.restore();
  }
  function sky(c, top, bot) {
    var g = c.createLinearGradient(0, 54, 0, 302);
    g.addColorStop(0, top); g.addColorStop(1, bot);
    c.fillStyle = g; c.fillRect(18, 54, 184, 248);
  }
  function flower(c, x, y, r, col) {
    c.fillStyle = col; for (var i = 0; i < 6; i++) { var a = i / 6 * TAU; circ(c, x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.75); }
    c.fillStyle = '#f6d23a'; circ(c, x, y, r * 0.6);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, j;
    if (id === 'stag') {
      rect(c, '#b89a72', 18, 54, 184, 248);
      nib(c, 'rgba(90,60,36,0.45)', 3); for (i = 0; i < 6; i++) { c.beginPath(); c.moveTo(18, 70 + i * 42); c.bezierCurveTo(80, 60 + i * 42, 130, 84 + i * 42, 202, 72 + i * 42); c.stroke(); }
      antlers(c, 110, 196, 4.4);
      insect(c, 110, 196, 4.4, { col: '#3a2416', legs: '#2a1a10', w: 'beetle', case: '#5a3420', ant: 'short' });
    } else if (id === 'cases') {
      sky(c, '#a8d4ee', '#dceef8');
      c.fillStyle = '#5aa04a'; for (i = 0; i < 3; i++) ell(c, 40 + i * 70, 290, 46, 22);
      insect(c, 110, 176, 4.6, { col: '#1e4a2a', legs: '#14301c', w: 'beetle', case: '#2a8a4a', open: 1, ant: 'short' });
    } else if (id === 'most') {
      rect(c, '#efe6d4', 18, 54, 184, 248);
      nib(c, 'rgba(120,100,70,0.35)', 2); for (i = 1; i < 3; i++) sline(c, 18 + i * 61, 54, 18 + i * 61, 302); for (i = 1; i < 4; i++) sline(c, 18, 54 + i * 62, 202, 54 + i * 62);
      var BC = [['#8a2a1e', '#d8402a'], ['#1e3a6a', '#3a6ac8'], ['#2a2a2a', '#4a4a4a'], ['#1e4a2a', '#3a9a4a'], ['#5a3a1e', '#a8743a'], ['#3a1e4a', '#7a4ab0'], ['#2a2a2a', '#d8b02a'], ['#4a2a1e', '#7a4a2a'], ['#1e3a3a', '#2a8a8a'], ['#3a2a1e', '#c87a2a'], ['#2a1e1e', '#6a2a2a'], ['#1e2a1e', '#5a7a3a']];
      for (i = 0; i < 12; i++) { var bx = 48 + (i % 3) * 61, by = 88 + Math.floor(i / 3) * 62, bs = 1.2 + (i % 4) * 0.12; insect(c, bx, by + 6, bs, { col: BC[i][0], legs: '#2a2620', w: 'beetle', case: BC[i][1], ant: 'short' }); }
    } else if (id === 'scales') {
      rect(c, '#2a4a8a', 18, 54, 184, 248);
      var SC = ['#3a7ae0', '#4a8af0', '#e8902a', '#f0b03a', '#2a5ab8'];
      for (j = 0; j < 14; j++) for (i = 0; i < 10; i++) {
        var sx = 14 + i * 20 + (j % 2) * 10, sy = 64 + j * 18, band = Math.floor((sx + sy * 0.6) / 55) % 5;
        c.fillStyle = SC[band]; c.beginPath(); c.moveTo(sx - 9, sy - 6); c.lineTo(sx + 9, sy - 6); c.lineTo(sx + 9, sy + 4); c.quadraticCurveTo(sx, sy + 16, sx - 9, sy + 4); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(10,20,40,0.35)'; c.lineWidth = 1; c.stroke();
      }
    } else if (id === 'clubs') {
      sky(c, '#9ad0f0', '#e0f2fa');
      c.fillStyle = '#5a9a48'; rect(c, '#5a9a48', 18, 262, 184, 40);
      nib(c, '#3a7a2a', 4); sline(c, 110, 302, 110, 236);
      flower(c, 110, 226, 16, '#e86aa8');
      insect(c, 110, 162, 3.8, { col: '#3a2a20', legs: '#2a2018', w: 'lep', wc: '#f08a24', ant: 'club' });
    } else if (id === 'feather') {
      rect(c, '#101830', 18, 54, 184, 248);
      var lg = c.createRadialGradient(40, 70, 4, 40, 70, 120); lg.addColorStop(0, 'rgba(255,236,170,0.75)'); lg.addColorStop(1, 'rgba(255,236,170,0)');
      c.fillStyle = lg; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#ffeaa0'; circ(c, 40, 70, 10);
      insect(c, 116, 196, 4, { col: '#6a5a4a', legs: '#3a3028', w: 'lep', wc: '#a89478', sc: 'rgba(80,64,48,0.7)', ant: 'feather' });
    } else if (id === 'knobs') {
      rect(c, '#e8e2d6', 18, 54, 184, 248);
      insect(c, 110, 190, 5.6, { col: '#3a3a3a', legs: '#222', w: 'fly', ant: 'short', hal: '#f4f0e0', head: '#5a2a1e' });
    } else if (id === 'crane') {
      rect(c, '#ece4d2', 18, 54, 184, 248);
      nib(c, 'rgba(160,140,110,0.35)', 2); for (i = 0; i < 5; i++) sline(c, 18, 90 + i * 50, 202, 90 + i * 50);
      insect(c, 110, 172, 3.4, { col: '#7a6a4a', legs: '#4a3a24', w: 'fly', long: true, slim: true, ant: 'short', hal: '#d8c8a0' });
    } else if (id === 'hover') {
      sky(c, '#b8dcb0', '#e4f2dc');
      c.fillStyle = '#4a8a3a'; for (i = 0; i < 4; i++) ell(c, 30 + i * 50, 286, 30, 14);
      flower(c, 160, 262, 12, '#f4f0f8');
      insect(c, 100, 168, 4.8, { col: '#2a2418', legs: '#2a2418', w: 'fly', ant: 'short', stripes: '#f2c22a', head: '#5a3a1e' });
    } else if (id === 'waist') {
      sky(c, '#a8d4ee', '#e4f2fa');
      insect(c, 110, 172, 5, { col: '#2a2418', legs: '#2a2418', w: 'bee', waist: true, stripes: '#f4c42a', ant: 'thin', head: '#f4c42a' });
    } else if (id === 'hooks') {
      sky(c, '#f4e8c8', '#fbf4e2');
      insect(c, 110, 182, 6, { col: '#6a4a24', legs: '#3a2a14', w: 'bee', ant: 'short', stripes: '#e8b84a' });
      nib(c, '#3a2a14', 2);
      for (var sd = -1; sd <= 1; sd += 2) for (i = 0; i < 4; i++) { var hx = 110 + sd * (34 + i * 7), hy = 181 + i * 1.6; c.beginPath(); c.arc(hx, hy, 2.4, Math.PI, TAU); c.stroke(); }
    } else if (id === 'swarm') {
      sky(c, '#9ad0f0', '#d8eef8');
      rect(c, '#5a9a48', 18, 252, 184, 50);
      c.fillStyle = '#7a5a3a'; ell(c, 110, 256, 30, 9); c.fillStyle = '#3a2a1a'; ell(c, 110, 256, 8, 3);
      var A = [[70, 110, 0.3], [140, 90, -0.4], [100, 150, 0.1], [160, 160, 0.6], [56, 196, -0.2], [126, 210, 0.4], [90, 236, 0]];
      for (i = 0; i < A.length; i++) { c.save(); c.translate(A[i][0], A[i][1]); c.rotate(A[i][2]); insect(c, 0, 0, 1.7, { col: '#2a2018', legs: '#2a2018', w: 'bee', waist: true, ant: 'short' }); c.restore(); }
    }
    c.restore();
  }

  /* ---------- the board on the right: an insect from above ---------- */
  var BG = '#1a2018';
  var IX = { beetle: 238, lep: 284, fly: 330, bee: 376 }, IY = 86;
  var SX = 218, SY = 136, SW = 180, SH = 136, MX = 308, MY = 212;
  var LOOK = {
    beetle: { col: '#6a4a32', legs: '#d8d0c0', w: 'beetle', case: '#a8602e', ant: 'short' },
    lep: { col: '#6a5040', legs: '#d8d0c0', w: 'lep', wc: '#f08a24', ant: 'club' },
    fly: { col: '#7a7a7a', legs: '#d8d0c0', w: 'fly', ant: 'short', hal: '#e8e0d0', head: '#a8442e' },
    bee: { col: '#4a4030', legs: '#d8d0c0', w: 'bee', waist: true, stripes: '#f4c42a', ant: 'thin', head: '#f4c42a' }
  };
  var SIZE = { beetle: 3.6, lep: 2.6, fly: 3.8, bee: 3.6 };
  function sign(c, k, x, y) {
    c.fillStyle = '#0c1210'; circ(c, x, y, 15);
    var o = {}, L = LOOK[k];
    for (var p in L) o[p] = L[p];
    o.legs = '#c8c0b0';
    insect(c, x, y + 3, k === 'lep' ? 0.62 : 0.75, o);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-insectorders', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#26321f'; e2.fillRect(SX, SY, SW, SH);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.35, 0, 1)), m = ease(clamp((e - 0.4) / 0.35, 0, 1)), d = clamp((e - 0.6) / 0.25, 0, 1), s = SIZE[k], i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.save(); c.beginPath(); c.rect(SX, SY, SW, SH); c.clip();
    c.globalAlpha = g;
    var o = {}, L = LOOK[k];
    for (var p in L) o[p] = L[p];
    if (k === 'beetle') o.open = m;
    if (k === 'fly' && m > 0) o.hal = GOLD;
    insect(c, MX, MY, s, o);
    c.globalAlpha = m;
    nib(c, GOLD, 2.5);
    if (k === 'beetle') {
      for (var sd = -1; sd <= 1; sd += 2) {
        c.save(); c.translate(MX + sd * 0.3 * s, MY - 2.5 * s); c.rotate(-sd * 0.9 * m);
        elytron(c, s, sd); c.stroke();
        c.restore();
      }
    } else if (k === 'lep') {
      /* a few of the wing's scales, picked out like tiles */
      for (i = 0; i < 6; i++) { var tx = MX + 20 + (i % 3) * 8, ty = MY - 22 + Math.floor(i / 3) * 7 + (i % 3) * 2; c.fillStyle = 'rgba(255,216,74,0.9)'; c.beginPath(); c.moveTo(tx - 3.5, ty - 2.5); c.lineTo(tx + 3.5, ty - 2.5); c.lineTo(tx + 3.5, ty + 1.5); c.quadraticCurveTo(tx, ty + 6, tx - 3.5, ty + 1.5); c.closePath(); c.fill(); }
      c.beginPath(); c.arc(MX + 28, MY - 18, 17, 0, TAU); c.stroke();
    } else if (k === 'fly') {
      for (var sd2 = -1; sd2 <= 1; sd2 += 2) { c.beginPath(); c.arc(MX + sd2 * 4.2 * s, MY - 0.2 * s, 2.6 * s, 0, TAU); c.stroke(); }
    } else {
      c.beginPath(); c.arc(MX, MY - 1 * s, 2.6 * s, 0, TAU); c.stroke();
      c.fillStyle = GOLD;
      for (var sd3 = -1; sd3 <= 1; sd3 += 2) for (i = 0; i < 3; i++) circ(c, MX + sd3 * (8 + i * 3) * s, MY + (-1.5 + i * 0.9) * s, 1.6);
    }
    c.restore();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef0ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { beetle: 'hard cases over its wings', lep: 'wings of tiny scales', fly: 'one pair of wings', bee: 'a thin waist' };

  /* the key at the side: the four signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which group?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.InsectOrders = GG.dr.kit('insectorders', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'insectorders', pre: 'io', per: PER_DAY, order: order, qs: QS, facts: GG.INSECT_ORDER_FACTS, next: 'nextCard',
    intro: 'Most insects belong to a few big groups. Beetles have hard wing cases, butterflies and moths have wings of tiny scales, true flies have only one pair of wings, and bees, wasps and ants mostly have a thin waist.',
    q: 'Which group of insects is it in?',
    run: 'Watch the insect\u2026', more: 'And a question about insect groups:',
    at: 'the insect group board'
  });
  GG.tableBase(SET, { label: ['INSECTS', 'insect group board'], prompt: ['Tap to sort insects into their groups', 'Tap to look at today\u2019s insect cards'], spot: [212, -1180, -300, 12, true, 2], key: 'insectorders', pre: 'io', hint: 'Near here there is an insect group board. Is each card about a beetle, a butterfly or moth, a fly, or a bee, wasp or ant?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a beetle on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1a2018'; c.fillRect(-18, -46, 36, 30);
      insect(c, 0, -30, 0.7, { col: '#3a2416', legs: '#c8c0b0', w: 'beetle', case: '#c8642a', ant: 'short' });
    }], draw: ['io-stage', GG.dr.scene(SET, 'screen-insectorders', BG, '#eef0ff', '#f6f8ff', '#eef0ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
