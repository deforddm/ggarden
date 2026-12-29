/* Guin's Garden - v1.406: Cork, rubber, paper or bamboo?

   A plant materials board, four useful materials that come from plants:
   on the left of the card, a picture of something about one of them: cork
   (the thick outer bark of the cork oak, an evergreen oak of south-west
   Europe and north-west Africa, taken off the trunk every nine years or
   so once the tree is about 25 years old, without harming the tree, as
   the bark grows back; about half the world's cork comes from Portugal;
   it floats, lets no water through and is springy, and is an essential
   part of a badminton shuttlecock), rubber (natural rubber, made mainly
   from the latex of the Para rubber tree of the Amazon; people in
   Mesoamerica made balls of it as early as 1600 BC; in 1770 Joseph
   Priestley wrote that it was excellent for wiping pencil marks off
   paper; in 1839 Charles Goodyear found how to cure it, making it
   durable; in 1858 Hymen Lipman got the first patent for fixing a rubber
   to the end of a pencil), paper (a thin sheet of matted fibres, made by
   draining a pulp of fibres and water on a wire mesh, then pressing and
   drying it; in AD 105 Cai Lun, a court official of the Eastern Han, made
   it from tree bark, hemp, old rags and fishing nets; its name comes from
   papyrus, a writing material like thick paper first used in ancient
   Egypt) or bamboo (a member of the grass family, some kinds of which can
   grow 91 cm in 24 hours, with stems usually hollow between their joints;
   still used as scaffolding for skyscrapers in Hong Kong; many kinds
   flower only every 65 or even 120 years); on the right, four little
   windows, where the card's one lights up in gold and comes to life: a
   cork drops into water and bobs up to float, a rubber rubs out a pencil
   line, a wire mesh lifts out of a tub of water with a new sheet of paper
   on it, and a bamboo shoot grows tall while the sun crosses the sky.
   Each day three cards come up, one at a time, out of twelve, and she says
   which it is. The materials boards have metals, alloys and fibres, but
   none on these four.
   Checked (December 2026):
   - Wikipedia, Cork (material): the phellem layer of bark harvested mainly
     from Quercus suber; the montado of Portugal produces about half of the
     cork harvested each year; once the trees are about 25 years old the
     cork is traditionally stripped from the trunks every nine years, and
     the tree goes on living and growing; impermeable, buoyant, elastic
     and fire retardant; used for bulletin boards and floor and wall
     tiles; an essential element of badminton shuttlecocks.
   - Wikipedia, Quercus suber: an evergreen oak native to south-west Europe
     and north-west Africa; its thick bark can be harvested for cork every
     9 to 12 years without causing harm to the tree, as the cork layer
     grows again.
   - Wikipedia, Natural rubber: polymers of isoprene, harvested mainly as
     latex from the Para rubber tree, from the Amazon; collected by making
     cuts in the bark; Mesoamericans used rubber for balls as early as
     1600 BC; it stretches a long way, springs back, floats and is
     waterproof.
   - Wikipedia, Eraser: before rubber, tablets of wax were used to erase
     marks; in 1770 Joseph Priestley wrote of a substance excellently
     adapted to wiping from paper the mark of a black-lead pencil; in 1839
     Charles Goodyear discovered vulcanisation; in 1858 Hymen Lipman
     received the first patent for attaching an eraser to a pencil.
   - Wikipedia, Paper: a thin sheet of matted cellulose fibres, made from a
     pulp in water that is drained on a wire mesh, pressed and dried; its
     fibres can be separated again, so it can be recycled; its name comes
     from the Latin papyrus; wood pulp was invented in 1843.
   - Wikipedia, Cai Lun: a court official of the Eastern Han who in 105 made
     paper from the bark of trees, hemp, old rags and fishing nets; paper
     did not come into wide use in China until his improvements.
   - Wikipedia, Papyrus: a material similar to thick paper, made from the
     pith of the papyrus plant, a wetland sedge, used as a writing surface
     and first known in Egypt; it is the origin of the word paper.
   - Wikipedia, Bamboo: the subfamily Bambusoideae of the grass family;
     some kinds can grow 91 cm in 24 hours; its stems are usually hollow
     between the joints, where its branches grow out; its strength is like
     that of a strong timber; still used as scaffolding for skyscrapers in
     Hong Kong, and for building and floors; many kinds flower only every
     65 or 120 years.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.plantmaterials = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(58,62,42,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10035;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'cor', name: 'Cork', short: 'Cork', secret: 'Bark of an oak' },
    { id: 'rub', name: 'Rubber', short: 'Rubber', secret: 'Stretchy and bouncy' },
    { id: 'pap', name: 'Paper', short: 'Paper', secret: 'Thin sheets of fibre' },
    { id: 'bam', name: 'Bamboo', short: 'Bamboo', secret: 'A kind of grass' }
  ];
  var CARDS = [
    { id: 'ninth', k: 'cor', name: 'Every nine years', ask: 'Its oak trees have their thick outer bark taken off every nine years or so, from when they are about 25 years old.',
      says: 'Cork! Taking it off does not harm the tree, as its bark grows back.' },
    { id: 'portugal', k: 'cor', name: 'Half from Portugal', ask: 'About half of all of it taken from trees in the world each year comes from Portugal.',
      says: 'Cork! Cork oaks grow wild in south-west Europe and north-west Africa.' },
    { id: 'shuttle', k: 'cor', name: 'In a shuttlecock', ask: 'It is an essential part of the shuttlecock that badminton players hit over the net.',
      says: 'Cork! It is springy, it floats, and water cannot get through it.' },
    { id: 'wipe1770', k: 'rub', name: 'Wiping out pencil', ask: 'In 1770 a scientist, Joseph Priestley, wrote that it was excellent for wiping pencil marks off a page.',
      says: 'Rubber! Before it, people rubbed out pencil with tablets of wax.' },
    { id: 'balls', k: 'rub', name: 'Balls in 1600 BC', ask: 'People in Mesoamerica made balls from it as early as 1600 BC.',
      says: 'Rubber! It stretches a long way and springs back again.' },
    { id: 'lipman', k: 'rub', name: 'On a pencil\u2019s end', ask: 'In 1858 Hymen Lipman was given the first patent for fixing a piece of it to the end of a pencil.',
      says: 'Rubber! So a mistake could be rubbed out with the other end.' },
    { id: 'cailun', k: 'pap', name: 'A new way in AD 105', ask: 'In AD 105 a Chinese court official, Cai Lun, found a way to make it from tree bark, hemp, old rags and fishing nets.',
      says: 'Paper! After his new way, it came to be used all over China.' },
    { id: 'papyrus', k: 'pap', name: 'Named after papyrus', ask: 'Its name comes from papyrus, a material a bit like it that people in ancient Egypt wrote on.',
      says: 'Paper! Papyrus was made from a plant that grows in wet places.' },
    { id: 'mesh', k: 'pap', name: 'Dried on a mesh', ask: 'Tiny fibres in lots of water are drained on a wire mesh, then pressed and dried into thin sheets.',
      says: 'Paper! Old sheets can be made into new ones again.' },
    { id: 'day91', k: 'bam', name: '91 cm in a day', ask: 'Some kinds of it can grow 91 centimetres taller in just one day.',
      says: 'Bamboo! It is one of the fastest-growing plants in the world.' },
    { id: 'scaffold', k: 'bam', name: 'Up skyscrapers', ask: 'In Hong Kong, scaffolding made from its tall stems is still used to build skyscrapers.',
      says: 'Bamboo! It can be as strong as a strong timber.' },
    { id: 'bloom', k: 'bam', name: 'Rare flowers', ask: 'Many kinds of it only flower once every 65 years, or even once every 120 years.',
      says: 'Bamboo! It belongs to the grass family.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'nineq', q: 'About how often can the bark of a cork oak be taken off for cork?',
      opts: ['Every nine years or so', 'Every week', 'Every day'], right: 0,
      why: 'Once a cork oak is about 25 years old, its bark can be taken off every nine years or so, and it grows back.' },
    { id: 'portq', q: 'Which country does about half of the world\u2019s cork come from?',
      opts: ['Portugal', 'Greenland', 'Chile'], right: 0,
      why: 'About half of the cork taken from trees in the world each year comes from Portugal.' },
    { id: 'shutq', q: 'Cork is an essential part of the thing you hit in which sport?',
      opts: ['Badminton', 'Basketball', 'Golf'], right: 0,
      why: 'The round head of a badminton shuttlecock is made of cork.' },
    { id: 'wipeq', q: 'In 1770, Joseph Priestley wrote that rubber was excellent for what?',
      opts: ['Wiping out pencil marks', 'Making glass', 'Lighting lamps'], right: 0,
      why: 'Priestley wrote that rubber was excellent for wiping pencil marks off paper.' },
    { id: 'ballq', q: 'What did people in Mesoamerica make from rubber as early as 1600 BC?',
      opts: ['Balls', 'Boats', 'Bells'], right: 0,
      why: 'People in Mesoamerica made rubber balls as early as 1600 BC.' },
    { id: 'caiq', q: 'What did Cai Lun make paper from in AD 105?',
      opts: ['Tree bark, hemp, old rags and fishing nets', 'Sand and seashells', 'Feathers and wool'], right: 0,
      why: 'Cai Lun made paper from tree bark, hemp, old rags and fishing nets.' },
    { id: 'papq', q: 'Which old writing material is the word paper named after?',
      opts: ['Papyrus', 'Clay tablets', 'Slate'], right: 0,
      why: 'The word paper comes from papyrus, which people in ancient Egypt wrote on.' },
    { id: 'bamq', q: 'How much taller can some kinds of bamboo grow in one day?',
      opts: ['91 centimetres', 'Half a centimetre', '1 millimetre'], right: 0,
      why: 'Some kinds of bamboo can grow 91 centimetres in a single day.' }
  ];
  GG.PLANTMATERIALS_FACTS = [
    'Cork is the thick outer bark of the cork oak, an evergreen oak tree.',
    'The same cork oak can give cork again and again, as its bark grows back.',
    'Cork floats, and water cannot get through it.',
    'Cork is used to make noticeboards, and tiles for floors and walls.',
    'Most natural rubber comes from the latex of the Para rubber tree, which first grew in the Amazon.',
    'In 1839 Charles Goodyear found a way to make rubber tough and long-lasting.',
    'Rubber stretches a long way and springs back, and it is waterproof.',
    'Paper is a thin sheet of tiny fibres matted together.',
    'Old paper can be made into new paper, because its fibres can be pulled apart again.',
    'A way to make paper from wood pulp was invented in 1843.',
    'Bamboo stems are usually hollow between their joints, and its branches grow out from the joints.',
    'Bamboo is used for building, for scaffolding and for floors.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var CORK = '#c8955a', CORKD = '#a87440', CORKL = '#e2b87e', BARK = '#8a7e70', BARKD = '#625648', TRUNK = '#b8784a', LEAF = '#5a8a40', LEAFD = '#3e6a30';
  var RUB = '#e88a9a', RUBD = '#c86a7a', PAGE = '#fbfaf4', LEAD = '#4a4a58', WOOD = '#ecc47a', YEL = '#f0b830', YELL = '#f8d058';
  var BAM = '#8ab04a', BAMD = '#668c34', BAML = '#b8d478', POLE = '#d8b870', POLED = '#b89850', WATER = '#5a9ad0', WATERD = '#3a72b0';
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
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  function poly(c, pts) { c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); }
  /* a cork stopper standing up, its middle at (x,y), w across and h tall, a little narrower at the bottom, with its dark flecks */
  function cork(c, x, y, w, h) {
    c.fillStyle = CORKD; poly(c, [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w * 0.42, y + h / 2], [x - w * 0.42, y + h / 2]]); c.fill();
    c.fillStyle = CORK; poly(c, [[x - w / 2, y - h / 2], [x + w * 0.18, y - h / 2], [x + w * 0.1, y + h / 2], [x - w * 0.42, y + h / 2]]); c.fill();
    c.fillStyle = CORKD; ell(c, x, y + h / 2, w * 0.42, w * 0.12);
    c.fillStyle = CORKL; ell(c, x, y - h / 2, w / 2, w * 0.14);
    c.fillStyle = 'rgba(110,70,36,0.6)';
    for (var i = 0; i < 8; i++) ell(c, x - w * 0.32 + ((i * 37) % 10) / 10 * w * 0.64, y - h * 0.32 + ((i * 53) % 10) / 10 * h * 0.7, Math.max(0.8, w * 0.05), Math.max(0.6, w * 0.035));
  }
  /* a cork oak, its trunk standing on (x,y), s big; below strip px (if any) its thick bark is off, and the trunk shows orange-brown */
  function oak(c, x, y, s, strip) {
    var tw = 26 * s, th = 110 * s;
    nib(c, BARKD, 7 * s); sline(c, x, y - th + 12 * s, x - 32 * s, y - th - 14 * s); sline(c, x, y - th + 12 * s, x + 34 * s, y - th - 12 * s);
    c.fillStyle = BARK; c.fillRect(x - tw / 2, y - th, tw, th);
    nib(c, BARKD, 1.6 * s); for (var i = 0; i < 4; i++) sline(c, x - tw / 2 + (i + 0.5) * tw / 4, y - th + 4, x - tw / 2 + (i + 0.5) * tw / 4 + (i % 2 ? 2 : -2) * s, y);
    if (strip) {
      c.fillStyle = TRUNK; c.fillRect(x - tw / 2 + 1, y - strip, tw - 2, strip);
      c.fillStyle = 'rgba(255,226,190,0.3)'; c.fillRect(x - tw / 2 + 3, y - strip, tw * 0.28, strip);
      c.fillStyle = BARK; poly(c, [[x - tw / 2 - 1.5, y - strip - 3], [x + tw / 2 + 1.5, y - strip - 7], [x + tw / 2 + 1.5, y - strip + 1], [x - tw / 2 - 1.5, y - strip + 4]]); c.fill();
    }
    c.fillStyle = LEAFD; ell(c, x - 32 * s, y - th - 22 * s, 34 * s, 22 * s); ell(c, x + 32 * s, y - th - 20 * s, 34 * s, 22 * s); ell(c, x, y - th - 38 * s, 42 * s, 26 * s);
    c.fillStyle = LEAF; ell(c, x - 22 * s, y - th - 30 * s, 22 * s, 12 * s); ell(c, x + 18 * s, y - th - 44 * s, 24 * s, 12 * s); ell(c, x + 36 * s, y - th - 22 * s, 14 * s, 8 * s);
  }
  /* a curved piece of cork bark lying on the ground, hollow side down, w long */
  function slab(c, x, y, w) {
    c.lineCap = 'butt';
    nib(c, BARK, 8); c.beginPath(); c.ellipse(x, y, w / 2, w * 0.26, 0, Math.PI * 1.04, Math.PI * 1.96); c.stroke();
    nib(c, CORKL, 3); c.beginPath(); c.ellipse(x, y + 4, w / 2 - 4, w * 0.26 - 3, 0, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
    c.lineCap = 'round';
  }
  /* a shuttlecock standing on its round head at (x,y), s big: feathers in a cone above it */
  function shuttle(c, x, y, s) {
    c.fillStyle = '#f6f6f0'; poly(c, [[x - 8 * s, y - 8 * s], [x - 26 * s, y - 62 * s], [x + 26 * s, y - 62 * s], [x + 8 * s, y - 8 * s]]); c.fill();
    nib(c, 'rgba(150,150,164,0.85)', 1.1 * s); for (var i = 0; i < 7; i++) { var f = i / 6 - 0.5; sline(c, x + f * 15 * s, y - 8 * s, x + f * 50 * s, y - 62 * s); }
    c.fillStyle = '#e4e4de'; for (var j = 0; j < 7; j++) { var g = j / 6 - 0.5; ell(c, x + g * 48 * s, y - 62 * s, 4.4 * s, 3 * s); }
    nib(c, '#4a6ab8', 2.2 * s); sline(c, x - 15 * s, y - 36 * s, x + 15 * s, y - 36 * s);
    c.fillStyle = '#ffffff'; c.fillRect(x - 9.5 * s, y - 11 * s, 19 * s, 4 * s);
    c.fillStyle = CORK; c.beginPath(); c.moveTo(x - 9.5 * s, y - 7 * s); c.arc(x, y - 7 * s, 9.5 * s, Math.PI, 0, true); c.closePath(); c.fill();
    c.fillStyle = 'rgba(110,70,36,0.55)'; ell(c, x - 3 * s, y - 2 * s, 1.2 * s, 0.9 * s); ell(c, x + 3.5 * s, y - 4 * s, 1 * s, 0.8 * s); ell(c, x + 0.5 * s, y + 0.5 * s, 1 * s, 0.7 * s);
  }
  /* a rubber, w by h, its middle at (x,y), turned by a */
  function eraser(c, x, y, w, h, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = RUBD; c.fillRect(-w / 2, -h / 2, w, h);
    c.fillStyle = RUB; c.fillRect(-w / 2, -h / 2, w, h * 0.62);
    c.fillStyle = 'rgba(255,255,255,0.4)'; c.fillRect(-w / 2 + 3, -h / 2 + 3, w * 0.5, Math.max(1.5, h * 0.12));
    c.restore();
  }
  /* a pencil, its point at (x0,y0) and its end at (x1,y1), w thick; with a rubber on its end if rub */
  function pencil(c, x0, y0, x1, y1, w, rub) {
    var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    c.save(); c.translate(x0, y0); c.rotate(Math.atan2(dy, dx));
    var e = rub ? L - w * 1.7 : L;
    c.fillStyle = YEL; c.fillRect(w * 2.2, -w / 2, e - w * 2.2, w);
    c.fillStyle = YELL; c.fillRect(w * 2.2, -w / 2, e - w * 2.2, w * 0.34);
    c.fillStyle = WOOD; poly(c, [[w * 0.7, -w * 0.16], [w * 2.2, -w / 2], [w * 2.2, w / 2], [w * 0.7, w * 0.16]]); c.fill();
    c.fillStyle = LEAD; poly(c, [[0, 0], [w * 0.75, -w * 0.18], [w * 0.75, w * 0.18]]); c.fill();
    if (rub) {
      c.fillStyle = RUB; c.fillRect(e + w * 0.3, -w / 2, w * 1.4, w); c.fillStyle = RUBD; c.fillRect(e + w * 0.3, w * 0.12, w * 1.4, w * 0.38);
      c.fillStyle = '#b8bcc4'; c.fillRect(e - w * 0.6, -w / 2 - 0.6, w * 0.95, w + 1.2);
      nib(c, '#8a8e98', 0.8); sline(c, e - w * 0.3, -w / 2, e - w * 0.3, w / 2); sline(c, e + w * 0.05, -w / 2, e + w * 0.05, w / 2);
    }
    c.restore();
  }
  /* a pencil line, wavy, from x0 to x1 along y, drawn only from xs on */
  function scribble(c, x0, x1, y, xs) {
    var a = Math.max(x0, xs); if (a >= x1) return;
    nib(c, LEAD, 1.8); c.beginPath();
    for (var x = a; x <= x1; x += 2) { var yy = y + Math.sin((x - x0) * 0.22) * 4; if (x === a) c.moveTo(x, yy); else c.lineTo(x, yy); }
    c.stroke();
  }
  /* a ball, r round, dark brown, with a shine */
  function ball(c, x, y, r) {
    c.fillStyle = '#5a4a3e'; circ(c, x, y, r);
    c.fillStyle = '#7a6656'; circ(c, x - r * 0.18, y - r * 0.18, r * 0.72);
    c.fillStyle = 'rgba(255,255,255,0.45)'; ell(c, x - r * 0.38, y - r * 0.42, r * 0.26, r * 0.16, -0.6);
  }
  /* a sheet, w by h, its top left at (x,y), with a soft shadow */
  function sheet(c, x, y, w, h, col) {
    c.fillStyle = 'rgba(40,40,30,0.18)'; c.fillRect(x + 3, y + 3, w, h);
    c.fillStyle = col || PAGE; c.fillRect(x, y, w, h);
  }
  /* a wooden frame holding a fine wire mesh, its top left at (x,y), w by h */
  function mesh(c, x, y, w, h) {
    nib(c, 'rgba(70,80,96,0.55)', 0.8);
    for (var i = 4; i < w; i += 4) sline(c, x + i, y, x + i, y + h);
    for (var j = 4; j < h; j += 4) sline(c, x, y + j, x + w, y + j);
    nib(c, '#9a6a3a', 4); c.strokeRect(x, y, w, h);
  }
  /* a papyrus plant: a tall green stem from (x,y), h tall, with a spray of thin leaves on top */
  function papyrusPlant(c, x, y, h, lean) {
    var tx = x + (lean || 0) * h, ty = y - h;
    nib(c, '#4a7a34', 3); sline(c, x, y, tx, ty);
    nib(c, '#7aa84a', 1.2);
    for (var i = 0; i < 13; i++) { var a = -Math.PI / 2 + (i / 12 - 0.5) * 2.6; sline(c, tx, ty, tx + Math.cos(a) * 18, ty + Math.sin(a) * 16 + 4); }
  }
  /* a bamboo stem standing on (x,y), h tall and w across, with a joint every gap px; pointed at the top if shoot */
  function culm(c, x, y, h, w, gap, shoot) {
    if (h <= 0.5) return;
    gap = gap || 18;
    var top = shoot ? Math.min(h, w * 1.6) : 0, body = h - top;
    c.fillStyle = BAMD; c.fillRect(x - w / 2, y - body, w, body);
    c.fillStyle = BAM; c.fillRect(x - w / 2, y - body, w * 0.62, body);
    c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(x - w / 2 + w * 0.15, y - body, Math.max(1, w * 0.14), body);
    c.fillStyle = BAMD; for (var k = gap; k < body - 2; k += gap) c.fillRect(x - w / 2 - 1, y - k - 1.5, w + 2, 3);
    if (shoot) { c.fillStyle = BAML; poly(c, [[x - w / 2, y - body], [x + w / 2, y - body], [x + w * 0.08, y - h]]); c.fill(); }
  }
  /* a narrow bamboo leaf from (x,y), L long, pointing at angle a */
  function leaf(c, x, y, a, L) {
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = LEAF; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(L * 0.45, -L * 0.17, L, 0); c.quadraticCurveTo(L * 0.45, L * 0.12, 0, 0); c.fill();
    c.restore();
  }
  function sun(c, x, y, r) { c.fillStyle = 'rgba(255,236,150,0.45)'; circ(c, x, y, r * 1.6); c.fillStyle = '#ffe070'; circ(c, x, y, r); }
  /* ---------- the pictures on the left, painted once ---------- */
  function grass(c, y, col) { c.fillStyle = col || '#7aa84a'; c.fillRect(18, y, 184, 302 - y); c.fillStyle = 'rgba(255,255,255,0.12)'; for (var i = 0; i < 9; i++) ell(c, 26 + i * 21, y + 8 + (i % 3) * 12, 7, 2); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'ninth') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e6f2f8');
      grass(c, 250, '#a8a060');
      oak(c, 100, 252, 0.95, 72);
      slab(c, 160, 252, 46); slab(c, 172, 238, 38);
      box(c, '9 years', 152, 92, 84);
      tag(c, 'every nine years', 110, 282);
    } else if (id === 'portugal') {
      backdrop(c, 18, 54, 184, 248, '#f4ecd8', '#ece0c4');
      /* the world's cork as a round chart: half of it from one country */
      c.fillStyle = '#d8d0c0'; circ(c, 110, 160, 66);
      c.fillStyle = CORK; c.beginPath(); c.moveTo(110, 160); c.arc(110, 160, 66, -Math.PI / 2, Math.PI / 2); c.closePath(); c.fill();
      c.fillStyle = 'rgba(110,70,36,0.55)'; for (var i = 0; i < 14; i++) ell(c, 120 + (i * 37) % 48, 108 + (i * 53) % 104, 1.6, 1.1);
      nib(c, '#ffffff', 3); sline(c, 110, 94, 110, 226);
      box(c, 'half', 72, 160, 60);
      tag(c, 'half from Portugal', 110, 282);
    } else if (id === 'shuttle') {
      backdrop(c, 18, 54, 184, 248, '#7ab868', '#5a9a4a');
      /* the court's white lines, and the net behind */
      nib(c, 'rgba(255,255,255,0.8)', 3); sline(c, 18, 250, 202, 250); sline(c, 60, 250, 40, 302); sline(c, 160, 250, 180, 302);
      c.fillStyle = 'rgba(40,40,40,0.35)'; c.fillRect(18, 104, 184, 40);
      nib(c, 'rgba(255,255,255,0.35)', 1); for (var nx = 22; nx < 202; nx += 8) sline(c, nx, 104, nx, 144); for (var ny = 108; ny < 144; ny += 8) sline(c, 18, ny, 202, ny);
      c.fillStyle = '#f4f4f0'; c.fillRect(18, 100, 184, 5);
      shuttle(c, 110, 248, 1.7);
      tag(c, 'in a shuttlecock', 110, 282);
    } else if (id === 'wipe1770') {
      backdrop(c, 18, 54, 184, 248, '#d8c8a8', '#c8b490');
      sheet(c, 36, 100, 148, 150, '#f8f4e4');
      nib(c, 'rgba(120,150,200,0.35)', 1); for (var ly = 122; ly < 246; ly += 16) sline(c, 40, ly, 180, ly);
      scribble(c, 48, 170, 168, 112);
      c.fillStyle = 'rgba(120,120,130,0.55)'; ell(c, 104, 182, 2, 1.4); ell(c, 96, 178, 1.6, 1.2); ell(c, 88, 184, 1.4, 1);
      eraser(c, 104, 166, 34, 18, -0.15);
      box(c, '1770', 110, 80, 70);
      tag(c, 'wiping out pencil', 110, 282);
    } else if (id === 'balls') {
      backdrop(c, 18, 54, 184, 248, '#f0d8a0', '#e8c078');
      c.fillStyle = '#c89a5a'; c.fillRect(18, 240, 184, 62);
      /* a ball bouncing along: its path in dashes */
      nib(c, 'rgba(90,70,50,0.5)', 2); c.setLineDash([5, 6]);
      c.beginPath(); c.moveTo(36, 160); c.quadraticCurveTo(66, 100, 94, 236); c.quadraticCurveTo(122, 150, 150, 236); c.stroke(); c.setLineDash([]);
      c.fillStyle = 'rgba(60,40,20,0.25)'; ell(c, 94, 241, 14, 3.5); ell(c, 168, 241, 16, 4);
      ball(c, 168, 222, 17);
      box(c, '1600 BC', 110, 82, 96);
      tag(c, 'balls in 1600 BC', 110, 282);
    } else if (id === 'lipman') {
      backdrop(c, 18, 54, 184, 248, '#d0dcec', '#e8eef6');
      pencil(c, 40, 236, 172, 112, 16, true);
      box(c, '1858', 72, 96, 70);
      tag(c, 'on a pencil\u2019s end', 110, 282);
    } else if (id === 'cailun') {
      backdrop(c, 18, 54, 184, 248, '#e8dcc0', '#d8c8a0');
      /* tree bark, rags and a piece of net, and the new sheet they make */
      c.fillStyle = BARK; poly(c, [[30, 236], [70, 228], [74, 244], [34, 250]]); c.fill();
      nib(c, BARKD, 1.4); sline(c, 38, 236, 68, 231); sline(c, 40, 243, 70, 238);
      c.fillStyle = '#b8a0c8'; poly(c, [[80, 246], [104, 232], [124, 240], [112, 254], [88, 256]]); c.fill();
      c.fillStyle = '#9ab8c8'; poly(c, [[128, 250], [146, 236], [168, 246], [150, 258]]); c.fill();
      nib(c, '#5a5a5a', 1); for (var k = 0; k < 6; k++) { sline(c, 150 + k * 7, 222, 172 + k * 4, 252); sline(c, 148, 228 + k * 5, 194, 226 + k * 5); }
      nib(c, 'rgba(90,70,50,0.6)', 2.4); sline(c, 110, 214, 110, 196); c.beginPath(); c.moveTo(104, 202); c.lineTo(110, 194); c.lineTo(116, 202); c.stroke();
      sheet(c, 66, 124, 88, 64, '#f6f0dc');
      c.fillStyle = 'rgba(180,160,120,0.25)'; for (var m = 0; m < 12; m++) ell(c, 74 + (m * 29) % 72, 130 + (m * 17) % 52, 4, 1.2, m);
      box(c, 'AD 105', 110, 84, 84);
      tag(c, 'a new way in AD 105', 110, 282);
    } else if (id === 'papyrus') {
      backdrop(c, 18, 54, 184, 248, '#f0dca0', '#e8c880');
      c.fillStyle = '#6a9ac0'; c.fillRect(18, 236, 184, 66);
      papyrusPlant(c, 40, 244, 120, -0.05); papyrusPlant(c, 62, 246, 150, 0.03); papyrusPlant(c, 86, 248, 104, 0.08);
      /* a sheet with lines of little marks on it */
      sheet(c, 112, 120, 74, 96, '#e8d8a8');
      nib(c, 'rgba(160,130,80,0.45)', 1); for (var p = 0; p < 7; p++) sline(c, 112, 124 + p * 14, 186, 124 + p * 14);
      nib(c, '#4a4030', 1.6); for (var r = 0; r < 5; r++) for (var q = 0; q < 6; q++) { var mx = 120 + q * 10, my = 136 + r * 16; if ((r + q) % 3) circ(c, mx, my, 1.4); else sline(c, mx - 3, my, mx + 3, my); }
      tag(c, 'named after papyrus', 110, 282);
    } else if (id === 'mesh') {
      backdrop(c, 18, 54, 184, 248, '#c8d8e4', '#e0e8ee');
      /* a tub of water with fibres in it, and a mesh frame lifted out, a new sheet on it */
      c.fillStyle = '#8a6a4a'; c.fillRect(26, 206, 168, 72); c.fillStyle = WATER; c.fillRect(32, 206, 156, 18); c.fillStyle = 'rgba(255,255,255,0.35)'; for (var w = 0; w < 9; w++) ell(c, 44 + w * 17, 214, 5, 1.4);
      c.fillStyle = '#ece6d6'; c.fillRect(48, 110, 124, 70);
      mesh(c, 46, 108, 128, 74);
      c.fillStyle = 'rgba(236,230,214,0.75)'; c.fillRect(50, 112, 120, 66);
      c.fillStyle = 'rgba(90,150,210,0.8)'; for (var d = 0; d < 7; d++) ell(c, 60 + d * 17, 192 + (d % 3) * 5, 1.6, 2.6);
      tag(c, 'dried on a mesh', 110, 282);
    } else if (id === 'day91') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e6f2f8');
      grass(c, 252, '#7aa84a');
      sun(c, 178, 78, 12);
      culm(c, 80, 254, 172, 14, 22, true);
      leaf(c, 80, 150, -0.5, 30); leaf(c, 80, 128, 0.4 + Math.PI, 28);
      /* a tall measuring stick beside it */
      c.fillStyle = '#f4e8c8'; c.fillRect(122, 92, 16, 160); nib(c, '#6a5a40', 1.4); for (var t2 = 0; t2 <= 10; t2++) sline(c, 122, 252 - t2 * 16, t2 % 5 ? 129 : 136, 252 - t2 * 16);
      box(c, '91 cm', 164, 124, 72);
      tag(c, '91 cm in a day', 110, 282);
    } else if (id === 'scaffold') {
      backdrop(c, 18, 54, 184, 248, '#a8c8e4', '#d8e6f0');
      /* a tall building going up, with a frame of tall stems tied round it */
      c.fillStyle = '#b8bcc4'; c.fillRect(64, 70, 92, 232);
      c.fillStyle = '#7a8aa0'; for (var fy = 80; fy < 296; fy += 18) for (var fx = 72; fx < 152; fx += 18) c.fillRect(fx, fy, 10, 10);
      nib(c, POLE, 3); for (var sx = 52; sx <= 168; sx += 19) sline(c, sx, 66, sx, 302);
      nib(c, POLED, 2.4); for (var sy = 84; sy < 302; sy += 26) sline(c, 48, sy, 172, sy);
      nib(c, 'rgba(120,96,60,0.7)', 2); for (var dx2 = 52; dx2 < 130; dx2 += 38) sline(c, dx2, 292, dx2 + 38, 214);
      tag(c, 'up skyscrapers', 110, 282);
    } else if (id === 'bloom') {
      backdrop(c, 18, 54, 184, 248, '#c8e0c0', '#e8f2e0');
      grass(c, 256, '#6a9a44');
      culm(c, 58, 258, 190, 11, 24, false); culm(c, 96, 258, 168, 10, 22, false); culm(c, 150, 258, 200, 12, 25, false);
      leaf(c, 58, 120, -0.6, 28); leaf(c, 96, 140, Math.PI + 0.5, 26); leaf(c, 150, 110, -0.4, 30); leaf(c, 150, 150, Math.PI + 0.6, 26);
      /* little pale flower spikes, hanging from the stems */
      for (var b = 0; b < 9; b++) {
        var bx = 50 + (b * 31) % 112, by = 160 + (b * 23) % 60;
        nib(c, '#a8a050', 1.2); sline(c, bx, by, bx + 4, by + 12);
        c.fillStyle = '#e8d890'; ell(c, bx + 3, by + 8, 2.6, 5, 0.3); ell(c, bx + 6, by + 14, 2.2, 4, 0.3);
      }
      box(c, '65 years', 110, 82, 96);
      tag(c, 'rare flowers', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#3a3e2a';
  var IX = { cor: 238, rub: 284, pap: 330, bam: 376 }, IY = 86;
  var WX = { cor: 222, rub: 310, pap: 222, bam: 310 }, WY = { cor: 140, rub: 140, pap: 206, bam: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  function swell(t) { var s = beat(t); return s < 0.8 ? s / 0.8 : 1; }
  /* where the cork's middle sits, below the window's top, f of the way through its go: it drops in, dips and bobs up to float */
  function corkY(f) {
    f = clamp(+f || 0, 0, 1);
    if (f < 0.25) { var a = f / 0.25; return 8 + a * a * 25; }
    var g = (f - 0.25) / 0.75;
    return 33 + 11 * Math.sin(g * Math.PI * 3) * Math.exp(-3 * g);
  }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? swell(t) : 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'cor') {
      /* a cork drops into water and bobs up to float */
      backdrop(c, x, y, WW, WH, '#c8e0f0', '#e8f2f8');
      var cy = lit ? corkY(f) : 33;
      c.fillStyle = WATERD; c.fillRect(x, y + 40, WW, 22);
      cork(c, x + 42, y + cy, 16, 18);
      c.fillStyle = 'rgba(90,154,208,0.62)'; c.fillRect(x, y + 40, WW, 22);
      c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(x, y + 39, WW, 2);
      if (lit && f > 0.25 && f < 0.75) { var r = (f - 0.25) * 60; nib(c, 'rgba(255,255,255,' + (0.8 - (f - 0.25) * 1.5).toFixed(2) + ')', 1.4); c.beginPath(); c.ellipse(x + 42, y + 41, 8 + r, 2 + r * 0.15, 0, 0, TAU); c.stroke(); }
    } else if (k === 'rub') {
      /* a rubber rubs out a pencil line */
      backdrop(c, x, y, WW, WH, '#d8c8a8', '#c8b490');
      sheet(c, x + 6, y + 8, 72, 46, '#f8f4e4');
      var ex = x + 10 + f * 62;
      scribble(c, x + 12, x + 72, y + 32, lit ? ex + 6 : x);
      if (lit && f > 0.05) { c.fillStyle = 'rgba(120,120,130,0.55)'; for (var i = 0; i < 4; i++) ell(c, ex - 8 - i * 9, y + 40 + (i % 2) * 3, 1.4, 1); }
      eraser(c, ex, y + 30 + Math.sin(f * 40) * 2, 16, 10, -0.12);
    } else if (k === 'pap') {
      /* a wire mesh lifts out of a tub of water, with a new sheet on it */
      backdrop(c, x, y, WW, WH, '#c8d8e4', '#e0e8ee');
      var up = ease(clamp(f / 0.45, 0, 1)), my = y + 46 - up * 30, dry = clamp((f - 0.45) / 0.5, 0, 1);
      c.fillStyle = '#8a6a4a'; c.fillRect(x + 4, y + 42, 76, 20);
      c.fillStyle = WATER; c.fillRect(x + 7, y + 42, 70, 8);
      c.fillStyle = 'rgb(' + Math.round(196 + 40 * dry) + ',' + Math.round(206 + 26 * dry) + ',' + Math.round(214 + 2 * dry) + ')'; c.fillRect(x + 14, my + 2, 56, 18);
      mesh(c, x + 12, my, 60, 22);
      c.fillStyle = 'rgba(236,230,214,' + (0.3 + 0.6 * dry).toFixed(2) + ')'; c.fillRect(x + 14, my + 2, 56, 18);
      if (lit && f > 0.4 && f < 0.95) { c.fillStyle = 'rgba(60,120,190,0.85)'; for (var d = 0; d < 5; d++) { var dy = ((f * 90 + d * 9) % 14); ell(c, x + 20 + d * 11, my + 26 + dy, 1.2, 2); } }
      c.fillStyle = 'rgba(90,154,208,0.55)'; c.fillRect(x + 7, y + 44, 70, 6);
    } else {
      /* a bamboo shoot grows tall while the sun crosses the sky */
      backdrop(c, x, y, WW, WH, '#a8d0ec', '#e6f2f8');
      var sx = x + 8 + f * 68, sy = y + 22 - Math.sin(f * Math.PI) * 14;
      sun(c, sx, sy, 5);
      c.fillStyle = '#7aa84a'; c.fillRect(x, y + 54, WW, 8);
      var h = 6 + 44 * f;
      culm(c, x + 46, y + 55, h, 6, 9, true);
      if (h > 30) { leaf(c, x + 46, y + 55 - h + 14, -0.5, 12); leaf(c, x + 46, y + 55 - h + 20, Math.PI + 0.45, 11); }
      culm(c, x + 22, y + 55, 34, 6, 10, false); leaf(c, x + 22, y + 26, -0.6, 11);
    }
    c.restore();
  }
  var SAY = { cor: 'bobbing up to float', rub: 'pencil rubbed out', pap: 'a sheet on a mesh', bam: 'a shoot growing tall' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-plantmaterials', BG, 0.6, function (e2) {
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

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.fillStyle = k === 'cor' ? '#c8e0f0' : k === 'rub' ? '#e8dcc0' : k === 'pap' ? '#b8c8d4' : '#a8d0ec'; c.fillRect(x - 15, y - 15, 30, 30);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'cor') cork(c, x, y, 16, 18);
    else if (k === 'rub') eraser(c, x, y + 1, 22, 13, -0.25);
    else if (k === 'pap') { sheet(c, x - 9, y - 12, 18, 23); nib(c, 'rgba(120,150,200,0.6)', 1); for (var i = 0; i < 4; i++) sline(c, x - 6, y - 6 + i * 5, x + 7, y - 6 + i * 5); }
    else { c.fillStyle = '#7aa84a'; c.fillRect(x - 15, y + 11, 30, 4); culm(c, x - 2, y + 15, 30, 7, 9, false); leaf(c, x - 2, y - 4, -0.5, 12); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which material is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.PlantMaterials = GG.dr.kit('plantmaterials', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.swell = swell; SET.corkY = corkY;
  GG.pickTable(SET, {
    key: 'plantmaterials', pre: 'vm', per: PER_DAY, order: order, qs: QS, facts: GG.PLANTMATERIALS_FACTS, next: 'nextCard',
    intro: 'Cork, rubber, paper and bamboo are four useful materials that come from plants.',
    q: 'Which material is it?',
    run: 'Off to find out\u2026', more: 'And a question about materials from plants:',
    at: 'the plant materials board'
  });
  GG.tableBase(SET, { label: ['PLANT MATERIALS', 'plant materials board'], prompt: ['Tap to look at plant materials', 'Tap to look at today\u2019s material cards'], spot: [333, 1180, 300, 14, true, 2], key: 'plantmaterials', pre: 'vm', hint: 'Near here there is a plant materials board. Is each card about cork, rubber, paper or bamboo?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a bamboo stem and a cork. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#a8d0ec'; c.fillRect(-15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      culm(c, -6, -19, 26, 5, 8, false);
      cork(c, 7, -25, 9, 10);
    }], draw: ['vm-stage', GG.dr.scene(SET, 'screen-plantmaterials', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
