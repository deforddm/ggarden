/* Guin's Garden - v1.404: Magnetite, fluorite, ulexite or tourmaline?

   A mineral powers board, four minerals that do surprising things: on the
   left of the card, a picture of something about one of them: magnetite
   (the most magnetic of all the minerals found naturally on Earth; pieces
   of it that are magnets themselves are called lodestones, and lodestones,
   hung so they could turn, were the first magnetic compasses; in Middle
   English lodestone meant leading stone; the leading idea is that the
   strong magnetic fields round lightning bolts turn them into magnets),
   fluorite (calcium fluoride, called the most colourful mineral in the
   world; George Gabriel Stokes named fluorescence after it in 1852, and
   under ultraviolet light it most often glows blue; the banded purple and
   blue Blue John comes from caves in Derbyshire), ulexite (its natural
   fibres act like optical fibres, so a piece cut flat across them shows a
   picture of whatever lies under it, and it is sometimes called TV rock;
   it often forms small, rounded masses like cotton balls; it is mined
   mostly at the Borax mine in Boron, California) or tourmaline (the only
   common mineral whose crystals have three sides; heat it or cool it, and
   it becomes electrically charged, so Linnaeus called it the electric
   stone in 1747; one crystal is often two colours or more); on the right,
   four little windows, where the card's one lights up in gold and comes
   to life: little iron clips slide over to a black lodestone and hold on,
   a lamp of ultraviolet light comes on and a fluorite crystal glows blue,
   a white block of ulexite slides over a star and the star shows on top,
   and a tourmaline crystal warms in the sun and tiny scraps of paper jump
   up to it. Each day three cards come up, one at a time, out of twelve,
   and she says which it is. The rock boards have hardness, minerals and
   gems, but none on minerals with surprising powers.
   Checked (December 2026):
   - Wikipedia, Magnetite: one of the oxides of iron and one of the main
     iron ores; black or brownish-black with a metallic lustre; the most
     magnetic of all the naturally occurring minerals on Earth; sometimes
     found in large quantities in beach sand.
   - Wikipedia, Lodestone: lodestones are naturally magnetised pieces of
     magnetite, one of only a very few minerals found naturally magnetised;
     they can attract iron; pieces of lodestone, suspended so they could
     turn, were the first magnetic compasses; the ancient Greeks credited
     Thales of Miletus with discovering lodestone's attraction to iron and
     to other lodestones; in Middle English the name meant course stone or
     leading stone, from lode, journey or way; the leading theory is that
     lodestones are magnetised by the strong magnetic fields round
     lightning bolts, as the Earth's own field is too weak.
   - Wikipedia, Fluorite: the mineral form of calcium fluoride; described
     as the most colourful mineral in the world, often purple, blue, green,
     yellow or colourless; its name comes from the Latin fluere, to flow;
     George Gabriel Stokes named the phenomenon of fluorescence from
     fluorite in 1852; the light it gives out under ultraviolet is most
     often blue, but red, purple, yellow, green and white also occur;
     Derbyshire Blue John, a purple-blue fluorite, comes from several mines
     or caves in Derbyshire, and only a few hundred kilograms are mined each
     year; it usually forms cubes; it is used to make apochromatic lenses,
     in particular for cameras.
   - Wikipedia, Ulexite: named for the German chemist Georg Ludwig Ulex
     (1811-1883), who first discovered it, and a valid mineral since 1840;
     sometimes called TV rock or TV stone; its natural fibres act as optical
     fibres, and a piece cut with flat faces across the fibres displays an
     image of whatever surface is next to its other side, in all its
     colours; it commonly forms small, rounded masses resembling cotton
     balls; colourless to white; Mohs hardness 2.5; found in California,
     Nevada, Chile and Kazakhstan, and mined mostly at the Borax mine in
     Boron, California; used to make boron, for fibreglass and borosilicate
     glass.
   - Wikipedia, Tourmaline: a crystalline silicate mineral group with
     boron; in a wide variety of colours, from black and brown to green,
     blue and pink, and bi-coloured and multicoloured crystals are common;
     known by its three-sided prisms, as no other common mineral has three
     sides; Mohs hardness 7 to 7.5; mined chiefly in Brazil and many parts
     of Africa; its name comes from the Sinhalese toramalli.
   - Wikipedia, Pyroelectricity: the ability of some materials to make a
     temporary voltage when they are heated or cooled; in 1717 Louis Lemery
     saw scraps of non-conducting material drawn to tourmaline, then pushed
     away once they touched it; in 1747 Linnaeus first linked the effect to
     electricity, calling tourmaline the electric stone; David Brewster
     gave the effect its name in 1824.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.mineralpowers = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(46,44,60,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9975;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'mag', name: 'Magnetite', short: 'Magnetite', secret: 'Pulls on iron' },
    { id: 'flu', name: 'Fluorite', short: 'Fluorite', secret: 'Glows under UV light' },
    { id: 'ule', name: 'Ulexite', short: 'Ulexite', secret: 'Shows what is below' },
    { id: 'tou', name: 'Tourmaline', short: 'Tourmaline', secret: 'Charged when warm' }
  ];
  var CARDS = [
    { id: 'compass', k: 'mag', name: 'The first compasses', ask: 'Pieces of it that were magnets, hung so they could turn, were the first magnetic compasses.',
      says: 'Magnetite! Pieces of it that are magnets are called lodestones.' },
    { id: 'leading', k: 'mag', name: 'A leading stone', ask: 'Lodestone, the name for pieces of it that are magnets, meant leading stone in Middle English.',
      says: 'Magnetite! Lode was an old word for a journey or a way.' },
    { id: 'lightning', k: 'mag', name: 'Made by lightning', ask: 'Scientists think the strong magnetism round a lightning bolt turns pieces of it into magnets.',
      says: 'Magnetite! The Earth\u2019s own magnetism is too weak to do it.' },
    { id: 'glowname', k: 'flu', name: 'A glow named for it', ask: 'In 1852 George Gabriel Stokes named fluorescence, a kind of glowing, after this mineral.',
      says: 'Fluorite! Under ultraviolet light, it most often glows blue.' },
    { id: 'bluejohn', k: 'flu', name: 'Blue John', ask: 'A purple and blue kind of it, called Blue John, comes from caves in Derbyshire, in England.',
      says: 'Fluorite! Only a little Blue John is dug out each year now.' },
    { id: 'colourful', k: 'flu', name: 'The most colourful', ask: 'It has been called the most colourful mineral in the world: purple, blue, green, yellow or clear.',
      says: 'Fluorite! It is made of calcium and fluorine.' },
    { id: 'tvrock', k: 'ule', name: 'TV rock', ask: 'It is sometimes called TV rock, as a picture seems to appear on its top.',
      says: 'Ulexite! Its fibres carry light from one side to the other.' },
    { id: 'lumps', k: 'ule', name: 'Soft white lumps', ask: 'It often forms small, rounded white lumps that look like balls of cotton.',
      says: 'Ulexite! It is soft, only 2.5 on the Mohs scale.' },
    { id: 'boron', k: 'ule', name: 'Mined in Boron', ask: 'Most of it is dug from a mine at a town called Boron, in California.',
      says: 'Ulexite! It is used to make boron, for fibreglass and strong glass.' },
    { id: 'threeside', k: 'tou', name: 'Three-sided crystals', ask: 'Its long crystals have three sides, which no other common mineral has.',
      says: 'Tourmaline! Its crystals are often lined along their length.' },
    { id: 'electric', k: 'tou', name: 'The electric stone', ask: 'In 1747 Linnaeus called it the electric stone, as tiny scraps jump to it when it is warmed.',
      says: 'Tourmaline! Warming or cooling it makes it electrically charged.' },
    { id: 'twocolour', k: 'tou', name: 'Two colours in one', ask: 'One crystal of it is often two colours or more, such as pink and green.',
      says: 'Tourmaline! It can be black, brown, green, blue or pink.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'compassq', q: 'What were the first magnetic compasses made from?',
      opts: ['Pieces of lodestone', 'Blocks of ulexite', 'Fluorite cubes'], right: 0,
      why: 'Lodestones, pieces of magnetite that are magnets, hung so they could turn, were the first magnetic compasses.' },
    { id: 'lodeq', q: 'What did lodestone mean in Middle English?',
      opts: ['Leading stone', 'Heavy stone', 'Shining stone'], right: 0,
      why: 'Lodestone meant leading stone, as lode was an old word for a journey or a way.' },
    { id: 'glowq', q: 'Which kind of glowing was named after fluorite?',
      opts: ['Fluorescence', 'Lightning', 'Starlight'], right: 0,
      why: 'In 1852 George Gabriel Stokes named fluorescence after fluorite.' },
    { id: 'flowq', q: 'The name fluorite comes from the Latin fluere. What does fluere mean?',
      opts: ['To flow', 'To glow', 'To grow'], right: 0,
      why: 'Fluere is Latin for to flow, and fluorite was named from it.' },
    { id: 'tvq', q: 'Why is ulexite sometimes called TV rock?',
      opts: ['Its fibres carry a picture through it', 'It was first found inside an old television set', 'It hums'], right: 0,
      why: 'The fibres in ulexite carry light like optical fibres, so a picture under it shows on its top.' },
    { id: 'boronq', q: 'Where is most ulexite dug up?',
      opts: ['Boron, in California', 'Derbyshire, in England', 'Brazil and Africa'], right: 0,
      why: 'Most ulexite comes from a mine at Boron, in California.' },
    { id: 'sidesq', q: 'How many sides do the long crystals of tourmaline have?',
      opts: ['Three', 'Five', 'Seven'], right: 0,
      why: 'Tourmaline crystals have three sides, which no other common mineral has.' },
    { id: 'elecq', q: 'What did Linnaeus call tourmaline in 1747?',
      opts: ['The electric stone', 'The leading stone', 'The sky stone'], right: 0,
      why: 'Linnaeus called tourmaline the electric stone, as warming it makes it electrically charged.' }
  ];
  GG.MINERALPOWERS_FACTS = [
    'Magnetite is the most magnetic of all the minerals found naturally on Earth.',
    'Magnetite is black or brownish-black, with a metallic shine, and it is one of the main ores of iron.',
    'Lodestone is one of only a very few minerals that are found already magnetised.',
    'The ancient Greeks said that Thales of Miletus found out that lodestone pulls on iron, and on other lodestones.',
    'Fluorite is made of calcium and fluorine. Scientists call it calcium fluoride.',
    'Under ultraviolet light, fluorite most often glows blue, but it can glow red, purple, yellow, green or white.',
    'Clear fluorite is used to make very good lenses, especially for cameras.',
    'Ulexite is named after Georg Ludwig Ulex, the German chemist who first found it.',
    'A piece of ulexite cut flat across its fibres shows a picture of whatever is under it, in all its colours.',
    'Tourmaline is mined mostly in Brazil and in many parts of Africa.',
    'The name tourmaline comes from toramalli, a word in Sinhalese.',
    'In 1824 David Brewster gave the name pyroelectricity to the way tourmaline becomes charged when warmed or cooled.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var MAG = '#2a2a30', MAGL = '#6a6a78', FLU = '#8a5ac8', FLUL = '#b89ae8', FLUD = '#5a3a8a', GLOW = '#6ad0ff', ULE = '#f2f0ea', ULED = '#d4d0c4', PINK = '#e86a9a', PINKL = '#f4a8c4', GREEN = '#3a9a6a', GREENL = '#7ac89a', IRON = '#9aa4b0';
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
  function poly(c, pts) { c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); }
  /* a black lump of lodestone, s across, with a metal shine */
  function lodestone(c, x, y, s) {
    var k = s / 2;
    c.fillStyle = MAG; poly(c, [[x - k, y + k * 0.3], [x - k * 0.7, y - k * 0.5], [x - k * 0.1, y - k * 0.75], [x + k * 0.6, y - k * 0.55], [x + k, y + k * 0.1], [x + k * 0.6, y + k * 0.6], [x - k * 0.5, y + k * 0.62]]); c.fill();
    c.fillStyle = '#44444e'; poly(c, [[x - k * 0.7, y - k * 0.5], [x - k * 0.1, y - k * 0.75], [x + k * 0.6, y - k * 0.55], [x + k * 0.1, y - k * 0.1], [x - k * 0.4, y - k * 0.05]]); c.fill();
    c.fillStyle = MAGL; poly(c, [[x - k * 0.25, y - k * 0.6], [x + k * 0.3, y - k * 0.5], [x + k * 0.05, y - k * 0.3]]); c.fill();
  }
  /* a little iron clip, l long, turned by a */
  function clip(c, x, y, l, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    nib(c, IRON, Math.max(1.2, l * 0.11)); c.beginPath();
    c.moveTo(-l * 0.18, l * 0.06); c.lineTo(l * 0.34, l * 0.06); c.arc(l * 0.34, -l * 0.05, l * 0.11, Math.PI / 2, -Math.PI / 2, true);
    c.lineTo(-l * 0.4, -l * 0.16); c.arc(-l * 0.4, 0, l * 0.16, -Math.PI / 2, Math.PI / 2, true); c.lineTo(l * 0.44, l * 0.16);
    c.stroke(); c.restore();
  }
  /* a cube of fluorite, s across, seen from a little above */
  function cube(c, x, y, s, top, side, front) {
    var h = s / 2, d = s * 0.3;
    c.fillStyle = front; c.fillRect(x - h, y - h + d, s, s - d);
    c.fillStyle = top; poly(c, [[x - h, y - h + d], [x - h + d, y - h], [x + h + d, y - h], [x + h, y - h + d]]); c.fill();
    c.fillStyle = side; poly(c, [[x + h, y - h + d], [x + h + d, y - h], [x + h + d, y + h - d], [x + h, y + h]]); c.fill();
  }
  /* a long tourmaline crystal from (x,y) to the right, L long and w tall, its colour changing from c0 to c1 at f of the way */
  function prism(c, x, y, L, w, c0, c1, f, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    var cut = L * (f == null ? 1 : f);
    c.fillStyle = c0; c.fillRect(0, -w / 2, cut, w);
    if (cut < L) { c.fillStyle = c1; c.fillRect(cut, -w / 2, L - cut, w); }
    c.fillStyle = 'rgba(255,255,255,0.28)'; c.fillRect(0, -w / 2, L, w * 0.36);
    c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(0, w * 0.12, L, w * 0.38);
    nib(c, 'rgba(255,255,255,0.35)', 1); sline(c, 2, -w * 0.18, L - 2, -w * 0.18); sline(c, 2, w * 0.3, L - 2, w * 0.3);
    /* its end, a little triangle */
    c.fillStyle = (cut < L ? c1 : c0); poly(c, [[L, -w / 2], [L + w * 0.42, -w * 0.05], [L, w / 2]]); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.3)'; poly(c, [[L, -w / 2], [L + w * 0.42, -w * 0.05], [L, -w * 0.12]]); c.fill();
    c.restore();
  }
  /* a white block of ulexite, its fibres running up and down */
  function ulexBlock(c, x, y, w, h, clear) {
    c.fillStyle = clear ? 'rgba(242,240,234,0.92)' : ULE; c.fillRect(x, y, w, h);
    nib(c, 'rgba(196,192,180,0.4)', 1); for (var i = 4; i < w - 2; i += 6) sline(c, x + i, y + 3, x + i, y + h - 4);
    c.fillStyle = ULED; c.fillRect(x, y + h - 3, w, 3);
  }
  function star(c, x, y, r, col) {
    c.fillStyle = col; c.beginPath();
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.45 : r; if (i) c.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); else c.moveTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); }
    c.closePath(); c.fill();
  }
  /* a soft glow round (x,y), r across */
  function halo(c, x, y, r, rgb, a) {
    var g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(' + rgb + ',' + a + ')'); g.addColorStop(1, 'rgba(' + rgb + ',0)');
    c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function hills(c) {
    backdrop(c, 18, 54, 184, 248, '#bfe0f0', '#e8f2e0');
    c.fillStyle = '#8ac06a'; ell(c, 60, 250, 120, 80); c.fillStyle = '#7ab05a'; ell(c, 180, 260, 110, 90);
  }
  function walker(c, x, y, h) {
    nib(c, '#3a5a8a', h * 0.13); sline(c, x, y - h * 0.62, x, y - h * 0.3); sline(c, x, y - h * 0.3, x - h * 0.13, y); sline(c, x, y - h * 0.3, x + h * 0.13, y);
    sline(c, x, y - h * 0.55, x - h * 0.16, y - h * 0.38);
    c.fillStyle = '#f2c8a0'; circ(c, x, y - h * 0.76, h * 0.12);
  }
  function scrap(c, x, y, s, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = '#ffffff'; c.fillRect(-s / 2, -s * 0.32, s, s * 0.64);
    c.strokeStyle = 'rgba(120,120,130,0.6)'; c.lineWidth = 0.8; c.strokeRect(-s / 2, -s * 0.32, s, s * 0.64);
    c.restore();
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'compass') {
      backdrop(c, 18, 54, 184, 248, '#efe4c8', '#d8c8a0');
      /* a lodestone hung on a thread from the top of a little three-legged stand, over a dial */
      nib(c, '#8a5a30', 7); sline(c, 112, 86, 54, 248); sline(c, 112, 86, 176, 248); nib(c, '#6a4220', 6); sline(c, 112, 86, 124, 236);
      c.fillStyle = '#6a4220'; circ(c, 112, 86, 6);
      nib(c, '#5a4a3a', 1.6); sline(c, 112, 90, 112, 146);
      c.fillStyle = '#f6eed8'; ell(c, 112, 226, 44, 13); nib(c, '#8a7a60', 2); c.beginPath(); c.ellipse(112, 226, 44, 13, 0, 0, TAU); c.stroke();
      c.fillStyle = '#c8402a'; poly(c, [[112, 216], [107, 226], [117, 226]]); c.fill(); c.fillStyle = '#5a5a66'; poly(c, [[112, 236], [107, 226], [117, 226]]); c.fill();
      lodestone(c, 112, 162, 46);
      words(c, 'N', 112, 196, 16, '#c8402a');
      tag(c, 'the first compasses', 110, 282);
    } else if (id === 'leading') {
      hills(c);
      /* a path over the hills to a house far away, and a traveller with a stone on a thread */
      nib(c, '#e8d8a8', 12); c.beginPath(); c.moveTo(60, 302); c.quadraticCurveTo(150, 250, 110, 200); c.quadraticCurveTo(80, 160, 150, 136); c.stroke();
      c.fillStyle = '#f2e6d0'; c.fillRect(150, 118, 22, 16); c.fillStyle = '#b8503a'; poly(c, [[146, 120], [161, 106], [176, 120]]); c.fill();
      walker(c, 64, 268, 56);
      nib(c, '#5a4a3a', 1.4); sline(c, 46, 238, 42, 250); lodestone(c, 42, 258, 16);
      tag(c, 'a leading stone', 110, 282);
    } else if (id === 'lightning') {
      backdrop(c, 18, 54, 184, 248, '#3a4058', '#5a6278');
      c.fillStyle = '#4a4e5e'; ell(c, 60, 66, 70, 24); ell(c, 150, 62, 80, 26);
      /* a bolt of lightning, and black stones on the rocky ground, with their new magnetism round them */
      c.fillStyle = '#fff4a0'; poly(c, [[118, 74], [96, 140], [112, 140], [92, 214], [134, 128], [116, 128], [134, 74]]); c.fill();
      c.fillStyle = '#7a6a58'; c.fillRect(18, 226, 184, 76); c.fillStyle = '#8a7a66'; ell(c, 60, 228, 50, 8); ell(c, 160, 230, 40, 7);
      [[66, 246, 24], [140, 252, 30], [100, 270, 18]].forEach(function (p) {
        nib(c, 'rgba(150,210,255,0.55)', 1.6); c.beginPath(); c.ellipse(p[0], p[1], p[2] * 0.9, p[2] * 0.5, 0, 0, TAU); c.stroke(); c.beginPath(); c.ellipse(p[0], p[1], p[2] * 1.3, p[2] * 0.75, 0, 0, TAU); c.stroke();
        lodestone(c, p[0], p[1], p[2]); });
      tag(c, 'made by lightning', 110, 282);
    } else if (id === 'glowname') {
      backdrop(c, 18, 54, 184, 248, '#1e1830', '#2e2444');
      halo(c, 110, 196, 80, '106,208,255', 0.5);
      cube(c, 92, 206, 40, '#7ad8ff', '#3a9ad0', '#5ac0f0'); cube(c, 130, 214, 32, '#8ae0ff', '#4aa8d8', '#6ac8f4'); cube(c, 112, 178, 28, '#9ae6ff', '#4aa8d8', '#6ad0f8');
      box(c, '1852', 110, 82, 70);
      tag(c, 'a glow named for it', 110, 282);
    } else if (id === 'bluejohn') {
      backdrop(c, 18, 54, 184, 248, '#3a3028', '#241e18');
      /* a polished slab of Blue John, in purple, blue and creamy bands */
      c.save(); c.beginPath(); c.ellipse(110, 168, 76, 88, 0, 0, TAU); c.clip();
      var B = ['#4a2a6a', '#e8dcc0', '#6a4a9a', '#3a4a8a', '#f0e4c4', '#5a3a7a', '#d8c088', '#3a2a5a', '#6a5aa8', '#e8dcc0', '#4a2a6a'];
      /* wavy bands, wider on one side, as the crystals grew */
      for (var i = B.length - 1; i >= 0; i--) { c.fillStyle = B[i]; c.beginPath(); for (var a = 0; a <= 36; a++) { var an = a / 36 * TAU, rr2 = 14 + i * 10 + 5 * Math.sin(an * 4 + i * 0.7) + 3 * Math.sin(an * 7 - i); var cx = 92 + i * 2.4, cy = 236 - i * 9; if (a) c.lineTo(cx + Math.cos(an) * rr2 * 1.25, cy + Math.sin(an) * rr2); else c.moveTo(cx + Math.cos(an) * rr2 * 1.25, cy + Math.sin(an) * rr2); } c.closePath(); c.fill(); }
      c.restore();
      nib(c, 'rgba(255,255,255,0.35)', 3); c.beginPath(); c.ellipse(110, 168, 76, 88, 0, Math.PI * 1.1, Math.PI * 1.45); c.stroke();
      tag(c, 'Blue John', 110, 282);
    } else if (id === 'colourful') {
      backdrop(c, 18, 54, 184, 248, '#f2ece0', '#d8d0c0');
      /* cubes of fluorite in five colours */
      cube(c, 62, 128, 40, FLUL, FLUD, FLU);
      cube(c, 146, 120, 36, '#8ac0f0', '#3a6aa8', '#5a90d0');
      cube(c, 104, 180, 44, '#8ad89a', '#3a8a4a', '#5ab06a');
      cube(c, 56, 236, 34, '#f8e070', '#c09020', '#e8c040');
      cube(c, 150, 234, 38, 'rgba(255,255,255,0.95)', 'rgba(190,200,210,0.9)', 'rgba(225,232,240,0.95)');
      tag(c, 'the most colourful', 110, 282);
    } else if (id === 'tvrock') {
      backdrop(c, 18, 54, 184, 248, '#d8e0e8', '#b8c4d0');
      /* a page with a star on it, and a block of ulexite on the page showing the star on its top */
      c.fillStyle = '#fffdf6'; poly(c, [[28, 250], [56, 150], [196, 150], [180, 250]]); c.fill();
      nib(c, '#c8c4b8', 2); for (var r = 0; r < 4; r++) sline(c, 56 - r * 5, 170 + r * 22, 100 - r * 5, 170 + r * 22);
      c.fillStyle = ULED; c.fillRect(110, 176, 66, 58);
      c.fillStyle = ULE; poly(c, [[110, 176], [126, 150], [192, 150], [176, 176]]); c.fill();
      nib(c, 'rgba(180,176,164,0.55)', 1); for (var f2 = 114; f2 < 176; f2 += 5) sline(c, f2, 178, f2, 232);
      c.save(); c.beginPath(); c.moveTo(110, 176); c.lineTo(126, 150); c.lineTo(192, 150); c.lineTo(176, 176); c.closePath(); c.clip();
      c.save(); c.translate(151, 163); c.scale(1, 0.45); star(c, 0, 0, 22, '#e84a5a'); c.restore(); c.restore();
      tag(c, 'TV rock', 110, 282);
    } else if (id === 'lumps') {
      backdrop(c, 18, 54, 184, 248, '#d8ecf6', '#f2e6cc');
      c.fillStyle = '#e8d8b0'; c.fillRect(18, 170, 184, 132);
      nib(c, 'rgba(180,160,120,0.5)', 1.4); [[40, 200, 30], [120, 190, 40], [80, 236, 50]].forEach(function (p) { sline(c, p[0], p[1], p[0] + p[2], p[1] + 6); });
      /* soft, rounded white lumps */
      [[60, 210, 24], [134, 220, 30], [96, 254, 20], [164, 262, 16]].forEach(function (p) {
        c.fillStyle = 'rgba(150,130,100,0.35)'; ell(c, p[0], p[1] + p[2] * 0.8, p[2], p[2] * 0.25);
        c.fillStyle = '#e6e2d8'; for (var q = 0; q < 9; q++) { var an = q / 9 * TAU; circ(c, p[0] + Math.cos(an) * p[2] * 0.6, p[1] + Math.sin(an) * p[2] * 0.5, p[2] * 0.5); }
        c.fillStyle = '#fbfaf6'; for (var q2 = 0; q2 < 7; q2++) { var an2 = q2 / 7 * TAU + 0.3; circ(c, p[0] - p[2] * 0.08 + Math.cos(an2) * p[2] * 0.45, p[1] - p[2] * 0.12 + Math.sin(an2) * p[2] * 0.36, p[2] * 0.42); }
        c.fillStyle = '#ffffff'; circ(c, p[0] - p[2] * 0.2, p[1] - p[2] * 0.25, p[2] * 0.35); });
      tag(c, 'soft white lumps', 110, 282);
    } else if (id === 'boron') {
      backdrop(c, 18, 54, 184, 248, '#bfe0f0', '#f0e8d4');
      /* a big open mine, its sides in steps */
      var S = ['#e8dcc0', '#d8c8a4', '#c8b48c', '#b8a07a', '#a88c68'];
      S.forEach(function (col, i) { c.fillStyle = col; ell(c, 110, 200 + i * 12, 96 - i * 16, 46 - i * 8); });
      c.fillStyle = '#e0a020'; c.fillRect(96, 236, 18, 8); c.fillStyle = '#3a3a3a'; circ(c, 100, 245, 2.4); circ(c, 110, 245, 2.4);
      box(c, 'BORON', 110, 96, 92);
      tag(c, 'mined in Boron', 110, 282);
    } else if (id === 'threeside') {
      backdrop(c, 18, 54, 184, 248, '#e6eef2', '#c8d6de');
      /* a long crystal, and its end seen straight on: a triangle */
      prism(c, 34, 246, 104, 30, '#2a6a4a', '#2a6a4a', 1, -0.55);
      c.fillStyle = '#3a8a5a'; poly(c, [[150, 92], [186, 152], [114, 152]]); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.25)'; poly(c, [[150, 92], [150, 132], [114, 152]]); c.fill();
      nib(c, '#ffffff', 2.4); poly(c, [[150, 92], [186, 152], [114, 152]]); c.stroke();
      words(c, '3', 150, 136, 20, '#ffffff');
      tag(c, 'three-sided crystals', 110, 282);
    } else if (id === 'electric') {
      backdrop(c, 18, 54, 184, 248, '#e8e0f0', '#d0c8e0');
      c.fillStyle = '#c8b8a0'; c.fillRect(18, 244, 184, 58);
      prism(c, 46, 182, 112, 28, PINK, GREEN, 0.5, 0);
      /* tiny scraps leaping up to it */
      [[66, 214, 0.3], [96, 204, 1.1], [124, 218, -0.5], [150, 208, 0.7], [84, 238, -0.9], [138, 236, 0.2]].forEach(function (p) { scrap(c, p[0], p[1], 9, p[2]); });
      nib(c, 'rgba(90,80,120,0.5)', 1.4); [[66, 226], [96, 218], [124, 230], [150, 220]].forEach(function (p) { sline(c, p[0], p[1], p[0], p[1] + 8); });
      box(c, '1747', 110, 92, 70);
      tag(c, 'the electric stone', 110, 282);
    } else if (id === 'twocolour') {
      backdrop(c, 18, 54, 184, 248, '#f2eef2', '#dcd4dc');
      /* a crystal pink at one end and green at the other */
      prism(c, 74, 254, 170, 44, GREEN, PINK, 0.5, -Math.PI / 2 + 0.25);
      prism(c, 146, 250, 96, 24, PINK, GREEN, 0.45, -Math.PI / 2 - 0.3);
      tag(c, 'two colours in one', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2e2c3c';
  var IX = { mag: 238, flu: 284, ule: 330, tou: 376 }, IY = 86;
  var WX = { mag: 222, flu: 310, ule: 222, tou: 310 }, WY = { mag: 140, flu: 140, ule: 206, tou: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  function swell(t) { var s = beat(t); return s < 0.55 ? ease(s / 0.55) : 1; }
  /* where each little iron clip is, f of the way to the lodestone */
  var CLIPS = [[70, 22, 0.4], [74, 38, -0.2], [64, 50, 0.9]];
  function clipAt(i, f) {
    var C = CLIPS[i], u = ease(clamp(f * 1.3 - i * 0.15, 0, 1));
    return [C[0] + (30 + i * 3 - C[0]) * u, C[1] + (34 + (i - 1) * 7 - C[1]) * u, C[2] * (1 - u)];
  }
  /* how high scrap i has jumped, from the ground (0) to the crystal (1) */
  function hopAt(i, f) { return ease(clamp(f * 1.4 - i * 0.2, 0, 1)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? swell(t) : 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'mag') {
      /* little iron clips slide over to a black lodestone and hold on */
      backdrop(c, x, y, WW, WH, '#e2dac8', '#cfc4ae');
      lodestone(c, x + 18, y + 34, 28);
      for (var i = 0; i < 3; i++) { var P = clipAt(i, f); clip(c, x + P[0], y + P[1], 14, P[2]); }
    } else if (k === 'flu') {
      /* a lamp of ultraviolet light comes on, and a fluorite crystal glows blue */
      var dk = lit ? f : 0;
      backdrop(c, x, y, WW, WH, dk > 0.5 ? '#1a1430' : '#5a4e6a', dk > 0.5 ? '#2a2040' : '#6a5e78');
      c.fillStyle = '#3a3048'; c.fillRect(x + 14, y + 4, 56, 7);
      c.fillStyle = dk > 0.2 ? '#b87aff' : '#6a5a7a'; c.fillRect(x + 16, y + 6, 52, 3);
      if (dk > 0.2) { c.fillStyle = 'rgba(160,110,255,' + (0.18 * dk) + ')'; poly(c, [[x + 16, y + 9], [x + 68, y + 9], [x + 80, y + 58], [x + 4, y + 58]]); c.fill(); }
      if (dk > 0.3) halo(c, x + 42, y + 40, 28, '106,208,255', 0.65 * dk);
      var gl = dk > 0.3;
      cube(c, x + 36, y + 42, 22, gl ? '#9ae6ff' : FLUL, gl ? '#4aa8d8' : FLUD, gl ? '#6ad0f8' : FLU);
      cube(c, x + 54, y + 46, 16, gl ? '#8ae0ff' : FLUL, gl ? '#3a9ad0' : FLUD, gl ? '#5ac0f0' : FLU);
    } else if (k === 'ule') {
      /* a white block of ulexite slides over a star, and the star shows on its top */
      backdrop(c, x, y, WW, WH, '#fbf7ea', '#efe8d4');
      nib(c, '#d0c8b4', 1.4); for (var r = 0; r < 4; r++) sline(c, x + 6, y + 12 + r * 12, x + 22, y + 12 + r * 12);
      star(c, x + 58, y + 32, 12, '#e84a5a');
      var bx = x + 4 + 36 * (lit ? f : 0);
      ulexBlock(c, bx, y + 14, 34, 36, false);
      c.save(); c.beginPath(); c.rect(bx, y + 14, 34, 33); c.clip();
      star(c, x + 58, y + 32, 12, '#e84a5a');
      c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(bx, y + 14, 34, 33);
      c.restore();
    } else {
      /* a tourmaline crystal warms in the sun, and tiny scraps jump up to it */
      backdrop(c, x, y, WW, WH, '#a8d8f4', '#e0f0f8');
      c.fillStyle = '#ffe070'; circ(c, x + 10, y + 9, 7);
      c.fillStyle = 'rgba(255,236,140,' + (0.12 + 0.3 * f) + ')'; poly(c, [[x + 12, y + 12], [x + 18, y + 6], [x + 66, y + 26], [x + 60, y + 38]]); c.fill();
      c.fillStyle = '#c8b8a0'; c.fillRect(x, y + 52, WW, 10);
      prism(c, x + 18, y + 30, 46, 12, PINK, GREEN, 0.5, 0);
      [[30, 0.4], [44, -0.6], [58, 0.9]].forEach(function (p, i) { var h = hopAt(i, f); scrap(c, x + p[0], y + 53 - 15 * h, 6, p[1] * (1 - h)); });
    }
    c.restore();
  }
  var SAY = { mag: 'iron pulled to it', flu: 'glowing in UV light', ule: 'a picture on top', tou: 'scraps jumping up' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-mineralpowers', BG, 0.6, function (e2) {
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
    c.fillStyle = k === 'mag' ? '#e2dac8' : k === 'flu' ? '#1e1830' : k === 'ule' ? '#fbf7ea' : '#bfe0f0'; c.fillRect(x - 15, y - 15, 30, 30);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'mag') { lodestone(c, x - 4, y + 1, 16); clip(c, x + 8, y + 2, 9, 0.5); }
    else if (k === 'flu') { halo(c, x, y + 1, 14, '106,208,255', 0.7); cube(c, x - 1, y + 2, 13, '#9ae6ff', '#4aa8d8', '#6ad0f8'); }
    else if (k === 'ule') { ulexBlock(c, x - 9, y - 9, 18, 18, false); c.save(); c.beginPath(); c.rect(x - 9, y - 9, 18, 16); c.clip(); star(c, x, y - 1, 7, '#e84a5a'); c.restore(); }
    else prism(c, x - 12, y + 6, 20, 8, PINK, GREEN, 0.5, -0.5);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which mineral is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.MineralPowers = GG.dr.kit('mineralpowers', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.swell = swell; SET.clipAt = clipAt; SET.hopAt = hopAt;
  GG.pickTable(SET, {
    key: 'mineralpowers', pre: 'vi', per: PER_DAY, order: order, qs: QS, facts: GG.MINERALPOWERS_FACTS, next: 'nextCard',
    intro: 'Magnetite, fluorite, ulexite and tourmaline are four minerals that can do surprising things.',
    q: 'Which mineral is it?',
    run: 'Off to find out\u2026', more: 'And a question about minerals with surprising powers:',
    at: 'the mineral powers board'
  });
  GG.tableBase(SET, { label: ['MINERAL POWERS', 'mineral powers board'], prompt: ['Tap to look at mineral powers', 'Tap to look at today\u2019s mineral cards'], spot: [331, 1180, -300, 14, true, 2], key: 'mineralpowers', pre: 'vi', hint: 'Near here there is a mineral powers board. Is each card about magnetite, fluorite, ulexite or tourmaline?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a black lodestone and a purple cube. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#d8d0c0'; c.fillRect(-15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      lodestone(c, -6, -30, 14); cube(c, 6, -29, 10, FLUL, FLUD, FLU);
    }], draw: ['vi-stage', GG.dr.scene(SET, 'screen-mineralpowers', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
