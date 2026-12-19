/* Guin's Garden - v1.65: The feather finder.

   Every game day one feather lies on the grass by the bird bath in Bird
   Town, where birds come to bathe and preen. She works it out the way a
   feather book does, in two steps: first what kind of feather it is from
   its shape (wing, tail, body or down), then whose it is from its colours,
   with a field note on each bird to compare. Then she draws it in her
   feather book and leaves it where it lies, because the law protects the
   feathers of wild native birds. Ten feathers can be found.

   Sources:
   - U.S. Fish & Wildlife Service Forensics Laboratory, The Feather Atlas,
     "Feathers and the Law": "The possession of feathers and other parts of
     native North American birds without a permit is prohibited" by the
     Migratory Bird Treaty Act; it "extends to all feathers, regardless of
     how they were obtained"; "There is no exemption for molted feathers".
     Feather Atlas FAQ: it "illustrates only the large flight feathers of
     the wings and tail"; "Small body feathers often have striking and
     attractive patterns".
   - Cornell Lab of Ornithology, Bird Academy, "Everything You Need To Know
     About Feathers": contour feathers cover the body "in an overlapping
     pattern like shingles"; flight feathers "are asymmetric with a
     shorter, less flexible leading edge that prevents midair twisting";
     tail feathers, "Arranged in a fan shape", "support precision steering
     in flight"; "Down feathers are relatively short and positioned closest
     to the body where they trap body heat"; "Each year birds shed their old
     feathers and then grow a whole new set"; preening: "Whenever the
     barbules become disturbed, the bird uses its beak to carefully guide
     them back into place".
   - Cornell Lab, Bird Academy, "How Feathers Are Built": "the many small
     hooks on each barbule interlock like velcro with barbules from the
     next barb over".
   - National Park Service, Yosemite, "Steller's Jay Coloration": its blue
     feathers "have no blue pigment in them"; a feather "is blue when
     reflecting light, but gray when light is shone through it".
   - Wikipedia, "Steller's jay": "The primaries and tail are a rich blue
     with darker barring."
   - Audubon magazine, "The Silent Flight of Owls, Explained" (Lesley Evans
     Ogden, 28 July 2017): "Comb-like serrations on the leading edge of wing
     feathers", "a soft fringe on a wing's trailing edge" and "a velvety
     texture unique to owl feathers".
   - Cornell Lab, All About Birds identification pages. Northern Flicker:
     "The undersides of the wing and tail feathers are bright yellow, for
     eastern birds, or red, in western birds"; the shafts are "either a
     lemon yellow or a rosy red"; the plumage is "richly patterned with
     black spots, bars, and crescents", with "a spotted belly". Mallard:
     "Both sexes have a white-bordered, blue 'speculum' patch in the wing".
     Red-tailed Hawk: "The tail is usually pale below and cinnamon-red
     above", and "in young birds it's brown and banded". Black-billed
     Magpie: "much longer, diamond-shaped tails"; "in good light the wings
     and tail shine with a blue-green iridescence". Dark-eyed Junco: "All
     juncos have prominent white outer tail feathers", "very prominent in
     flight but inconspicuous on ground". American Robin: "gray-brown birds
     with warm orange underparts". Steller's Jay: "The head is charcoal
     black and the body is all blue". Great Horned Owl: the game's own owl
     prowl (src/game/owlprowl.js) has its sources.
*/
(function (GG) {
  'use strict';
  var TAU = Math.PI * 2;
  var REACH = 46, HINT = 380, PAY_NEW = 3, PAY = 1, ALL_PAY = 5;
  var CW = 600, CH = 380;
  var BIG = { birdBath: 1, feederPole: 1, nestBox: 1, sign: 1 }, LOW = { flower: 1, grassTuft: 1, clover: 1 };

  var BIRDS = {
    flicker: { name: 'Northern Flicker', note: 'a woodpecker; in the West it is red under its wings and tail' },
    jay: { name: 'Steller\u2019s Jay', note: 'deep blue, with a black head and crest' },
    mallard: { name: 'Mallard', note: 'a duck with a blue wing patch edged in white' },
    owl: { name: 'Great Horned Owl', note: 'a big owl, mottled brown, with ear tufts' },
    hawk: { name: 'Red-tailed Hawk', note: 'a big hawk whose tail is cinnamon-red on top' },
    magpie: { name: 'Black-billed Magpie', note: 'black and white, with a very long, shining tail' },
    junco: { name: 'Dark-eyed Junco', note: 'a small bird with white outer tail feathers' },
    robin: { name: 'American Robin', note: 'grey-brown, with a warm orange breast' }
  };
  var TYPES = {
    wing: { name: 'Wing feather', row: 'Wing feathers', tip: 'long and lopsided' },
    tail: { name: 'Tail feather', row: 'Tail feathers', tip: 'long, both sides nearly even' },
    body: { name: 'Body feather', row: 'Body feathers', tip: 'short and rounded' },
    down: { name: 'Down feather', row: 'Down', tip: 'all fluff, no smooth vane' }
  };
  var T_ORDER = ['wing', 'tail', 'body', 'down'];
  var TYPE_WHY = {
    wing: 'It is a wing feather: one side of the shaft is much narrower than the other. That short, stiff front edge stops the feather twisting in the air.',
    tail: 'It is a tail feather: long, with the two sides of the shaft nearly even. Spread out like a fan, tail feathers help a bird steer.',
    body: 'It is a body feather: short and rounded. Body feathers overlap like the tiles on a roof to cover the bird.',
    down: 'It is a down feather: soft fluff, with no smooth vane at all. Down sits closest to a bird\u2019s skin and traps its warmth.'
  };
  var TYPE_HINT = 'Not quite. Look at its shape again: is it long or short? Are the two sides of the shaft the same width, or is one much narrower? Is it smooth, or all fluff?';

  var FEATHERS = {
    flicker_wing: { bird: 'flicker', type: 'wing', small: 'wing',
      look: 'You are looking at its underside: red, with a dark tip, and its shaft is red too. That makes it a western flicker; in the East, flickers are yellow there instead.' },
    jay_wing: { bird: 'jay', type: 'wing', small: 'wing',
      look: 'Rich blue with darker bars. The blue is not a colour inside the feather: the way it is built sends back blue light, so with light shining through it, it looks grey.' },
    mallard_wing: { bird: 'mallard', type: 'wing', small: 'wing',
      look: 'It comes from the shining blue patch on a mallard\u2019s wing, called the speculum, with its white border. Both male and female mallards have one.' },
    owl_wing: { bird: 'owl', type: 'wing', small: 'wing',
      look: 'Mottled brown and soft as velvet, with a comb-like front edge and a fringed back edge. Those help an owl fly very quietly.' },
    hawk_tail: { bird: 'hawk', type: 'tail', small: 'tail',
      look: 'Cinnamon-red on top and pale underneath. A young red-tailed hawk\u2019s tail is brown with bands instead, so this one came from a grown-up.' },
    magpie_tail: { bird: 'magpie', type: 'tail', small: 'tail',
      look: 'Magpies have very long tails, and in good light their black feathers shine blue-green.' },
    junco_tail: { bird: 'junco', type: 'tail', small: 'tail',
      look: 'Juncos have white outer tail feathers. They flash white when a junco flies off, but hardly show while it hops about on the ground.' },
    robin_body: { bird: 'robin', type: 'body', small: 'breast',
      look: 'One of the feathers from a robin\u2019s warm orange breast. Only the orange tip shows on the bird: the grey part is tucked under the feathers in front of it.' },
    flicker_body: { bird: 'flicker', type: 'body', small: 'belly',
      look: 'A flicker\u2019s belly is covered in spots, and this feather is one of them: pale, with a round black spot near its tip.' },
    down: { bird: null, type: 'down', small: 'down',
      look: 'Soft fluff with no smooth vane. A little down feather like this has no pattern to go on, so there is no telling which bird it came from.' }
  };
  var ORDER = ['flicker_wing', 'jay_wing', 'mallard_wing', 'owl_wing', 'hawk_tail', 'magpie_tail', 'junco_tail', 'robin_body', 'flicker_body', 'down'];
  var BY_T = { wing: [], tail: [], body: [], down: [] };
  ORDER.forEach(function (k) { BY_T[FEATHERS[k].type].push(k); });
  /* the three birds offered for each kind of feather */
  var CHOICES = { tail: ['hawk', 'magpie', 'junco'], body: ['robin', 'flicker', 'jay'] };

  GG.FEATHER_FACTS = [
    'Body feathers overlap like the tiles on a roof, covering the bird and smoothing its shape.',
    'A wing feather is lopsided: its front edge is shorter and stiffer, and that stops the feather twisting in the air.',
    'Tail feathers spread out like a fan and help a bird steer.',
    'Down feathers sit closest to a bird\u2019s skin and trap its body heat.',
    'Each year a bird sheds its old feathers and grows a whole new set. This is called moulting.',
    'The tiny branches of a feather hook together like Velcro. When they come apart, the bird carefully smooths them back into place with its beak. This is called preening.',
    'A Steller\u2019s jay has no blue colouring in its feathers at all. The way the feather is built sends back blue light, so it looks blue, but with light shining through it, it looks grey.',
    'Owls fly very quietly. Their wing feathers have a comb-like front edge, a soft fringe at the back and a velvety top.',
    'In the West, Northern Flickers are red under their wings and tail. In the East they are bright yellow.',
    'In the United States you need a permit to keep a feather from a wild native bird, even one that simply fell off. The law that says so is the Migratory Bird Treaty Act.'
  ];
  GG.FEATHER_LOOK = 'Try it outside: when you find a feather, look at its shape first. Long and lopsided means a wing, long and even means a tail, short and rounded means the body, and all fluff means down. Then draw it or take a photo, and leave it where it lies.';
  var LAW = 'Look, draw, leave it: in the United States you need a permit to keep a feather from a wild native bird, even one that simply fell off.';

  function gameDay() { return GG.Time ? GG.Time.day : 1; }

  /* ------------------------------------------------------------------ */
  /* painting a feather: its base at 0,0 and its tip at L,0, the narrow   */
  /* front edge up (negative y)                                          */
  /* ------------------------------------------------------------------ */
  var SHAPE = {
    wing: { lead: 0.045, trail: 0.125, quill: 0.1, round: 0.55 },
    tail: { lead: 0.095, trail: 0.105, quill: 0.09, round: 0.7 },
    body: { lead: 0.27, trail: 0.27, quill: 0.1, round: 1 }
  };
  function shapeOf(kind) {
    var F = FEATHERS[kind], s = SHAPE[F.type];
    if (kind === 'magpie_tail') return { lead: 0.06, trail: 0.07, quill: 0.07, round: 0.6 };
    if (kind === 'mallard_wing') return { lead: 0.07, trail: 0.13, quill: 0.1, round: 0.8 };
    if (kind === 'owl_wing') return { lead: 0.06, trail: 0.14, quill: 0.1, round: 0.7 };
    return s;
  }
  /* the half-width of one side at t (0 base .. 1 tip), as a share of L */
  function widthAt(S, side, t) {
    var W = side < 0 ? S.lead : S.trail, q = S.quill;
    if (t <= q) return 0;
    if (S.round === 1) {
      /* a body feather: narrow at the base, widest past the middle, round at the tip */
      var u = (t - q) / (1 - q), a = u < 0.62 ? (u - 0.62) / 0.66 : (u - 0.62) / 0.38;
      return W * Math.sqrt(Math.max(0, 1 - a * a));
    }
    var rise = Math.min(1, (t - q) / 0.2), e = 0.35 + 0.65 * rise * (2 - rise);
    var end = 1 - S.round * 0.5;
    if (t > end) {
      var f = (t - end) / (1 - end);
      e *= Math.pow(Math.max(0, 1 - Math.pow(f, 1.8)), 0.62);
    }
    return W * e;
  }
  function mix(a, b, f) {
    var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
    var r = ((A >> 16) & 255) + (((B >> 16) & 255) - ((A >> 16) & 255)) * f;
    var g = ((A >> 8) & 255) + (((B >> 8) & 255) - ((A >> 8) & 255)) * f;
    var bl = (A & 255) + ((B & 255) - (A & 255)) * f;
    return 'rgb(' + Math.round(r) + ',' + Math.round(g) + ',' + Math.round(bl) + ')';
  }
  /* the colour of a barb leaving the shaft at t on one side */
  function colourAt(kind, t, side, n) {
    var f;
    switch (kind) {
      case 'flicker_wing':
        if (t > 0.86) return '#4e4440';
        if (t > 0.8) return mix('#e8866a', '#4e4440', (t - 0.8) / 0.06);
        return side < 0 ? mix('#d9705a', '#e48c70', n * 0.5) : mix('#ea9478', '#f0a088', n * 0.5);
      case 'jay_wing':
        f = (t * 11.5) % 1;
        if (t > 0.25 && f < 0.17) return '#1d3a6c';
        if (t > 0.93) return '#233f6e';
        return side < 0 ? mix('#4a92e0', '#5aa2ea', n * 0.6) : (t < 0.3 ? '#3a5f9a' : mix('#2f6cc0', '#3878c8', n * 0.6));
      case 'mallard_wing':
        if (t > 0.87) return '#f6f6f2';
        if (t > 0.81) return '#141414';
        if (t > 0.5) return side < 0 ? mix('#3d55d6', '#6a48c0', (t - 0.5) * 2.4) : mix('#3450c4', '#4a3fb0', n * 0.5);
        return mix('#8c8378', '#9a9186', n * 0.6);
      case 'owl_wing':
        f = (t * 7 + side * 0.07 + Math.sin(t * 40) * 0.03) % 1;
        if (f < 0.3) return mix('#5e4128', '#6e4c30', n);
        return n > 0.86 ? '#d8b88c' : mix('#b08858', '#c09a68', n * 0.7);
      case 'hawk_tail':
        if (t > 0.965) return '#ead8c4';
        if (t < 0.2) return mix('#d89a74', '#c86440', (t - 0.09) / 0.11);
        return mix('#c25e36', '#cc6a40', n * 0.7);
      case 'magpie_tail':
        f = 0.5 + 0.5 * Math.sin(t * 14 + side * 0.8);
        return mix('#12161c', t * 14 % 3 < 1.5 ? '#2f8a7a' : '#3a5ab0', 0.25 + f * 0.4);
      case 'junco_tail':
        if (side > 0 && t < 0.3) return mix('#b4b8bc', '#f2f2ee', Math.max(0, (t - 0.18) / 0.12));
        return mix('#f5f5f2', '#e8e8e4', n * 0.6);
      case 'robin_body':
        if (t < 0.4) return mix('#9c9690', '#a8a29c', n);
        if (t < 0.52) return mix('#a29a92', '#d4622a', (t - 0.4) / 0.12);
        return t > 0.93 ? '#e48a4e' : mix('#d4622a', '#dc6e32', n);
      case 'flicker_body':
        return mix('#efe2c8', '#e6d6b8', n);
      default:
        return '#ddd8d0';
    }
  }
  function rachisOf(kind) {
    return kind === 'flicker_wing' ? '#d2453a' : kind === 'junco_tail' ? '#d8d8d2' : kind === 'magpie_tail' ? '#2a2e34'
      : kind === 'robin_body' ? '#8a847e' : kind === 'flicker_body' ? '#c9b898' : kind === 'jay_wing' ? '#20375e'
        : kind === 'owl_wing' ? '#8a6a48' : kind === 'hawk_tail' ? '#e8d0b8' : '#6e665c';
  }
  /* a fluffy down feather, about R across */
  function paintDown(c, R, fine) {
    var n = fine ? 46 : 14, i;
    c.lineCap = 'round';
    for (i = 0; i < n; i++) {
      var a = -Math.PI * 0.95 + (i / (n - 1)) * Math.PI * 1.25 + GG.hash2(i, 3, 6501) * 0.1;
      var len = R * (0.62 + GG.hash2(i, 4, 6501) * 0.38), sx = R * 0.06 * Math.cos(a), sy = R * 0.06 * Math.sin(a);
      var w1 = (GG.hash2(i, 5, 6501) - 0.5) * 0.5;
      c.strokeStyle = i % 3 ? 'rgba(226,222,214,0.9)' : 'rgba(200,196,188,0.85)';
      c.lineWidth = fine ? 1.6 : 1;
      c.beginPath(); c.moveTo(sx, sy);
      c.bezierCurveTo(Math.cos(a + w1) * len * 0.4, Math.sin(a + w1) * len * 0.4, Math.cos(a - w1) * len * 0.75, Math.sin(a - w1) * len * 0.75, Math.cos(a) * len, Math.sin(a) * len);
      c.stroke();
      if (fine) {
        /* tiny side wisps */
        for (var k = 1; k < 4; k++) {
          var p = k / 4, px = Math.cos(a) * len * p, py = Math.sin(a) * len * p;
          c.lineWidth = 0.8;
          c.beginPath(); c.moveTo(px, py); c.lineTo(px + Math.cos(a + 0.9) * R * 0.08, py + Math.sin(a + 0.9) * R * 0.08);
          c.moveTo(px, py); c.lineTo(px + Math.cos(a - 0.9) * R * 0.08, py + Math.sin(a - 0.9) * R * 0.08); c.stroke();
        }
      }
    }
    c.strokeStyle = '#e8e2d4'; c.lineWidth = fine ? 3 : 1.5;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(R * 0.22, R * 0.22); c.stroke();
  }
  function outline(c, S, L, side) {
    var N = 36, i, t;
    c.moveTo(S.quill * L, 0);
    for (i = 1; i <= N; i++) { t = S.quill + (1 - S.quill) * i / N; c.lineTo(t * L, side * widthAt(S, side, t) * L); }
  }
  /* fine: the big card picture (many barbs); otherwise a small, quick one */
  function paint(c, kind, L, fine) {
    var F = FEATHERS[kind];
    if (F.type === 'down') { paintDown(c, L * 0.5, fine); return; }
    var S = shapeOf(kind), side, i, t;
    /* the vane: a flat fill first, then the barbs over it */
    c.fillStyle = colourAt(kind, S.quill + 0.08, -1, 0.5);
    c.beginPath(); outline(c, S, L, -1); c.lineTo(L, 0); c.closePath(); c.fill();
    c.fillStyle = colourAt(kind, S.quill + 0.08, 1, 0.5);
    c.beginPath(); outline(c, S, L, 1); c.lineTo(L, 0); c.closePath(); c.fill();
    var N = fine ? Math.max(64, Math.round(L / 2.6)) : Math.max(10, Math.round(L / 3)), slant = F.type === 'body' ? 0.1 : 0.07;
    c.lineCap = 'butt';
    for (side = -1; side <= 1; side += 2) {
      for (i = 0; i < N; i++) {
        t = S.quill + (1 - S.quill) * (i + 0.5) / N;
        var te = Math.min(0.999, t + slant), we = widthAt(S, side, te), n = GG.hash2(i, side + 2, 6502);
        if (we <= 0.001) continue;
        c.strokeStyle = colourAt(kind, t, side, n);
        c.lineWidth = Math.max(1, (L / N) * 1.5);
        c.beginPath(); c.moveTo(t * L, 0); c.lineTo(te * L, side * we * L); c.stroke();
      }
    }
    if (fine) {
      /* the separate barbs show as fine lines */
      c.lineWidth = 0.8;
      for (side = -1; side <= 1; side += 2) {
        for (i = 0; i < N; i += 2) {
          t = S.quill + (1 - S.quill) * (i + 0.5) / N;
          var te2 = Math.min(0.999, t + slant), we2 = widthAt(S, side, te2);
          if (we2 <= 0.001) continue;
          c.strokeStyle = i % 4 ? 'rgba(255,255,255,0.13)' : 'rgba(0,0,0,0.13)';
          c.beginPath(); c.moveTo(t * L, side * 1.5); c.lineTo(te2 * L, side * we2 * L * 0.98); c.stroke();
        }
      }
    }
    if (kind === 'flicker_body') {
      c.save();
      c.beginPath(); outline(c, S, L, -1); c.lineTo(L, 0); outline(c, S, L, 1); c.lineTo(L, 0); c.closePath(); c.clip();
      c.fillStyle = '#1c1a18';
      c.beginPath(); c.ellipse(L * 0.79, 0, L * 0.085, L * 0.1, 0, 0, TAU); c.fill();
      c.restore();
    }
    if (fine) {
      /* a few splits in the vane, where the barbs have come unhooked */
      c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1;
      for (i = 0; i < 3; i++) {
        side = i % 2 ? 1 : -1; t = 0.35 + i * 0.17;
        var w2 = widthAt(S, side, t + slant);
        if (w2 < 0.02) continue;
        c.beginPath(); c.moveTo(t * L + 2, side * 2); c.lineTo((t + slant) * L, side * w2 * L); c.stroke();
      }
    }
    /* fluff at the base */
    var fluffTo = F.type === 'body' ? 0.4 : 0.2, fn = fine ? 26 : 8;
    c.lineCap = 'round';
    for (i = 0; i < fn; i++) {
      t = S.quill + (fluffTo - S.quill) * GG.hash2(i, 1, 6503);
      side = i % 2 ? 1 : -1;
      var fl = L * (F.type === 'body' ? 0.2 : 0.07) * (0.6 + GG.hash2(i, 2, 6503) * 0.5);
      c.strokeStyle = kind === 'robin_body' ? 'rgba(170,164,158,0.8)' : kind === 'magpie_tail' ? 'rgba(60,64,70,0.7)' : 'rgba(225,218,205,0.7)';
      c.lineWidth = fine ? 1.2 : 0.8;
      c.beginPath(); c.moveTo(t * L, 0);
      c.quadraticCurveTo(t * L + fl * 0.3, side * fl * 0.7, t * L + fl * 0.5 + (GG.hash2(i, 3, 6503) - 0.5) * fl * 0.6, side * fl);
      c.stroke();
    }
    if (kind === 'owl_wing' && fine) {
      /* the comb on the front edge, and the soft fringe at the back */
      c.strokeStyle = 'rgba(120,90,60,0.9)'; c.lineWidth = 1;
      for (i = 0; i < 40; i++) {
        t = 0.2 + 0.68 * i / 40;
        var wl = widthAt(S, -1, t) * L;
        c.beginPath(); c.moveTo(t * L, -wl); c.lineTo(t * L + 5, -wl - 4); c.stroke();
      }
      c.strokeStyle = 'rgba(230,214,190,0.7)';
      for (i = 0; i < 70; i++) {
        t = 0.2 + 0.75 * i / 70;
        var wt = widthAt(S, 1, t) * L;
        c.beginPath(); c.moveTo(t * L, wt - 1); c.lineTo(t * L + 3, wt + 4 + GG.hash2(i, 9, 6504) * 3); c.stroke();
      }
    }
    /* the shaft, and the bare quill at the base */
    c.strokeStyle = rachisOf(kind); c.lineCap = 'round';
    c.lineWidth = fine ? Math.max(2, L * 0.012) : Math.max(1, L * 0.03);
    c.beginPath(); c.moveTo(S.quill * L * 0.5, 0); c.lineTo(L * 0.985, 0); c.stroke();
    c.strokeStyle = '#ece6d8'; c.lineWidth = fine ? Math.max(2.4, L * 0.016) : Math.max(1.2, L * 0.035);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(S.quill * L, 0); c.stroke();
  }
  GG.paintFeather = paint;

  /* ------------------------------------------------------------------ */
  var FE = GG.Feathers = {
    v: null, open_: false, _hintT: 0, _entry: { y: 0, feather: true }, _bound: false, _spot: undefined, _spotProps: null,
    kinds: function () { return ORDER.slice(); },
    info: function (k) { return FEATHERS[k]; },
    data: function () {
      var d = GG.Save.data;
      if (!d.feathers || typeof d.feathers !== 'object') d.feathers = {};
      var s = d.feathers;
      if (!(s.n >= 0)) s.n = 0;
      if (!s.found || typeof s.found !== 'object') s.found = {};
      return s;
    },
    peek: function () { var s = GG.Save.data.feathers; return s && typeof s === 'object' ? s : null; },
    got: function () { var D = this.peek(), n = 0; if (D && D.found) ORDER.forEach(function (k) { if (D.found[k]) n++; }); return n; },
    /* the day's feather, picked once a game day; more often one she has not
       found yet, so the book fills */
    pick: function (day, found) {
      var h = GG.hash2, left = ORDER.filter(function (k) { return !(found && found[k]); });
      if (left.length && h(day, 1, 6505) < 0.6) return left[Math.floor(h(day, 2, 6505) * left.length) % left.length];
      return ORDER[Math.floor(h(day, 3, 6505) * ORDER.length) % ORDER.length];
    },
    today: function () {
      var D = this.data(), d = gameDay();
      if (D.day !== d || !FEATHERS[D.kind]) { D.day = d; D.kind = this.pick(d, D.found); }
      return D.kind;
    },
    doneToday: function () { var D = this.peek(); return !!(D && D.done === gameDay()); },

    /* ---------- where it is ---------- */
    /* on the grass of Bird Town near the bird bath, clear of the boxes,
       poles, bath and sign and with nothing growing over it; worked out
       again only if the world's props change */
    spot: function () {
      var W = GG.World;
      if (!W || !W.props || !W.BIRDTOWN) return null;
      if (this._spotProps === W.props && this._spot !== undefined) return this._spot;
      var B = W.BIRDTOWN, P = W.props, near = [], i, q, found = null, soft = null;
      for (i = 0; i < P.length; i++) {
        q = P[i];
        if (q.x > B.cx - 320 && q.x < B.cx + 320 && q.y > B.cy - 260 && q.y < B.cy + 280) near.push(q);
      }
      for (var r = 60; r <= 170 && !found; r += 10) {
        for (var a = 0; a < 24 && !found; a++) {
          var ang = a * TAU / 24, x = Math.round(B.cx + Math.cos(ang) * r * 1.3), y = Math.round(B.cy + Math.sin(ang) * r * 0.7);
          if (W.biomeAt(x, y) !== 'birdtown' || W.isWater(x, y) || W.isWater(x, y + 30)) continue;
          if (W.blocked(x, y, 12) || W.blocked(x, y + 26, 12)) continue;
          var bad = false, cover = false;
          for (i = 0; i < near.length; i++) {
            q = near[i];
            var dx = q.x - x, dy = q.y - y, d2 = dx * dx + dy * dy;
            if ((BIG[q.type] || q.solid) && d2 < 72 * 72) { bad = true; break; }
            if (!LOW[q.type] && d2 < 56 * 56) { bad = true; break; }
            if (dx > -26 && dx < 26 && dy > -10 && dy < 32) cover = true;
          }
          if (bad) continue;
          if (!cover) found = { x: x, y: y };
          else if (!soft) soft = { x: x, y: y };
        }
      }
      /* failing a clear patch, one where only grass and flowers would grow
         over it: those few are left out of the drawing */
      if (!found) found = soft;
      this._under = null;
      if (found && found === soft) {
        this._under = new Set();
        for (i = 0; i < near.length; i++) {
          q = near[i];
          if (q.x > found.x - 26 && q.x < found.x + 26 && q.y > found.y - 10 && q.y < found.y + 32) this._under.add(q);
        }
      }
      this._spotProps = W.props;
      this._spot = found || { x: B.cx + 90, y: B.cy };
      this._fallback = !found;
      return this._spot;
    },
    /* is she (or a tap) anywhere near Bird Town? Until she is, the spot is
       not worked out at all (v1.65.1) */
    nearTown: function (x, y) {
      var B = GG.World && GG.World.BIRDTOWN;
      return !!B && Math.abs(x - B.cx) < 420 && Math.abs(y - B.cy) < 420;
    },
    near: function (P) {
      if (!this.nearTown(P.x, P.y)) return null;
      var s = this.spot();
      if (!s) return null;
      var dx = P.x - s.x, dy = (P.y - (s.y + 12)) * 1.2;
      return dx * dx + dy * dy < REACH * REACH ? s : null;
    },
    at: function (x, y) {
      if (!this.nearTown(x, y)) return null;
      var s = this.spot();
      return s && x > s.x - 30 && x < s.x + 30 && y > s.y - 26 && y < s.y + 14 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 26 }; },
    labelOf: function () { return ['LOOK', 'feather']; },
    promptOf: function () { return 'Tap to look closely at the feather'; },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      var D = this.peek();
      if (D && (D.hinted || D.n > 0)) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var P = GG.Player, B = GG.World.BIRDTOWN;
      /* nowhere near Bird Town: no need to find the spot yet */
      if (!P || !B || Math.abs(P.x - B.cx) > HINT + 200 || Math.abs(P.y - B.cy) > HINT + 200) return;
      var s = this.spot();
      if (!s || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('A feather is lying on the grass by the bird bath in Bird Town. Birds come to bathe and preen there, and now and then a feather drops. Go and see whose it is!', 6000);
    },

    /* ---------- in the world ---------- */
    collect: function (list, cam) {
      if (!cam || !GG.World || !GG.World.BIRDTOWN) return;
      var B = GG.World.BIRDTOWN, vw = GG.view.w, vh = GG.view.h;
      /* a quick look at Bird Town first, so the spot is only found when it could be on screen */
      if (B.cx < cam.x - 400 || B.cx > cam.x + vw + 400 || B.cy < cam.y - 400 || B.cy > cam.y + vh + 400) return;
      var s = this.spot();
      if (!s || s.x < cam.x - 40 || s.x > cam.x + vw + 40 || s.y < cam.y - 20 || s.y > cam.y + vh + 30) return;
      this._entry.y = s.y - 4;
      /* the few grass and flower props it lies on, if it had to (not in the seed-7 world) */
      var U = this._under;
      if (U && U.size) {
        var j = 0;
        for (var i = 0; i < list.length; i++) { var e = list[i]; if (!(e.p && U.has(e.p))) list[j++] = e; }
        list.length = j;
      }
      list.push(this._entry);
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var kind = this.today(), x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y), F = FEATHERS[kind];
      c.save();
      c.translate(x, y);
      /* a soft shadow, then the feather lying a little aslant */
      c.fillStyle = 'rgba(30,40,20,0.16)';
      c.beginPath(); c.ellipse(1, 3, F.type === 'down' ? 7 : F.type === 'body' ? 8 : 15, 3.5, -0.12, 0, TAU); c.fill();
      var L = F.type === 'body' ? 15 : F.type === 'down' ? 16 : kind === 'magpie_tail' ? 36 : 28;
      c.rotate(-0.22);
      c.translate(-L * 0.5, 0);
      c.scale(1, 0.7);
      paint(c, kind, L, false);
      c.restore();
      if (!this.doneToday()) {
        var g = 0.5 + 0.5 * Math.sin((GG.Time && GG.Time.minutes || 0) * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g * 0.5).toFixed(2) + ')';
        var sx = x + 12, sy = y - 16;
        c.beginPath(); c.moveTo(sx, sy - 5); c.lineTo(sx + 1.3, sy - 1.3); c.lineTo(sx + 5, sy); c.lineTo(sx + 1.3, sy + 1.3);
        c.lineTo(sx, sy + 5); c.lineTo(sx - 1.3, sy + 1.3); c.lineTo(sx - 5, sy); c.lineTo(sx - 1.3, sy - 1.3); c.closePath(); c.fill();
      }
    },

    /* ---------- the card ---------- */
    choices: function (kind) {
      var F = FEATHERS[kind];
      if (CHOICES[F.type]) return CHOICES[F.type].slice();
      /* wing feathers: the right bird and two of the other three, in the book's order */
      var others = ['flicker', 'jay', 'mallard', 'owl'].filter(function (b) { return b !== F.bird; });
      var drop = others[Math.floor(GG.hash2(gameDay(), 4, 6505) * 3) % 3];
      return ['flicker', 'jay', 'mallard', 'owl'].filter(function (b) { return b !== drop; });
    },
    open: function () {
      this.bind();
      var kind = this.today(), D = this.data();
      this.v = { day: gameDay(), kind: kind, stage: 'type', tries: 0, built: '' };
      this.open_ = true;
      this.fit();
      if (D.done === this.v.day) {
        this.v.stage = 'seen';
        this.say('You have already drawn today\u2019s feather in your book: ' + this.title(kind) + '. Birds drop feathers all the time, so look again another day.');
      } else {
        this.say('A feather is lying on the grass by the bird bath. Look closely, but leave it where it is. First, its shape: what kind of feather is it?');
      }
      this.render();
      GG.UI.open('screen-feather');
      var body = document.querySelector('#screen-feather .body');
      if (body) body.scrollTop = 0;
    },
    title: function (kind) {
      var F = FEATHERS[kind];
      if (!F.bird) return 'a down feather';
      var nm = BIRDS[F.bird].name;
      return (/^[AEIOU]/.test(nm) ? 'an ' : 'a ') + nm + '\u2019s ' + (F.type === 'body' ? F.small : F.type) + ' feather';
    },
    close: function () { this.open_ = false; this.v = null; },
    say: function (s) { var e = GG.$('fe-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('fe-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), hh = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; }
      this._dpr = dpr;
    },
    pickType: function (ty) {
      var v = this.v;
      if (!v || v.stage !== 'type' || !TYPES[ty]) return;
      var truth = FEATHERS[v.kind].type;
      if (ty !== truth && v.tries < 1) {
        v.tries++;
        if (GG.Sfx.nope) GG.Sfx.nope(); else if (GG.Sfx.click) GG.Sfx.click();
        this.say(TYPE_HINT);
        this.render();
        return;
      }
      v.typeRight = ty === truth;
      v.tries = 0;
      if (truth === 'down') { this.finish(v.typeRight); return; }
      v.stage = 'bird';
      if (GG.Sfx.click) GG.Sfx.click();
      this.say((ty === truth ? 'Yes! ' : '') + TYPE_WHY[truth] + ' Now, whose is it? Look at its colours and read the field notes.');
      this.render();
    },
    pickBird: function (b) {
      var v = this.v;
      if (!v || v.stage !== 'bird' || !BIRDS[b]) return;
      var right = b === FEATHERS[v.kind].bird;
      if (!right && v.tries < 1) {
        v.tries++;
        if (GG.Sfx.nope) GG.Sfx.nope(); else if (GG.Sfx.click) GG.Sfx.click();
        this.say('Not quite. Look at its colours again, then read the three field notes once more.');
        this.render();
        return;
      }
      this.finish(right);
    },
    finish: function (right) {
      var v = this.v, D = this.data(), F = FEATHERS[v.kind], pay = 0, fresh = !D.found[v.kind], all = '';
      v.stage = 'done';
      if (D.done !== v.day) {
        D.done = v.day; D.n++;
        D.found[v.kind] = (D.found[v.kind] || 0) + 1;
        pay = fresh ? PAY_NEW : PAY;
        if (this.got() === ORDER.length && !D.all) { D.all = true; pay += ALL_PAY; all = ' That is all ten feathers in your book. You are a real feather detective!'; }
        GG.Save.data.sparkles += pay;
        if (GG.Sfx.coin) GG.Sfx.coin();
      } else fresh = false;
      GG.Save.save();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      var t = this.title(v.kind);
      this.say((right ? 'Yes! ' : '') + 'It is ' + t + '. ' + F.look + ' You draw it in your feather book and leave it where it lies.' +
        (fresh ? ' A new page in your feather book!' : '') + all + (pay ? ' \u2726 +' + pay : ''));
      this.render();
    },

    /* ---------- the page ---------- */
    mini: function (kind, w, h) {
      var cv = document.createElement('canvas'), dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      cv.style.width = w + 'px'; cv.style.height = h + 'px';
      var c = cv.getContext('2d');
      if (!c) return cv;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var F = FEATHERS[kind];
      if (F.type === 'down') { c.translate(w * 0.48, h * 0.62); paintDown(c, h * 0.62, true); return cv; }
      var L = F.type === 'body' ? h * 1.1 : w * (kind === 'magpie_tail' ? 0.94 : 0.86);
      c.translate(w / 2 - L / 2 * Math.cos(0.18), h / 2 + L / 2 * Math.sin(0.18));
      c.rotate(-0.18);
      paint(c, kind, L, true);
      return cv;
    },
    render: function () {
      var v = this.v;
      if (!this.open_ || !v) return;
      var $ = GG.$, self = this, D = this.peek() || this.data();
      var acts = $('fe-acts');
      if (acts) {
        var on = v.stage === 'type' || v.stage === 'bird';
        acts.classList.toggle('hidden', !on);
        var want = on ? v.stage : '';
        if (want !== v.built) {
          v.built = want;
          while (acts.firstChild) acts.removeChild(acts.firstChild);
          acts.className = on && v.stage === 'bird' ? 'birds' : '';
          if (v.stage === 'type') T_ORDER.forEach(function (ty) {
            var b = GG.el('button', 'btn');
            b.appendChild(GG.el('b', '', TYPES[ty].name));
            b.appendChild(GG.el('small', '', TYPES[ty].tip));
            b.addEventListener('click', function () { self.pickType(ty); });
            acts.appendChild(b);
          });
          else if (v.stage === 'bird') this.choices(v.kind).forEach(function (bd) {
            var b = GG.el('button', 'btn');
            b.appendChild(GG.el('b', '', BIRDS[bd].name));
            b.appendChild(GG.el('small', '', BIRDS[bd].note));
            b.addEventListener('click', function () { self.pickBird(bd); });
            acts.appendChild(b);
          });
        }
      }
      var got = this.got();
      var note = $('fe-note');
      if (note) note.textContent = LAW + (D.n ? ' Feathers found: ' + D.n + '. In your book: ' + got + ' of ' + ORDER.length + '.' : '');
      var book = $('fe-book');
      if (book && book.getAttribute('data-got') !== String(got) + ':' + (D.n || 0)) {
        book.setAttribute('data-got', String(got) + ':' + (D.n || 0));
        while (book.firstChild) book.removeChild(book.firstChild);
        T_ORDER.forEach(function (ty) {
          var row = GG.el('div', 'fe-row');
          row.appendChild(GG.el('div', 'fe-rowh', TYPES[ty].row));
          var cards = GG.el('div', 'fe-cards');
          BY_T[ty].forEach(function (k) {
            var F = FEATHERS[k], has = !!(D.found && D.found[k]), card = GG.el('div', 'fe-card' + (has ? ' got' : ''));
            if (has) card.appendChild(self.mini(k, 92, 44));
            else card.appendChild(GG.el('div', 'fe-blank', '?'));
            card.appendChild(GG.el('b', '', F.bird ? BIRDS[F.bird].name : 'Down'));
            card.appendChild(GG.el('small', '', has ? F.small : 'not found yet'));
            cards.appendChild(card);
          });
          row.appendChild(cards);
          book.appendChild(row);
        });
      }
      var lk = $('fe-look');
      if (lk && !lk.textContent) lk.textContent = GG.FEATHER_LOOK;
      var fl = $('fe-facts');
      if (fl && !fl.children.length) GG.FEATHER_FACTS.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
      this.draw();
    },
    /* the grass by the bath, and the feather on it, big */
    draw: function () {
      var v = this.v, cv = GG.$('fe-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var g = c.createLinearGradient(0, 0, 0, CH);
      g.addColorStop(0, '#8fbf62'); g.addColorStop(1, '#6ea84a');
      c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      /* the stone foot of the bird bath, top left */
      c.fillStyle = '#c9c6bd';
      c.beginPath(); c.ellipse(36, -6, 120, 64, 0, 0, TAU); c.fill();
      c.fillStyle = '#b3afa4';
      c.beginPath(); c.ellipse(36, 4, 120, 50, 0, 0.1, Math.PI - 0.1); c.fill();
      /* grass blades */
      var i;
      c.lineCap = 'round';
      for (i = 0; i < 170; i++) {
        var gx = GG.hash2(i, 1, 6506) * CW, gy = 20 + GG.hash2(i, 2, 6506) * (CH - 10), gl = 8 + GG.hash2(i, 3, 6506) * 14;
        c.strokeStyle = i % 3 ? 'rgba(70,120,40,0.55)' : 'rgba(150,200,100,0.55)';
        c.lineWidth = 2;
        c.beginPath(); c.moveTo(gx, gy); c.quadraticCurveTo(gx + 2, gy - gl * 0.6, gx + (GG.hash2(i, 4, 6506) - 0.5) * 10, gy - gl); c.stroke();
      }
      var kind = v.kind, F = FEATHERS[kind];
      c.save();
      if (F.type === 'down') {
        c.translate(CW / 2 - 10, CH / 2 + 36);
        c.save(); c.translate(6, 10); c.globalAlpha = 0.2; c.fillStyle = '#20301a';
        c.beginPath(); c.ellipse(0, -40, 90, 60, 0, 0, TAU); c.fill(); c.restore();
        paintDown(c, 130, true);
      } else {
        var L = F.type === 'body' ? 250 : kind === 'magpie_tail' ? 540 : 470, ang = F.type === 'body' ? -0.5 : -0.36;
        c.translate(CW / 2 - Math.cos(ang) * L / 2, CH / 2 + 12 - Math.sin(ang) * L / 2);
        c.rotate(ang);
        /* its shadow */
        c.save(); c.translate(5, 8); c.globalAlpha = 0.2;
        var S = shapeOf(kind);
        c.fillStyle = '#20301a';
        c.beginPath(); outline(c, S, L, -1); c.lineTo(L, 0); outline(c, S, L, 1); c.lineTo(L, 0); c.closePath(); c.fill();
        c.restore();
        paint(c, kind, L, true);
      }
      c.restore();
      var lab = v.stage === 'done' || v.stage === 'seen' ? (F.bird ? BIRDS[F.bird].name + ' \u00b7 ' + F.small : 'Down feather')
        : v.stage === 'bird' ? TYPES[F.type].name : '';
      if (lab) {
        c.font = '900 16px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        var tw = c.measureText(lab).width + 24;
        c.fillStyle = 'rgba(30,40,24,0.78)'; GG.roundRect(c, CW / 2 - tw / 2, CH - 42, tw, 28, 12); c.fill();
        c.fillStyle = '#fff'; c.fillText(lab, CW / 2, CH - 27.5);
        c.textAlign = 'left'; c.textBaseline = 'alphabetic';
      }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-feather"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
    },
    init: function () { this.bind(); }
  };
})(window.GG = window.GG || {});
