/* Guin's Garden - v1.425: Monet, Vermeer, Seurat or O'Keeffe?

   A painters board: four famous painters. Each day three cards come up,
   each about one of them, and she says which painter it is about. On the
   board on the right, the card's painter comes to life: water lilies open
   one by one under Monet's green bridge, light comes in through the window
   of one of Vermeer's rooms, Seurat's river picture is painted dot by dot,
   and one of O'Keeffe's flowers grows until it fills the whole picture.

   Sources (Wikipedia):
   - Claude Monet: born on 14 November 1840 in Paris; the word
     Impressionism comes from the title of his painting Impression,
     Sunrise, shown at the first Impressionist exhibition in 1874; plein
     air (outdoor) painting; he painted the same scene many times to
     capture the changing light: haystacks, poplars, Rouen Cathedral; from
     1883 he lived at Giverny, in northern France, and its gardens were
     his greatest source of inspiration for 40 years; over 250 paintings
     of the water lilies.
   - Water Lilies (Monet series): about 250 oil paintings, the main focus
     of the last 31 years of his work; eight large water lily murals in a
     pair of oval rooms at the Orangerie in Paris, opened in 1927.
   - Claude Monet's garden (Giverny): he moved in on 29 April 1883; in
     1893 he made a water garden across the road, with water from the
     stream Ru; its green Japanese bridge; a gardener whose sole job was
     the water lilies; by 1904 six full-time gardeners; two parts, the
     Clos Normand and the water garden.
   - Johannes Vermeer: baptised in Delft on 31 October 1632; only 34
     paintings universally attributed to him; he worked slowly and with
     great care, made few paintings and earned his living mainly as an
     art dealer; no other painter of his time used the costly ultramarine,
     made from lapis lazuli, so much; most of his paintings are rooms at
     home with one or two people lit by a window on the left; he lived all
     his life in Delft; little known for a long time, rediscovered in the
     19th century.
   - Girl with a Pearl Earring: painted around 1665; in the Mauritshuis in
     The Hague since 1902; a tronie, a head not meant to be a portrait;
     44.5 cm tall and 39 cm wide; painted with natural ultramarine among
     other colours; a 2018 study found delicate eyelashes and a green
     curtain behind the head.
   - Georges Seurat: born on 2 December 1859 in Paris; he devised
     pointillism; tiny dots of colour that the eye blends together.
   - A Sunday Afternoon on the Island of La Grande Jatte: painted from
     1884 to 1886; about 2 by 3 metres; in the Art Institute of Chicago;
     dots of colour that the eye sees as one shade; around 1889 he painted
     a border of dots round it; the island is in the Seine near Paris; a
     lady has a pet monkey on a lead; first shown in May 1886 at the eighth
     and last Impressionist exhibition.
   - Georgia O'Keeffe: born on 15 November 1887 in Sun Prairie,
     Wisconsin; called the Mother of American modernism; moved to New
     Mexico in 1949 and lived there for 40 years; from 1946 she painted the
     patio wall and door of her house at Abiquiu; Sky Above Clouds came
     from her views from aeroplane windows.
   - Flower paintings of Georgia O'Keeffe: about 200 flower paintings of
     her more than 2,000; she painted flowers big so that busy people
     would be surprised into taking time to look.
   - Sky Above Clouds: about 11 paintings from 1960 to 1977; the biggest,
     Sky Above Clouds IV, is 2 m high and 7 m wide, painted in her garage,
     begun in June 1965 and finished that summer, when she was 77; in the
     Art Institute of Chicago since 1983.

   Other files: index.html (#screen-painters), css/style.css (#xa-stage),
   src/data/changelog.js and the notebook's topic list (Light and sound). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(52,36,44,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10605;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'mon', name: 'Claude Monet', short: 'Monet', secret: 'Water lilies' },
    { id: 'ver', name: 'Johannes Vermeer', short: 'Vermeer', secret: 'From Delft' },
    { id: 'seu', name: 'Georges Seurat', short: 'Seurat', secret: 'Painted in dots' },
    { id: 'oke', name: 'Georgia O\u2019Keeffe', short: 'O\u2019Keeffe', secret: 'Big flowers' }
  ];
  var CARDS = [
    { id: 'stylename', k: 'mon', name: 'A name for a style', ask: 'A whole way of painting, Impressionism, is named after one of this painter\u2019s pictures.',
      says: 'Claude Monet! The picture is Impression, Sunrise, shown in 1874.' },
    { id: 'greenbridge', k: 'mon', name: 'A green bridge', ask: 'This painter made a water garden at home, with a green bridge in the Japanese style.',
      says: 'Claude Monet! His garden is at Giverny, in northern France.' },
    { id: 'newlight', k: 'mon', name: 'Same view, new light', ask: 'This painter painted the same view many times over, to catch how the light changed.',
      says: 'Claude Monet! He painted poplar trees and Rouen Cathedral this way.' },
    { id: 'only34', k: 'ver', name: 'Only 34 paintings', ask: 'Only 34 paintings are agreed by everyone to be this painter\u2019s. He worked slowly and with great care.',
      says: 'Johannes Vermeer! He lived all his life in the Dutch city of Delft.' },
    { id: 'fromleft', k: 'ver', name: 'Light from the left', ask: 'Most of this painter\u2019s pictures show a room at home, lit by a window on the left.',
      says: 'Johannes Vermeer! Most of them have one or two people in the room.' },
    { id: 'stoneblue', k: 'ver', name: 'Blue from a stone', ask: 'This painter used a very costly blue, made from a stone called lapis lazuli, more than anyone else at the time.',
      says: 'Johannes Vermeer! The blue is called ultramarine.' },
    { id: 'tinydots', k: 'seu', name: 'Tiny dots', ask: 'This painter painted with tiny dots of colour side by side, which your eye blends together.',
      says: 'Georges Seurat! This way of painting is called pointillism.' },
    { id: 'twoyears', k: 'seu', name: 'Two years on one', ask: 'One of this painter\u2019s best-known pictures, of people by a river, took from 1884 to 1886 to paint.',
      says: 'Georges Seurat! It is about 2 metres high and 3 metres wide.' },
    { id: 'monkeylead', k: 'seu', name: 'A monkey on a lead', ask: 'In this painter\u2019s big park picture, a lady has a pet monkey on a lead.',
      says: 'Georges Seurat! The park is on an island in the river Seine, near Paris.' },
    { id: 'paintbig', k: 'oke', name: 'Paint it big', ask: 'This painter painted flowers very big, so that busy people would be surprised into stopping to look.',
      says: 'Georgia O\u2019Keeffe! She made about 200 flower paintings.' },
    { id: 'cloudsplane', k: 'oke', name: 'Clouds from a plane', ask: 'Looking out of aeroplane windows gave this painter the idea for a set of paintings of clouds.',
      says: 'Georgia O\u2019Keeffe! The biggest of them is 7 metres wide.' },
    { id: 'patiodoor', k: 'oke', name: 'The patio door', ask: 'This painter often painted the wall and door of the patio at her house in New Mexico.',
      says: 'Georgia O\u2019Keeffe! She moved to New Mexico in 1949 and lived there for 40 years.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'sunriseq', q: 'Which painting gave Impressionism its name?',
      opts: ['Impression, Sunrise', 'The Water Lilies', 'Sky Above Clouds'], right: 0,
      why: 'Claude Monet painted it, and it was shown at the first Impressionist exhibition, in 1874.' },
    { id: 'liliesq', q: 'About how many paintings of his water lilies did Monet make?',
      opts: ['250', '25', '5'], right: 0,
      why: 'He made over 250 paintings of the water lilies in his garden pond.' },
    { id: 'hagueq', q: 'In which city is the Girl with a Pearl Earring?',
      opts: ['The Hague', 'New York', 'Barcelona'], right: 0,
      why: 'Vermeer\u2019s painting has been in the Mauritshuis museum in The Hague since 1902.' },
    { id: 'curtainq', q: 'In 2018, a study of the Girl with a Pearl Earring found something painted behind her. What was it?',
      opts: ['A green curtain', 'A secret staircase', 'A cat'], right: 0,
      why: 'It found a green curtain behind her head, and delicate eyelashes too.' },
    { id: 'borderq', q: 'What did Seurat paint round the edge of La Grande Jatte, a few years after he finished it?',
      opts: ['A border of dots', 'A gold frame', 'A river'], right: 0,
      why: 'Around 1889 he painted a border of dots round it.' },
    { id: 'chicagoq', q: 'Which city is Seurat\u2019s La Grande Jatte in now?',
      opts: ['Chicago', 'Edinburgh', 'Paris'], right: 0,
      why: 'It is in the Art Institute of Chicago.' },
    { id: 'ageq', q: 'How old was Georgia O\u2019Keeffe when she finished her biggest cloud painting?',
      opts: ['77', '7', '17'], right: 0,
      why: 'She finished Sky Above Clouds IV in the summer of 1965, when she was 77.' },
    { id: 'garageq', q: 'Where did O\u2019Keeffe paint Sky Above Clouds IV, which is 7 metres wide?',
      opts: ['In her garage', 'On a mountain top', 'In a castle'], right: 0,
      why: 'She turned her big garage into a studio for it.' }
  ];
  GG.PAINTERS_FACTS = [
    'Claude Monet was born in Paris on 14 November 1840.',
    'From 1883 Monet lived at Giverny, and its gardens inspired him for 40 years.',
    'By 1904, six gardeners worked full time in Monet\u2019s garden. One gardener\u2019s only job was the water lilies.',
    'Eight huge water lily paintings by Monet are in two oval rooms of a museum in Paris.',
    'Johannes Vermeer was baptised in Delft on 31 October 1632.',
    'Vermeer made few paintings, and earned his living mostly by selling other people\u2019s art.',
    'Vermeer\u2019s Girl with a Pearl Earring is 44.5 cm tall and 39 cm wide.',
    'For a long time Vermeer was little known, until people rediscovered him in the 19th century.',
    'Georges Seurat was born in Paris on 2 December 1859.',
    'Seurat\u2019s La Grande Jatte was first shown in May 1886, at the eighth and last Impressionist exhibition.',
    'Georgia O\u2019Keeffe was born in Sun Prairie, Wisconsin, on 15 November 1887.',
    'Georgia O\u2019Keeffe is often called the Mother of American modernism.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#a8d4f0', SKY1 = '#e2f2fa', SKIN = '#e8b894', POND = '#4a8a9a', POND2 = '#6aaab4', PAD = '#4a9a4a', PADL = '#6ab85a',
    LILY = '#f4a6c0', LILYL = '#fde4ec', BRIDGE = '#3e9a5a', FRAME = '#c89a3a', FRAMED = '#8a6424', WALL = '#e8dcc0', WALLD = '#cbbd9a',
    ULTRA = '#2a4ab8', ADOBE = '#d89a6a', ADOBED = '#b87a4e';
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
  function sky(c, x, y, w, h) { backdrop(c, x, y, w, h, SKY0, SKY1); }
  /* a picture frame round (x, y, w, h), b thick */
  function frame(c, x, y, w, h, b) {
    nib(c, FRAME, b); c.strokeRect(x - b / 2, y - b / 2, w + b, h + b);
    nib(c, FRAMED, 1); c.strokeRect(x - b, y - b, w + b * 2, h + b * 2);
  }
  /* a lily pad, its middle at (x, y), s big, with its little notch */
  function pad(c, x, y, s, a) {
    c.fillStyle = PAD; c.beginPath(); c.ellipse(x, y, 7 * s, 2.8 * s, 0, (a || 0) + 0.35, (a || 0) + TAU - 0.35); c.lineTo(x, y); c.closePath(); c.fill();
    c.fillStyle = PADL; ell(c, x - 1.4 * s, y - 0.6 * s, 3 * s, 1 * s);
  }
  /* a water lily flower, its middle at (x, y), s big, open by o (0 a bud, 1 wide open) */
  function lily(c, x, y, s, o) {
    var n = 6, i, sp = 0.25 + o * 0.95, L = (2 + o * 3.2) * s;
    c.fillStyle = LILY;
    for (i = 0; i < n; i++) { var a = -Math.PI / 2 + (i - (n - 1) / 2) * sp * 0.42; ell(c, x + Math.cos(a) * L * 0.5, y + Math.sin(a) * L * 0.5 * 0.7, L * 0.5, 1.3 * s, a); }
    c.fillStyle = LILYL; ell(c, x, y - 0.6 * s, (1 + o * 1.4) * s, (1.4 + o * 0.6) * s);
    if (o > 0.5) { c.fillStyle = '#f6d24a'; circ(c, x, y - 0.6 * s, 0.9 * s * o); }
  }
  /* Monet's green bridge in the Japanese style, an arch from x0 to x1 that rises to y - h, at y; s thick */
  function bridge(c, x0, x1, y, h, s) {
    var mx = (x0 + x1) / 2, i;
    nib(c, BRIDGE, 3 * s); c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo(mx, y - h * 2, x1, y); c.stroke();
    nib(c, BRIDGE, 1.6 * s); c.beginPath(); c.moveTo(x0, y - 7 * s); c.quadraticCurveTo(mx, y - h * 2 - 7 * s, x1, y - 7 * s); c.stroke();
    for (i = 1; i < 8; i++) { var u = i / 8, bx = x0 + (x1 - x0) * u, by = y + (1 - (1 - 2 * u) * (1 - 2 * u)) * -h; sline(c, bx, by, bx, by - 7 * s); }
  }
  /* a tall thin poplar tree, its foot at (x, y), s big, in col */
  function poplar(c, x, y, s, col) {
    c.fillStyle = '#6e4a2e'; c.fillRect(x - 0.8 * s, y - 6 * s, 1.6 * s, 6 * s);
    c.fillStyle = col; ell(c, x, y - 22 * s, 4.2 * s, 18 * s);
  }
  /* a jug, its foot at (x, y), s big */
  function jug(c, x, y, s, col) {
    c.fillStyle = col || '#e8e4d8'; c.beginPath(); c.moveTo(x - 5 * s, y); c.quadraticCurveTo(x - 8 * s, y - 9 * s, x - 3.4 * s, y - 14 * s); c.lineTo(x + 3.4 * s, y - 14 * s); c.quadraticCurveTo(x + 8 * s, y - 9 * s, x + 5 * s, y); c.closePath(); c.fill();
    nib(c, col || '#e8e4d8', 1.6 * s); c.beginPath(); c.arc(x + 6.4 * s, y - 9 * s, 2.6 * s, -1.4, 1.4); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.6)'; ell(c, x - 3 * s, y - 8 * s, 1 * s, 3 * s);
  }
  /* a room in Vermeer's way, from (x, y), w by h: the window on the left lets in light by o (0 to 1) */
  function room(c, x, y, w, h, o) {
    c.fillStyle = WALL; c.fillRect(x, y, w, h);
    c.fillStyle = WALLD; c.fillRect(x, y + h * 0.72, w, h * 0.28);
    /* a floor of black and white tiles */
    var tw = w / 8, i, j;
    for (i = 0; i < 8; i++) for (j = 0; j < 2; j++) { c.fillStyle = (i + j) % 2 ? '#3a3638' : '#f4f0e6'; c.fillRect(x + i * tw, y + h * 0.82 + j * h * 0.09, tw, h * 0.09); }
    /* the window, its little panes, in the wall on the left */
    var wx = x + w * 0.06, wy = y + h * 0.12, ww = w * 0.22, wh = h * 0.42;
    c.fillStyle = 'rgba(214,232,240,' + (0.6 + o * 0.4) + ')'; c.fillRect(wx, wy, ww, wh);
    nib(c, 'rgba(90,80,60,0.35)', Math.max(0.6, w / 200)); for (i = 1; i < 3; i++) sline(c, wx + ww * i / 3, wy, wx + ww * i / 3, wy + wh); for (i = 1; i < 4; i++) sline(c, wx, wy + wh * i / 4, wx + ww, wy + wh * i / 4);
    nib(c, '#7a5a3a', Math.max(1, w / 90)); c.strokeRect(wx, wy, ww, wh);
    /* the light that comes in, across the room */
    if (o > 0) { c.fillStyle = 'rgba(255,240,190,' + (0.55 * o) + ')'; poly(c, [[wx + ww, wy], [wx + ww, wy + wh], [x + w * (0.3 + 0.62 * o), y + h * 0.98], [x + w * (0.3 + 0.62 * o), y + h * 0.52]]); c.fill(); }
    /* a table with a blue cloth, and a jug on it */
    c.fillStyle = ULTRA; c.fillRect(x + w * 0.5, y + h * 0.6, w * 0.36, h * 0.14);
    c.fillStyle = '#1e3a8a'; c.fillRect(x + w * 0.5, y + h * 0.74, w * 0.36, h * 0.06);
    c.fillStyle = '#5a3a22'; c.fillRect(x + w * 0.53, y + h * 0.8, w * 0.03, h * 0.12); c.fillRect(x + w * 0.8, y + h * 0.8, w * 0.03, h * 0.12);
    jug(c, x + w * 0.68, y + h * 0.6, w / 110, o > 0.3 ? '#f4eedc' : '#d8d2c0');
  }
  /* the dots of Seurat's river picture, made from a fixed list so it comes out the same each time:
     n dots of the picture, from the first, with their middles inside (x, y, w, h) */
  var DOTS = null;
  function dotList() {
    if (DOTS) return DOTS;
    DOTS = [];
    var r = 12345, i;
    function rnd() { r = (r * 16807) % 2147483647; return r / 2147483647; }
    for (i = 0; i < 520; i++) {
      var u = rnd(), v = rnd(), col;
      if (v < 0.34) col = rnd() < 0.5 ? '#8ac8f0' : '#f4f0d0';               // sky
      else if (v < 0.52) col = rnd() < 0.6 ? '#3a7ac8' : '#7ab0e0';          // river
      else col = rnd() < 0.55 ? '#4aa04a' : rnd() < 0.6 ? '#9ac84a' : '#f0d84a'; // grass, with sun on it
      /* a tree at the right and a sail on the river */
      if (u > 0.72 && u < 0.92 && v > 0.08 && v < 0.5) col = rnd() < 0.6 ? '#2e6a3a' : '#4a8a3a';
      if (u > 0.3 && u < 0.4 && v > 0.22 && v < 0.42 && (u - 0.3) < (v - 0.22) * 0.5) col = '#ffffff';
      if (u > 0.12 && u < 0.2 && v > 0.62 && v < 0.7) col = '#e86a3a';       // an orange sunshade
      DOTS.push([u, v, col]);
    }
    return DOTS;
  }
  function dotted(c, x, y, w, h, n, r) {
    var D = dotList(), i;
    for (i = 0; i < Math.min(n, D.length); i++) { c.fillStyle = D[i][2]; circ(c, x + D[i][0] * w, y + D[i][1] * h, r); }
  }
  /* a big flower, its middle at (x, y), r big, open by o (0 to 1): six petals in col, six lighter ones
     inside them, and a little cluster of stamens in the middle */
  function bigFlower(c, x, y, r, o, col, mid) {
    var i, n = 6, a, sp = 0.5 + o * 0.5;
    c.fillStyle = col;
    for (i = 0; i < n; i++) { a = i / n * TAU + 0.3; ell(c, x + Math.cos(a) * r * 0.5 * sp, y + Math.sin(a) * r * 0.5 * sp, r * 0.5, r * (0.22 + o * 0.12), a); }
    c.fillStyle = mid || '#fbe8ee';
    for (i = 0; i < n; i++) { a = (i + 0.5) / n * TAU + 0.3; ell(c, x + Math.cos(a) * r * 0.24 * sp, y + Math.sin(a) * r * 0.24 * sp, r * 0.24, r * 0.1, a); }
    nib(c, 'rgba(160,40,80,0.35)', Math.max(0.6, r * 0.012));
    for (i = 0; i < n; i++) { a = i / n * TAU + 0.3; sline(c, x + Math.cos(a) * r * 0.1, y + Math.sin(a) * r * 0.1, x + Math.cos(a) * r * 0.62 * sp, y + Math.sin(a) * r * 0.62 * sp); }
    c.fillStyle = '#d8b030';
    for (i = 0; i < 7; i++) { a = i / 7 * TAU; circ(c, x + Math.cos(a) * r * 0.07, y + Math.sin(a) * r * 0.07, Math.max(0.6, r * 0.028)); }
  }
  /* a lady in a long dress with a sunshade, as in the park picture, her feet at (x, y), s big */
  function lady(c, x, y, s) {
    c.fillStyle = '#2e2a3a'; c.beginPath(); c.moveTo(x - 4 * s, y - 30 * s); c.lineTo(x + 4 * s, y - 30 * s); c.quadraticCurveTo(x + 18 * s, y - 16 * s, x + 14 * s, y); c.lineTo(x - 8 * s, y); c.quadraticCurveTo(x - 9 * s, y - 16 * s, x - 4 * s, y - 30 * s); c.fill();
    c.fillStyle = SKIN; circ(c, x, y - 34 * s, 4 * s);
    c.fillStyle = '#2e2a3a'; ell(c, x + 0.6 * s, y - 38 * s, 4.6 * s, 1.6 * s);
    nib(c, '#2e2a3a', 1 * s); sline(c, x - 3 * s, y - 26 * s, x - 10 * s, y - 46 * s);
    c.fillStyle = '#5a3a4a'; c.beginPath(); c.arc(x - 10 * s, y - 46 * s, 10 * s, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill();
  }
  /* a little pet monkey sitting, its seat at (x, y), s big */
  function monkey(c, x, y, s) {
    c.fillStyle = '#6a4a32'; ell(c, x, y - 4 * s, 3.4 * s, 4.2 * s); circ(c, x + 1.4 * s, y - 10 * s, 2.8 * s);
    c.fillStyle = '#c8a07a'; ell(c, x + 2.4 * s, y - 9.6 * s, 1.6 * s, 1.4 * s);
    c.fillStyle = '#2e2a30'; circ(c, x + 2.2 * s, y - 10.6 * s, 0.5 * s);
    nib(c, '#6a4a32', 1.1 * s); c.beginPath(); c.moveTo(x - 3 * s, y - 2 * s); c.quadraticCurveTo(x - 9 * s, y - 2 * s, x - 8 * s, y - 10 * s); c.stroke();
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'stylename') {
      backdrop(c, 18, 54, 184, 248, '#f2ece0', '#e2d6c2');
      /* an easel, and on it a misty harbour with an orange sun and little dark boats */
      nib(c, '#8a6a4a', 5); sline(c, 70, 250, 92, 92); sline(c, 150, 250, 128, 92); sline(c, 110, 92, 110, 262);
      c.fillStyle = '#7a5a3a'; c.fillRect(56, 212, 108, 8);
      backdrop(c, 52, 100, 116, 108, '#9ab0c0', '#6a8aa0');
      c.fillStyle = '#e86a2a'; circ(c, 128, 132, 9);
      nib(c, 'rgba(232,106,42,0.75)', 3); for (i = 0; i < 4; i++) sline(c, 122 - i, 160 + i * 8, 134 + i, 160 + i * 8);
      c.fillStyle = '#3a4a5a'; ell(c, 80, 180, 12, 3); ell(c, 104, 188, 9, 2.4);
      nib(c, '#3a4a5a', 1.6); sline(c, 80, 178, 80, 160); sline(c, 104, 186, 104, 172);
      c.fillStyle = 'rgba(200,214,224,0.5)'; ell(c, 70, 124, 30, 8); ell(c, 150, 112, 24, 6);
      frame(c, 52, 100, 116, 108, 6);
      tag(c, 'a name for a style', 110, 282);
    } else if (id === 'greenbridge') {
      sky(c, 18, 54, 184, 248);
      c.fillStyle = '#5aa04a'; c.fillRect(18, 90, 184, 60);
      for (i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#3e8a3e' : '#4a9a4a'; circ(c, 22 + i * 23, 98 + (i % 3) * 6, 16); }
      backdrop(c, 18, 150, 184, 152, POND2, POND);
      bridge(c, 30, 190, 170, 34, 2.4);
      [[50, 214, 2], [96, 236, 2.4], [150, 220, 2.2], [176, 252, 1.8], [64, 256, 2], [124, 262, 1.6]].forEach(function (P, j) { pad(c, P[0], P[1], P[2], j * 0.9); });
      lily(c, 98, 232, 2.4, 1); lily(c, 150, 216, 2.2, 1); lily(c, 64, 252, 2, 0.7);
      tag(c, 'a green bridge', 110, 282);
    } else if (id === 'newlight') {
      backdrop(c, 18, 54, 184, 248, '#efe6d6', '#dfd2bc');
      /* three small pictures of the same row of poplars, in morning, midday and evening light */
      var LIGHT = [['#f6c8c0', '#f8e0c8', '#d8a0a0', '#e8b0a8'], ['#a8d4f0', '#e8f4fa', '#4a9a4a', '#8ac85a'], ['#5a4a8a', '#e8906a', '#4a3a6a', '#7a5a8a']];
      LIGHT.forEach(function (L, j) {
        var px = 30 + j * 56, py = 120, pw = 48, ph = 92;
        backdrop(c, px, py, pw, ph, L[0], L[1]);
        c.fillStyle = L[3]; c.fillRect(px, py + ph - 18, pw, 18);
        for (var k = 0; k < 3; k++) poplar(c, px + 10 + k * 14, py + ph - 14, 1.6, L[2]);
        frame(c, px, py, pw, ph, 4);
      });
      tag(c, 'same view, new light', 110, 282);
    } else if (id === 'only34') {
      backdrop(c, 18, 54, 184, 248, '#7a2a34', '#5a1e28');
      /* a gallery wall, with small framed pictures */
      var PIC = [['#d8c8a0', ULTRA], ['#c8b48a', '#e8d070'], ['#b8c8d0', '#8a6a4a'], ['#d8d0b8', '#4a6a8a'], ['#c0b090', '#d8a040'], ['#e0d4b4', '#3a5a9a']];
      PIC.forEach(function (P, j) {
        var px = 34 + (j % 3) * 54, py = 86 + Math.floor(j / 3) * 80, pw = 40, ph = 52;
        /* each a little room: a wall, a window on the left, a floor and a cloth on a table */
        c.fillStyle = P[0]; c.fillRect(px, py, pw, ph);
        c.fillStyle = 'rgba(0,0,0,0.14)'; c.fillRect(px, py + ph * 0.72, pw, ph * 0.28);
        c.fillStyle = '#e8f2f6'; c.fillRect(px + 4, py + 8, pw * 0.24, ph * 0.36);
        c.fillStyle = P[1]; c.fillRect(px + pw * 0.46, py + ph * 0.56, pw * 0.42, ph * 0.16);
        frame(c, px, py, pw, ph, 4);
      });
      box(c, '34', 110, 250, 52);
      tag(c, 'only 34 paintings', 110, 282);
    } else if (id === 'fromleft') {
      room(c, 18, 54, 184, 248, 1);
      tag(c, 'light from the left', 110, 282);
    } else if (id === 'stoneblue') {
      backdrop(c, 18, 54, 184, 248, '#f2ece0', '#e2d6c2');
      /* a blue stone with gold flecks, a heap of the blue made from it, and a brush */
      c.fillStyle = '#1e3a9a'; poly(c, [[44, 150], [78, 116], [118, 124], [130, 164], [96, 188], [54, 180]]); c.fill();
      c.fillStyle = '#2e52c0'; poly(c, [[60, 146], [80, 126], [108, 132], [96, 156]]); c.fill();
      c.fillStyle = '#e8c84a'; [[70, 160], [92, 140], [112, 168], [64, 172], [104, 150]].forEach(function (P) { circ(c, P[0], P[1], 1.8); });
      /* a white bowl full of the blue powder */
      c.fillStyle = ULTRA; ell(c, 150, 222, 30, 9);
      c.fillStyle = '#4a6ad8'; ell(c, 146, 220, 14, 4);
      c.fillStyle = '#f6f4ee'; c.beginPath(); c.moveTo(118, 224); c.quadraticCurveTo(122, 252, 150, 252); c.quadraticCurveTo(178, 252, 182, 224); c.closePath(); c.fill();
      nib(c, '#c8c4b8', 1.6); c.beginPath(); c.moveTo(118, 224); c.quadraticCurveTo(122, 252, 150, 252); c.quadraticCurveTo(178, 252, 182, 224); c.stroke();
      nib(c, '#8a5a3a', 5); sline(c, 40, 244, 98, 214);
      c.fillStyle = '#c8c8c8'; poly(c, [[96, 210], [104, 206], [108, 214], [100, 218]]); c.fill();
      c.fillStyle = ULTRA; ell(c, 110, 216, 6, 4, -0.5);
      tag(c, 'blue from a stone', 110, 282);
    } else if (id === 'tinydots') {
      backdrop(c, 18, 54, 184, 248, '#f6f2e6', '#ece4d0');
      /* close up: red and yellow dots side by side; far off, they look orange */
      for (i = 0; i < 48; i++) { var dx = 34 + (i % 8) * 12 + (Math.floor(i / 8) % 2) * 6, dy = 92 + Math.floor(i / 8) * 12; c.fillStyle = (i + Math.floor(i / 8)) % 2 ? '#e83a3a' : '#f6d02a'; circ(c, dx, dy, 4.6); }
      c.fillStyle = '#f08a2e'; circ(c, 168, 120, 18);
      nib(c, 'rgba(46,52,64,0.5)', 2); sline(c, 132, 120, 144, 120); sline(c, 140, 114, 145, 120); sline(c, 140, 126, 145, 120);
      dotted(c, 34, 186, 152, 76, 520, 2.2);
      tag(c, 'tiny dots', 110, 282);
    } else if (id === 'twoyears') {
      backdrop(c, 18, 54, 184, 248, '#efe6d6', '#dfd2bc');
      dotted(c, 34, 92, 152, 104, 520, 2.6);
      frame(c, 34, 92, 152, 104, 6);
      box(c, '1884 to 1886', 110, 232, 140);
      tag(c, 'two years on one', 110, 282);
    } else if (id === 'monkeylead') {
      sky(c, 18, 54, 184, 248);
      c.fillStyle = '#3a7ac8'; c.fillRect(18, 150, 184, 26);
      c.fillStyle = '#6ab04a'; c.fillRect(18, 176, 184, 126);
      c.fillStyle = '#2e6a3a'; ell(c, 40, 120, 22, 40); c.fillStyle = '#6e4a2e'; c.fillRect(37, 150, 6, 30);
      lady(c, 120, 262, 2.6);
      nib(c, '#5a4a3a', 1.4); c.beginPath(); c.moveTo(118, 196); c.quadraticCurveTo(80, 236, 66, 252); c.stroke();
      monkey(c, 62, 264, 2.2);
      tag(c, 'a monkey on a lead', 110, 282);
    } else if (id === 'paintbig') {
      backdrop(c, 18, 54, 184, 248, '#f6efe6', '#ead8cc');
      /* a huge painted flower, and beside it a real one, very small */
      backdrop(c, 34, 72, 120, 160, '#f8e4ec', '#f0d0dc');
      c.save(); c.beginPath(); c.rect(34, 72, 120, 160); c.clip();
      bigFlower(c, 94, 152, 88, 1, '#e86a8a', '#fbe8ee');
      c.restore();
      frame(c, 34, 72, 120, 160, 5);
      nib(c, '#4a8a3a', 2); sline(c, 176, 250, 176, 230);
      bigFlower(c, 176, 226, 10, 1, '#e86a8a');
      tag(c, 'paint it big', 110, 282);
    } else if (id === 'cloudsplane') {
      backdrop(c, 18, 54, 184, 248, '#d8d8de', '#bcbcc6');
      /* an aeroplane window, looking down on rows of white clouds */
      c.fillStyle = '#e8e8ee'; GG.roundRect(c, 40, 76, 140, 172, 40); c.fill();
      c.save(); GG.roundRect(c, 52, 88, 116, 148, 32); c.clip();
      backdrop(c, 52, 88, 116, 148, '#6aa8e0', '#c8e0f4');
      c.fillStyle = '#ffffff';
      /* puffs of cloud, smaller far off, bigger near */
      for (i = 0; i < 4; i++) for (var j = 0; j < 4; j++) { var cx0 = 56 + j * 34 + (i % 2) * 17, cy0 = 150 + i * 24, cs = 0.6 + i * 0.3; circ(c, cx0, cy0, 7 * cs); circ(c, cx0 + 7 * cs, cy0 + 2 * cs, 6 * cs); circ(c, cx0 - 7 * cs, cy0 + 2 * cs, 5 * cs); ell(c, cx0, cy0 + 4 * cs, 13 * cs, 3.4 * cs); }
      c.restore();
      nib(c, '#a8a8b4', 3); GG.roundRect(c, 52, 88, 116, 148, 32); c.stroke();
      tag(c, 'clouds from a plane', 110, 282);
    } else if (id === 'patiodoor') {
      backdrop(c, 18, 54, 184, 248, '#4a8ad8', '#a8d0f0');
      /* a long earth-coloured wall under a blue sky, with a dark door in it */
      c.fillStyle = ADOBE; c.fillRect(18, 120, 184, 182);
      c.fillStyle = ADOBED; c.fillRect(18, 120, 184, 8);
      c.fillStyle = '#3a2a22'; c.fillRect(92, 168, 40, 70);
      c.fillStyle = '#c88a5a'; c.fillRect(18, 238, 184, 64);
      c.fillStyle = '#ffffff'; ell(c, 60, 84, 22, 6); ell(c, 156, 96, 18, 5);
      tag(c, 'the patio door', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#34242c';
  var IX = { mon: 238, ver: 284, seu: 330, oke: 376 }, IY = 86;
  var WX = { mon: 222, ver: 310, seu: 222, oke: 310 }, WY = { mon: 140, ver: 140, seu: 206, oke: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* how far open the i-th of three water lilies is, from 0 to 1 */
  function opening(f, i) { return ease(clamp(((+f || 0) - 0.08 - (i || 0) * 0.22) / 0.3, 0, 1)); }
  /* how much light has come in through the window, from 0 to 1 */
  function shining(f) { return ease(clamp(((+f || 0) - 0.05) / 0.6, 0, 1)); }
  /* how many of the picture's dots are painted so far */
  function dotting(f) { return Math.round(clamp(((+f || 0) - 0.02) / 0.82, 0, 1) * 520); }
  /* how big the flower has grown, from 0 to 1 */
  function growing(f) { return ease(clamp(((+f || 0) - 0.05) / 0.7, 0, 1)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'mon') {
      backdrop(c, x, y, WW, WH, POND2, POND);
      bridge(c, x + 4, x + 80, y + 26, 10, 0.8);
      [[x + 18, y + 44], [x + 44, y + 52], [x + 68, y + 42]].forEach(function (P, j) { pad(c, P[0], P[1] + 2, 1.2, j); lily(c, P[0], P[1], 1.3, lit ? opening(f, j) : 0.2); });
    } else if (k === 'ver') {
      room(c, x, y, WW, WH, lit ? shining(f) : 0.2);
    } else if (k === 'seu') {
      c.fillStyle = '#f4f0e4'; c.fillRect(x, y, WW, WH);
      dotted(c, x + 2, y + 2, WW - 4, WH - 4, lit ? dotting(f) : 120, 1.9);
    } else {
      backdrop(c, x, y, WW, WH, '#f8e4ec', '#f0d0dc');
      var g = lit ? growing(f) : 0.15;
      bigFlower(c, x + 42, y + 31, 14 + g * 38, g, '#e86a8a', '#fbe8ee');
    }
    c.restore();
  }
  var SAY = { mon: 'the water lilies open', ver: 'the light comes in', seu: 'dot by dot', oke: 'paint it big' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-painters', BG, 0.6, function (e2) {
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
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'mon') { backdrop(c, x - 15, y - 15, 30, 30, POND2, POND); pad(c, x - 4, y + 6, 1, 0); lily(c, x + 2, y - 1, 1.3, 1); }
    else if (k === 'ver') { room(c, x - 15, y - 15, 30, 30, 1); }
    else if (k === 'seu') { c.fillStyle = '#f4f0e4'; c.fillRect(x - 15, y - 15, 30, 30); dotted(c, x - 15, y - 15, 30, 30, 160, 1.4); }
    else { backdrop(c, x - 15, y - 15, 30, 30, '#f8e4ec', '#f0d0dc'); bigFlower(c, x, y, 20, 1, '#e86a8a', '#fbe8ee'); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which painter is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Painters = GG.dr.kit('painters', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.opening = opening; SET.shining = shining; SET.dotting = dotting; SET.growing = growing;
  GG.pickTable(SET, {
    key: 'painters', pre: 'xa', per: PER_DAY, order: order, qs: QS, facts: GG.PAINTERS_FACTS, next: 'nextCard',
    intro: 'Claude Monet, Johannes Vermeer, Georges Seurat and Georgia O\u2019Keeffe are four famous painters.',
    q: 'Which painter is it?',
    run: 'Off to find out\u2026', more: 'And a question about famous painters:',
    at: 'the painters board'
  });
  GG.tableBase(SET, { label: ['PAINTERS', 'painters board'], prompt: ['Tap to look at the painters', 'Tap to look at today\u2019s painter cards'], spot: [352, -1180, 300, 14, true, 2], key: 'painters', pre: 'xa', hint: 'Near here there is a painters board. Is each card about Claude Monet, Johannes Vermeer, Georges Seurat or Georgia O\u2019Keeffe?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a framed picture of a flower on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.lineCap = 'round'; c.lineJoin = 'round';
      backdrop(c, -13, -45, 26, 24, '#f8e4ec', '#f0d0dc');
      bigFlower(c, 0, -33, 16, 1, '#e86a8a', '#fbe8ee');
      frame(c, -13, -45, 26, 24, 2.4);
    }], draw: ['xa-stage', GG.dr.scene(SET, 'screen-painters', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
