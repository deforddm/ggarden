/* Guin's Garden - v1.428: Swan, goose, mallard or eider?

   A water birds board: four birds of the duck family, the mute swan, the
   Canada goose, the mallard and the common eider. Each day three cards
   come up, each about one of them, and she says which bird it is about. On
   the board on the right, the card's bird comes to life: a tired cygnet
   climbs onto its parent's back, Canada geese fly over in a V, a line of
   ducklings follows their mother across the pond, and eider ducklings
   bob along together with their mothers.

   Sources (Wikipedia):
   - Mute swan: one of the heaviest flying birds alive, 140 to 160 cm
     long, with a 200 to 240 cm wingspan; called mute as it is less vocal
     than other swans, and it hisses at intruders; a bright orange beak with
     a black knob on top, larger in males; busking, the neck curved back and
     wings half raised, is a threat display; cygnets are not bright white,
     and tired cygnets may climb onto a parent's back on the water; they are
     monogamous and often reuse the same nest each year; the British monarch
     keeps the right to own all unmarked mute swans in open water.
   - Swan upping: each year in the third week of July, mute swans on the
     River Thames are caught, ringed and let go; the Crown's swan uppers
     and those of the Vintners and the Dyers row up the river in skiffs,
     and weigh and measure the cygnets.
   - Canada goose: a black head and neck, white cheeks and a brown body;
     the male's call is a honk and the female's a hrink; they fly in a V,
     about 1 km up, to migrate; brought to Britain in the late 17th century
     for King James II's collection of water birds in St James's Park; the
     young stay with their parents until after the spring migration, when
     they go back to where they hatched; the oldest on record, tagged in
     Ohio in 1969, was 33.
   - Mallard: the male has a glossy bottle-green head and a white collar;
     the female has the deep quack
     thought of as a duck's call, the male's is quieter; found across the
     Northern and Southern Hemispheres; imprinting keeps ducklings near the
     mother.
   - Common eider: the largest of the four eiders; the male black and white
     with a green nape, the female brown; its nest is lined with eiderdown,
     which can be gathered after the ducklings leave with no harm to the
     birds; along the northern coasts of Europe, North America and eastern
     Siberia; females team up in creches to look after the ducklings; it
     can fly at up to 113 km/h; also called St Cuthbert's duck, with a
     famous colony on the Farne Islands, in Northumberland.
   - Eiderdown: a duvet, a kind of quilt, traditionally filled with eider
     down.
   (The mallard's blue wing patch is already in the feathers' notes, and
   that most farm ducks come from mallards in the mallard's own notes, so
   both are left out here.)

   Other files: index.html (#screen-waterfowl), css/style.css (#xf-stage),
   src/data/changelog.js and the notebook's topic list (Kinds of
   animal). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,70,90,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10695;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'swa', name: 'Mute swan', short: 'Swan', secret: 'A knob on its beak' },
    { id: 'goo', name: 'Canada goose', short: 'Goose', secret: 'White cheeks' },
    { id: 'mal', name: 'Mallard', short: 'Mallard', secret: 'A green head' },
    { id: 'eid', name: 'Common eider', short: 'Eider', secret: 'Black and white' }
  ];
  var CARDS = [
    { id: 'quietswan', k: 'swa', name: 'A quiet one', ask: 'It is named for being quiet, as it calls less than other swans, though it hisses at birds that come too close.',
      says: 'Mute swan! Mute means quiet.' },
    { id: 'swanupping', k: 'swa', name: 'Up the Thames', ask: 'In the third week of each July, people row up the River Thames in little boats to weigh and measure the young of this bird.',
      says: 'Mute swan! It is called swan upping.' },
    { id: 'ridingback', k: 'swa', name: 'A ride on its back', ask: 'When its young get tired on the water, they may climb onto the back of a parent for a ride.',
      says: 'Mute swan! Its young are called cygnets.' },
    { id: 'flyingv', k: 'goo', name: 'Flying in a V', ask: 'When they migrate, these birds fly in a V shape, about 1 km up.',
      says: 'Canada goose! You can hear them honking as they go.' },
    { id: 'honkhrink', k: 'goo', name: 'Honk and hrink', ask: 'The male of this bird calls with a honk, and the female with a hrink.',
      says: 'Canada goose! Its head and neck are black, with white cheeks.' },
    { id: 'royalpark', k: 'goo', name: 'For a king\u2019s park', ask: 'In the late 17th century, these birds were brought to Britain for King James II\u2019s water birds in St James\u2019s Park.',
      says: 'Canada goose! St James\u2019s Park is in London.' },
    { id: 'thequack', k: 'mal', name: 'The famous quack', ask: 'The female of this duck has the deep quack that people think of as a duck\u2019s call, and the male\u2019s is quieter.',
      says: 'Mallard! The male has a glossy green head.' },
    { id: 'whitecollar', k: 'mal', name: 'A white collar', ask: 'The drake of this duck has a thin white collar round his neck, just below his glossy bottle-green head.',
      says: 'Mallard! The female is mottled brown.' },
    { id: 'closetomum', k: 'mal', name: 'Close to mum', ask: 'Its ducklings stay close to their mother, because of something called imprinting.',
      says: 'Mallard! The ducklings follow her in a line.' },
    { id: 'quiltdown', k: 'eid', name: 'Down for a quilt', ask: 'Its soft down lines its nest, and a kind of quilt, filled with that down, is named after it.',
      says: 'Common eider! The quilt is called an eiderdown.' },
    { id: 'cuthbert', k: 'eid', name: 'St Cuthbert\u2019s duck', ask: 'It is also called St Cuthbert\u2019s duck, and a famous colony of them lives on the Farne Islands, in England.',
      says: 'Common eider! The Farne Islands are off Northumberland.' },
    { id: 'creche', k: 'eid', name: 'Ducklings together', ask: 'The mothers of this sea duck team up to look after all their ducklings together, in groups called creches.',
      says: 'Common eider! They share the work of bringing them up.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'heavyq', q: 'The mute swan is one of the heaviest birds alive that can do what?',
      opts: ['Fly', 'Swim', 'Sing'], right: 0,
      why: 'It is one of the heaviest birds alive that can fly.' },
    { id: 'wingq', q: 'About how wide are a mute swan\u2019s wings, from tip to tip?',
      opts: ['Over 2 metres', 'About 50 cm', 'About 10 cm'], right: 0,
      why: 'A mute swan\u2019s wings are 200 to 240 cm across, so over 2 metres.' },
    { id: 'buskq', q: 'When a mute swan curves its neck back and half raises its wings, to warn others off, what is the pose called?',
      opts: ['Busking', 'Dancing', 'Sleeping'], right: 0,
      why: 'The pose is called busking.' },
    { id: 'cygnetq', q: 'What are a swan\u2019s young called?',
      opts: ['Cygnets', 'Goslings', 'Ducklings'], right: 0,
      why: 'Young swans are called cygnets. They are not the bright white of the grown-ups.' },
    { id: 'gooseupq', q: 'About how high do Canada geese fly when they migrate?',
      opts: ['About 1 km', 'About 1 m', 'About 1 cm'], right: 0,
      why: 'They migrate about 1 km up, in their V.' },
    { id: 'oldgooseq', q: 'The oldest Canada goose on record, tagged in Ohio in 1969, reached what age?',
      opts: ['33', '13', '3'], right: 0,
      why: 'She was 33 years old.' },
    { id: 'eiderfastq', q: 'How fast can a common eider fly?',
      opts: ['Up to 113 km/h', 'Up to 11 km/h', 'Up to 1 km/h'], right: 0,
      why: 'It can fly at up to 113 km/h, which is 70 mph.' },
    { id: 'eidercolq', q: 'What colours is a male common eider?',
      opts: ['Black and white', 'Orange and purple', 'Blue and pink'], right: 0,
      why: 'The male is black and white, with a green patch at the back of his neck. The female is brown.' }
  ];
  GG.WATERFOWL_FACTS = [
    'The mute swan is one of the heaviest birds that can fly, with wings 200 to 240 cm across.',
    'A mute swan\u2019s beak is bright orange, with a black knob on top that is bigger in males.',
    'Mute swans stay with one mate, and often use the same nest again each year, mending it as needed.',
    'The British monarch has the right to own every unmarked mute swan on open water.',
    'At swan upping, the swan uppers of the Crown, the Vintners and the Dyers row up the Thames in boats called skiffs.',
    'A Canada goose has a black head and neck, white cheeks and a brown body.',
    'Young Canada geese stay with their parents until after the spring migration, when they all go back to where the young hatched.',
    'Mallards live across both the Northern and the Southern Hemispheres.',
    'A mute swan is 140 to 160 cm long, from its beak to its tail.',
    'The common eider is the largest of the four kinds of eider.',
    'A male common eider is black and white, with a green patch at the back of his neck. The female is brown.',
    'Common eiders live along the northern coasts of Europe, North America and eastern Siberia.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#8ac4ec', SKY1 = '#dcf0fa', WATER = '#4a9ac8', WATERD = '#3a82b0', WATERL = 'rgba(255,255,255,0.45)', GRASS = '#7ab85a', REED = '#5a8a3a',
    SWAN = '#fbfbf6', SWAND = '#dcdcd4', BILLO = '#f08a2e', CYG = '#a8a49c', GOOSEB = '#8a6a4a', GOOSEL = '#d8ccb4', BLACK = '#26262a',
    MGREEN = '#1e7a4a', MGREY = '#b8b4ac', MCHEST = '#8a4a3a', HEN = '#a07a52', HEND = '#7a5a3a', DUCKY = '#e8c860', DUCKD = '#a88a3a', EIDF = '#8a6448';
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
  /* water from y down, with a few ripples */
  function water(c, x, y, w, h) {
    backdrop(c, x, y, w, h, WATER, WATERD);
    nib(c, WATERL, 1.2);
    for (var i = 0; i < 6; i++) { var rx = x + ((i * 47) % Math.max(1, w - 20)) + 8, ry = y + 8 + ((i * 23) % Math.max(1, h - 10)); sline(c, rx, ry, rx + 12, ry); }
  }
  /* a bird of the duck family floating on the water, its waterline middle at (x, y), s big, facing right if dir > 0;
     kind: swan, cygnet, goose, drake, hen, duckling, eiderm, eiderf or white */
  function bird(c, kind, x, y, s, dir) {
    c.save(); c.translate(x, y); c.scale((dir || 1) * s, s);
    var P = {
      swan: { b: SWAN, bd: SWAND, rx: 16, ry: 7, neck: SWAN, head: SWAN, bill: BILLO, nl: 24, nw: 3.6, hr: 3.6 },
      cygnet: { b: CYG, bd: '#8a867e', rx: 9, ry: 5, neck: CYG, head: CYG, bill: '#5a5652', nl: 9, nw: 3, hr: 3.2 },
      goose: { b: GOOSEB, bd: '#6a4e36', rx: 14, ry: 6.5, neck: BLACK, head: BLACK, bill: BLACK, nl: 16, nw: 3.8, hr: 3.6, cheek: '#ffffff', chest: GOOSEL },
      drake: { b: MGREY, bd: '#948e86', rx: 11, ry: 5.4, neck: MGREEN, head: MGREEN, bill: '#e8c83a', nl: 6.5, nw: 4.4, hr: 3.8, collar: '#ffffff', chest: MCHEST, tail: BLACK },
      hen: { b: HEN, bd: HEND, rx: 10.5, ry: 5.2, neck: HEN, head: HEN, bill: '#e08a3a', nl: 6.5, nw: 3.4, hr: 3.4, stripe: HEND },
      white: { b: '#fbfaf2', bd: '#dedcd0', rx: 11, ry: 5.6, neck: '#fbfaf2', head: '#fbfaf2', bill: '#f0a03a', nl: 7, nw: 3.6, hr: 3.6 },
      duckling: { b: DUCKY, bd: DUCKD, rx: 5, ry: 3.4, neck: DUCKY, head: DUCKY, bill: '#5a4a2e', nl: 3, nw: 2.6, hr: 2.6, stripe: DUCKD },
      eiderm: { b: '#ffffff', bd: BLACK, rx: 13, ry: 6, neck: '#ffffff', head: '#ffffff', bill: '#a8b896', nl: 6, nw: 4, hr: 4, cap: BLACK, nape: '#8ac89a', belly: BLACK },
      eiderf: { b: EIDF, bd: '#6a4a34', rx: 12.5, ry: 5.8, neck: EIDF, head: EIDF, bill: '#5a5a4a', nl: 5.5, nw: 4, hr: 3.9, bars: '#5a3e2a' }
    }[kind] || null;
    if (!P) { c.restore(); return; }
    /* the body, with its darker underside in the water */
    c.fillStyle = P.bd; ell(c, 0, -P.ry * 0.25, P.rx, P.ry * 0.85);
    c.fillStyle = P.b; ell(c, -0.5, -P.ry * 0.6, P.rx * 0.98, P.ry * 0.8);
    if (P.belly) { c.fillStyle = P.belly; c.beginPath(); c.ellipse(0, -P.ry * 0.15, P.rx * 0.92, P.ry * 0.45, 0, 0, Math.PI); c.fill(); }
    if (P.chest) { c.fillStyle = P.chest; ell(c, P.rx * 0.62, -P.ry * 0.55, P.rx * 0.36, P.ry * 0.62); }
    if (P.bars) { c.globalAlpha = 0.45; nib(c, P.bars, 0.8); for (var i = -1; i <= 1; i++) { c.beginPath(); c.arc(i * P.rx * 0.36, -P.ry * 0.3, P.ry * 0.55, Math.PI * 1.15, Math.PI * 1.55); c.stroke(); } c.globalAlpha = 1; }
    /* the tail, raised at the back */
    c.fillStyle = P.tail || P.b; poly(c, [[-P.rx * 0.8, -P.ry * 0.9], [-P.rx * 1.18, -P.ry * 1.45], [-P.rx * 0.95, -P.ry * 0.3]]); c.fill();
    if (kind === 'drake') { nib(c, BLACK, 0.9); c.beginPath(); c.arc(-P.rx * 1.02, -P.ry * 1.35, 1.2, Math.PI, TAU); c.stroke(); }
    /* the wing, folded */
    c.fillStyle = 'rgba(0,0,0,0.08)'; c.beginPath(); c.ellipse(-P.rx * 0.1, -P.ry * 0.75, P.rx * 0.6, P.ry * 0.45, -0.08, 0, TAU); c.fill();
    /* the neck and the head */
    var nx = P.rx * 0.7, ny = -P.ry * 0.9, hx, hy;
    nib(c, P.neck, P.nw);
    if (kind === 'swan') {
      hx = nx + 3; hy = ny - P.nl;
      c.beginPath(); c.moveTo(nx - 2, ny + 1); c.bezierCurveTo(nx + 8, ny - 6, nx - 6, ny - P.nl * 0.7, hx - 1, hy); c.stroke();
    } else { hx = nx + P.nl * 0.18; hy = ny - P.nl; sline(c, nx - 1, ny + 1, hx, hy); }
    c.fillStyle = P.head; circ(c, hx, hy, P.hr);
    if (P.cap) { c.fillStyle = P.cap; c.beginPath(); c.arc(hx, hy, P.hr, Math.PI * 1.05, Math.PI * 1.75); c.lineTo(hx, hy); c.fill(); c.fillStyle = P.nape; ell(c, hx - P.hr * 0.6, hy + P.hr * 0.3, P.hr * 0.45, P.hr * 0.5); }
    if (P.collar) { var qx = nx - 1 + (hx - nx + 1) * 0.3, qy = ny + 1 + (hy - ny - 1) * 0.3; nib(c, P.collar, 1.2); sline(c, qx - P.nw * 0.5, qy + 0.3, qx + P.nw * 0.5, qy - 0.3); }
    if (P.cheek) { c.fillStyle = P.cheek; ell(c, hx - 0.6, hy + P.hr * 0.45, P.hr * 0.72, P.hr * 0.5, 0.35); }
    if (P.stripe) { nib(c, P.stripe, 0.7); sline(c, hx - P.hr * 0.8, hy - P.hr * 0.05, hx + P.hr * 0.8, hy - P.hr * 0.15); }
    /* the beak, and on the swan its black knob */
    c.fillStyle = P.bill;
    if (kind === 'swan') { poly(c, [[hx + P.hr * 0.5, hy - P.hr * 0.5], [hx + P.hr * 2.2, hy + P.hr * 0.4], [hx + P.hr * 2.1, hy + P.hr * 0.8], [hx + P.hr * 0.6, hy + P.hr * 0.6]]); c.fill(); c.fillStyle = BLACK; ell(c, hx + P.hr * 0.75, hy - P.hr * 0.45, P.hr * 0.42, P.hr * 0.35); }
    else if (kind === 'eiderm' || kind === 'eiderf') { poly(c, [[hx + P.hr * 0.3, hy - P.hr * 0.75], [hx + P.hr * 2.0, hy + P.hr * 0.35], [hx + P.hr * 1.9, hy + P.hr * 0.75], [hx + P.hr * 0.6, hy + P.hr * 0.6]]); c.fill(); }
    else { GG.roundRect(c, hx + P.hr * 0.55, hy - P.hr * 0.05, P.hr * 1.45, P.hr * 0.62, P.hr * 0.3); c.fill(); }
    /* the eye */
    c.fillStyle = kind === 'goose' ? '#5a5a5a' : '#22201c'; circ(c, hx + P.hr * 0.25, hy - P.hr * 0.25, Math.max(0.5, P.hr * 0.17));
    if (kind === 'goose') { c.fillStyle = '#ffffff'; circ(c, hx + P.hr * 0.28, hy - P.hr * 0.3, P.hr * 0.06); }
    c.restore();
  }
  /* a Canada goose in flight, seen from the side, its middle at (x, y), s big, its wings at phase p, facing right */
  function flyingGoose(c, x, y, s, p) {
    c.save(); c.translate(x, y); c.scale(s, s);
    var up = Math.sin((p || 0) * TAU);
    c.fillStyle = '#6a4e36'; poly(c, [[-2, -1], [-10, -2 - up * 9], [-4, -1 - up * 9], [4, -1]]); c.fill();
    c.fillStyle = GOOSEB; ell(c, 0, 0, 9, 3.4);
    c.fillStyle = GOOSEL; ell(c, 4, 0.6, 3.6, 2.2);
    nib(c, BLACK, 1.8); sline(c, 7, -0.6, 14, -1.6);
    c.fillStyle = BLACK; circ(c, 15, -1.8, 2); poly(c, [[16.4, -2.6], [19, -1.8], [16.4, -0.9]]); c.fill();
    c.fillStyle = '#ffffff'; ell(c, 14.8, -1.2, 1, 0.7);
    c.fillStyle = BLACK; poly(c, [[-9, -0.6], [-13, -1.8], [-12, 1], [-9, 0.8]]); c.fill();
    c.fillStyle = '#8a6a4a'; poly(c, [[-1, 0], [-7, 1 + up * 6], [-2, 1.2 + up * 5], [4, 0.5]]); c.fill();
    c.restore();
  }
  /* a rowing skiff with two swan uppers in it, its middle at (x, y), s big */
  function skiff(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#8a5a34'; poly(c, [[-26, -4], [26, -6], [20, 3], [-20, 3]]); c.fill();
    c.fillStyle = '#c84a3a'; c.fillRect(-25, -5, 50, 2);
    [[-9, '#c84a3a'], [9, '#f4f0e6']].forEach(function (R) {
      c.fillStyle = R[1]; GG.roundRect(c, R[0] - 3.5, -16, 7, 11, 2); c.fill();
      c.fillStyle = '#e8b894'; circ(c, R[0], -19, 3.4);
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(R[0], -20, 3.6, Math.PI, TAU); c.fill();
      nib(c, '#c8a46a', 1.2); sline(c, R[0] - 2, -10, R[0] - 14, 6);
    });
    c.restore();
  }
  /* reeds at the water's edge, from x along w, their feet at y */
  function reeds(c, x, y, w, h) {
    nib(c, REED, 1.6);
    for (var i = 0; i < w; i += 7) { var hh = h * (0.7 + ((i * 13) % 7) / 20); c.beginPath(); c.moveTo(x + i, y); c.quadraticCurveTo(x + i + 2, y - hh * 0.6, x + i + 1, y - hh); c.stroke(); }
  }
  /* a soft white cloud, its middle at (x, y), s big */
  function cloud(c, x, y, s) { c.fillStyle = 'rgba(255,255,255,0.92)'; circ(c, x, y, 8 * s); circ(c, x + 9 * s, y + 2 * s, 6 * s); circ(c, x - 9 * s, y + 2 * s, 6 * s); ell(c, x, y + 5 * s, 16 * s, 4 * s); }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'quietswan') {
      sky(c, 18, 54, 184, 248); water(c, 18, 200, 184, 102); reeds(c, 150, 202, 52, 40);
      bird(c, 'swan', 100, 222, 3.0, 1);
      tag(c, 'a quiet one', 110, 282);
    } else if (id === 'swanupping') {
      sky(c, 18, 54, 184, 248); c.fillStyle = GRASS; c.fillRect(18, 150, 184, 26); water(c, 18, 172, 184, 130);
      skiff(c, 82, 216, 1.6);
      bird(c, 'swan', 160, 246, 1.5, -1); bird(c, 'cygnet', 130, 252, 1.4, -1);
      box(c, 'July', 150, 98, 70);
      tag(c, 'up the Thames', 110, 282);
    } else if (id === 'ridingback') {
      sky(c, 18, 54, 184, 248); water(c, 18, 200, 184, 102);
      bird(c, 'swan', 104, 226, 3.0, 1);
      bird(c, 'cygnet', 86, 196, 1.3, 1);
      bird(c, 'cygnet', 166, 238, 1.4, 1);
      tag(c, 'a ride on its back', 110, 282);
    } else if (id === 'flyingv') {
      sky(c, 18, 54, 184, 248); cloud(c, 54, 230, 1.4); cloud(c, 160, 250, 1.2);
      for (i = 0; i < 4; i++) { flyingGoose(c, 156 - i * 28, 110 - i * 14, 1.2, i * 0.2); if (i) flyingGoose(c, 156 - i * 28, 110 + i * 14, 1.2, i * 0.2 + 0.1); }
      box(c, '1 km up', 70, 196, 90);
      tag(c, 'flying in a V', 110, 282);
    } else if (id === 'honkhrink') {
      sky(c, 18, 54, 184, 248); c.fillStyle = GRASS; c.fillRect(18, 180, 184, 30); water(c, 18, 206, 184, 96);
      bird(c, 'goose', 62, 236, 2.2, 1); bird(c, 'goose', 158, 240, 2.0, -1);
      box(c, 'honk', 62, 120, 66); box(c, 'hrink', 158, 120, 70);
      tag(c, 'honk and hrink', 110, 282);
    } else if (id === 'royalpark') {
      sky(c, 18, 54, 184, 248); c.fillStyle = GRASS; c.fillRect(18, 170, 184, 40); water(c, 18, 206, 184, 96);
      /* trees in the park, and a crown */
      c.fillStyle = '#5a8a3a'; circ(c, 44, 150, 22); circ(c, 176, 146, 24); c.fillStyle = '#7a5434'; c.fillRect(41, 166, 6, 14); c.fillRect(173, 164, 6, 14);
      c.fillStyle = GOLD; poly(c, [[86, 112], [86, 86], [98, 100], [110, 80], [122, 100], [134, 86], [134, 112]]); c.fill();
      c.fillStyle = '#c84a3a'; circ(c, 110, 104, 4);
      bird(c, 'goose', 104, 244, 2.4, 1);
      tag(c, 'for a king\u2019s park', 110, 282);
    } else if (id === 'thequack') {
      sky(c, 18, 54, 184, 248); water(c, 18, 196, 184, 106); reeds(c, 18, 198, 40, 38);
      bird(c, 'hen', 112, 232, 3.0, 1);
      box(c, 'quack', 150, 122, 80);
      tag(c, 'the famous quack', 110, 282);
    } else if (id === 'whitecollar') {
      sky(c, 18, 54, 184, 248); c.fillStyle = GRASS; c.fillRect(18, 160, 184, 30); water(c, 18, 186, 184, 116); reeds(c, 160, 188, 42, 36);
      bird(c, 'drake', 100, 236, 4.2, 1);
      tag(c, 'a white collar', 110, 282);
    } else if (id === 'closetomum') {
      sky(c, 18, 54, 184, 248); water(c, 18, 170, 184, 132);
      bird(c, 'hen', 150, 214, 2.2, 1);
      for (i = 0; i < 5; i++) bird(c, 'duckling', 116 - i * 20, 222 + (i % 2) * 6, 1.5, 1);
      tag(c, 'close to mum', 110, 282);
    } else if (id === 'quiltdown') {
      backdrop(c, 18, 54, 184, 248, '#f4ecdc', '#e2d4bc');
      /* a bed with a puffy quilt, and a little downy feather */
      c.fillStyle = '#8a5a34'; c.fillRect(30, 150, 10, 110); c.fillRect(180, 190, 10, 70);
      c.fillStyle = '#ffffff'; GG.roundRect(c, 40, 170, 50, 26, 10); c.fill();
      c.fillStyle = '#8ab8e0'; GG.roundRect(c, 40, 192, 146, 48, 16); c.fill();
      c.fillStyle = '#a8cce8'; for (i = 0; i < 4; i++) { GG.roundRect(c, 48 + i * 34, 198, 30, 36, 12); c.fill(); }
      c.fillStyle = '#7a4a2a'; c.fillRect(36, 240, 152, 8);
      /* a little tuft of soft down */
      c.fillStyle = 'rgba(160,150,130,0.35)'; [[150, 122, 9], [138, 118, 7], [162, 116, 7], [146, 108, 7], [158, 128, 6]].forEach(function (q) { circ(c, q[0] + 1, q[1] + 1.5, q[2]); });
      c.fillStyle = '#fbf8f0'; [[150, 122, 9], [138, 118, 7], [162, 116, 7], [146, 108, 7], [158, 128, 6]].forEach(function (q) { circ(c, q[0], q[1], q[2]); });
      tag(c, 'down for a quilt', 110, 282);
    } else if (id === 'cuthbert') {
      sky(c, 18, 54, 184, 248); water(c, 18, 150, 184, 152);
      c.fillStyle = '#8a8a7a'; ell(c, 60, 156, 40, 10); ell(c, 164, 160, 30, 8); c.fillStyle = '#7ab85a'; ell(c, 60, 150, 34, 6); ell(c, 164, 155, 24, 5);
      bird(c, 'eiderm', 70, 226, 2.4, 1); bird(c, 'eiderf', 150, 240, 2.3, -1);
      tag(c, 'St Cuthbert\u2019s duck', 110, 282);
    } else if (id === 'creche') {
      sky(c, 18, 54, 184, 248); water(c, 18, 150, 184, 152);
      bird(c, 'eiderf', 56, 196, 1.9, 1); bird(c, 'eiderf', 160, 204, 1.9, -1); bird(c, 'eiderf', 110, 250, 1.9, 1);
      var D = [[86, 214], [104, 206], [124, 214], [140, 224], [76, 236], [98, 230], [132, 244], [154, 236], [62, 252]];
      D.forEach(function (p, k) { bird(c, 'duckling', p[0], p[1], 1.2, k % 3 ? 1 : -1); });
      tag(c, 'ducklings together', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1e465a';
  var IX = { swa: 238, goo: 284, mal: 330, eid: 376 }, IY = 86;
  var WX = { swa: 222, goo: 310, mal: 222, eid: 310 }, WY = { swa: 140, goo: 140, mal: 206, eid: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* how far the tired cygnet has climbed onto its parent's back, from 0 to 1 */
  function boarding(f) { return ease(clamp(((+f || 0) - 0.1) / 0.6, 0, 1)); }
  /* how far across the sky the geese have flown, from 0 to 1 */
  function flying(f) { return clamp(((+f || 0) - 0.02) / 0.9, 0, 1); }
  /* how far across the pond the mother and her ducklings have swum, from 0 to 1 */
  function following(f) { return clamp(((+f || 0) - 0.02) / 0.9, 0, 1); }
  /* how far the eiders and their ducklings bob up and down, from -1 to 1 */
  function bobbing(f) { return Math.sin((+f || 0) * TAU); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, u, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    sky(c, x, y, WW, WH);
    if (k === 'swa') {
      water(c, x, y + 36, WW, 26);
      u = lit ? boarding(f) : 1;
      bird(c, 'swan', x + 40, y + 50, 1.15, 1);
      /* the cygnet swims up from behind, then sits on its back */
      var cx = x + 14 + u * 18, cy = y + 52 - u * 14;
      bird(c, 'cygnet', cx, cy, 0.6, 1);
    } else if (k === 'goo') {
      cloud(c, x + 20, y + 48, 0.5);
      u = lit ? flying(f) : 0.55;
      var gx = x - 20 + u * 110;
      for (i = 0; i < 3; i++) { flyingGoose(c, gx - i * 12, y + 26 - i * 6, 0.55, (lit ? f * 3 : 0) + i * 0.2); if (i) flyingGoose(c, gx - i * 12, y + 26 + i * 6, 0.55, (lit ? f * 3 : 0) + i * 0.2 + 0.1); }
    } else if (k === 'mal') {
      water(c, x, y + 26, WW, 36);
      u = lit ? following(f) : 0.6;
      var mx = x + 20 + u * 50;
      bird(c, 'hen', mx, y + 44, 0.85, 1);
      for (i = 0; i < 4; i++) bird(c, 'duckling', mx - 16 - i * 9, y + 46 + (i % 2) * 2 + Math.sin((lit ? f * 12 : 0) + i) * 0.6, 0.6, 1);
    } else {
      water(c, x, y + 22, WW, 40);
      u = lit ? bobbing(f) : 0;
      bird(c, 'eiderf', x + 18, y + 40 + u * 1.2, 0.75, 1);
      bird(c, 'eiderf', x + 66, y + 44 - u * 1.2, 0.75, -1);
      for (i = 0; i < 5; i++) bird(c, 'duckling', x + 32 + i * 6, y + 50 + (i % 2) * 4 + Math.sin(u * 2 + i) * 1.1, 0.55, i % 2 ? -1 : 1);
    }
    c.restore();
  }
  var SAY = { swa: 'all aboard', goo: 'in a V', mal: 'follow me', eid: 'all together' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-waterfowl', BG, 0.6, function (e2) {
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
    sky(c, x - 15, y - 15, 30, 30); water(c, x - 15, y + 5, 30, 10);
    if (k === 'swa') bird(c, 'swan', x - 1, y + 9, 0.62, 1);
    else if (k === 'goo') bird(c, 'goose', x - 2, y + 9, 0.7, 1);
    else if (k === 'mal') bird(c, 'drake', x - 2, y + 9, 0.9, 1);
    else bird(c, 'eiderm', x - 2, y + 9, 0.8, 1);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which bird is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Waterfowl = GG.dr.kit('waterfowl', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.boarding = boarding; SET.flying = flying; SET.following = following; SET.bobbing = bobbing;
  GG.pickTable(SET, {
    key: 'waterfowl', pre: 'xf', per: PER_DAY, order: order, qs: QS, facts: GG.WATERFOWL_FACTS, next: 'nextCard',
    intro: 'The mute swan, the Canada goose, the mallard and the common eider are four birds of the duck family.',
    q: 'Which bird is it?',
    run: 'Off to find out\u2026', more: 'And a question about water birds:',
    at: 'the water birds board'
  });
  GG.tableBase(SET, { label: ['WATER BIRDS', 'water birds board'], prompt: ['Tap to look at the water birds', 'Tap to look at today\u2019s water bird cards'], spot: [355, 1180, -300, 14, true, 2], key: 'waterfowl', pre: 'xf', hint: 'Near here there is a water birds board. Is each card about a mute swan, a Canada goose, a mallard or a common eider?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a swan on the water on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      sky(c, -15, -47, 30, 28); water(c, -15, -30, 30, 11);
      c.lineCap = 'round'; c.lineJoin = 'round';
      bird(c, 'swan', 0, -24, 0.6, 1);
    }], draw: ['xf-stage', GG.dr.scene(SET, 'screen-waterfowl', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
