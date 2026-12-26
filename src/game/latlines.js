/* Guin's Garden - v1.260: Equator, tropic or polar circle?

   A globe board: on the left of the card, a picture of something about one
   of the lines drawn round the Earth, like the middle line at 0 degrees,
   the Sun right overhead at a solstice or a snowy night when the Sun never
   rises; on the right, a dark board with a globe and three little signs
   along the top. Each day three cards come up, one at a time, out of
   twelve, and she says which kind of line it is about. Then a gold
   Equator runs right round the turning globe, a gold sunbeam lands right
   overhead on the tropics, or a little gold Sun circles above the polar
   circle without ever setting.
   Every fact was checked (December 2026):
   - National Geographic Education, "Equator": at 0 degrees latitude,
     halfway between the poles, it divides the planet into a northern
     hemisphere and a southern hemisphere; the distance round the Earth at
     the Equator is 40,075 kilometres; twice a year, at the spring and
     autumn equinoxes, the Sun passes directly over the Equator; the change
     from day to night takes only a few minutes, and sunrise and sunset
     there are the fastest on Earth; because Earth bulges at the Equator,
     Mount Chimborazo in Ecuador, not Mount Everest, is the point farthest
     from Earth's centre, though measured from sea level Everest is higher.
   - National Geographic Education, "Latitude": the Tropic of Cancer is at
     23 degrees 26 minutes north and its twin, the Tropic of Capricorn, at
     the same south; the tropics mark the northernmost and southernmost
     latitudes where the Sun can be directly overhead.
   - National Geographic Education, "Solstice": the Sun's vertical rays
     strike the Tropic of Cancer, 23.5 degrees north of the Equator, at the
     June solstice, and the Tropic of Capricorn, 23.5 degrees south, at the
     December solstice; polar night is a lack of sunlight at all hours at
     certain times of the year in Arctic and Antarctic regions.
   - IAU Office of Astronomy for Education glossary, "Arctic Circle": the
     polar circles are at 66 degrees 33 minutes north (the Arctic Circle)
     and south (the Antarctic Circle); polar nights happen around each
     polar region's winter solstice and polar days around its summer
     solstice.
   - EBSCO Research Starters, "Arctic Circle": on the summer solstice the
     Sun does not set in the Arctic Circle; the North Pole has six months
     of darkness and six months of light; the circle moves roughly 15
     metres northward each year, because of changes in Earth's tilt, which
     has nothing to do with climate change.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.latlines = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(10,24,44,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5655;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'equator', name: 'Equator', short: 'Equator', secret: 'The middle line' },
    { id: 'tropic', name: 'Tropic', short: 'Tropic', secret: 'Sun right overhead' },
    { id: 'polar', name: 'Polar circle', short: 'Polar circle', secret: 'Light or dark all day' }
  ];
  var CARDS = [
    { id: 'zero', k: 'equator', name: 'Latitude zero', ask: 'The line at 0 degrees latitude, halfway between the North and South Poles.',
      says: 'Equator! The Equator is at 0 degrees latitude, halfway between the poles.' },
    { id: 'halves', k: 'equator', name: 'Two halves', ask: 'The line that divides the Earth into a northern half and a southern half.',
      says: 'Equator! The Equator divides the Earth into a northern and a southern hemisphere.' },
    { id: 'around', k: 'equator', name: 'The long way round', ask: 'The line that is 40,075 kilometres long, all the way round the Earth.',
      says: 'Equator! The distance round the Earth at the Equator is 40,075 kilometres.' },
    { id: 'quick', k: 'equator', name: 'The quickest sunset', ask: 'The line where sunrise and sunset are the fastest on Earth, and day turns to night in a few minutes.',
      says: 'Equator! Near the Equator, sunrise and sunset are the fastest on Earth.' },
    { id: 'june', k: 'tropic', name: 'The June Sun', ask: 'The line north of the Equator where the Sun is right overhead at the June solstice.',
      says: 'Tropic! At the June solstice the Sun is right overhead at the Tropic of Cancer.' },
    { id: 'december', k: 'tropic', name: 'The December Sun', ask: 'The line south of the Equator where the Sun is right overhead at the December solstice.',
      says: 'Tropic! At the December solstice the Sun is right overhead at the Tropic of Capricorn.' },
    { id: 'angle', k: 'tropic', name: 'About 23.5 degrees', ask: 'The two lines about 23.5 degrees north and south of the Equator.',
      says: 'Tropic! The Tropics of Cancer and Capricorn are about 23.5 degrees north and south of the Equator.' },
    { id: 'farthest', k: 'tropic', name: 'As far as it goes', ask: 'The two lines that mark the farthest north and south the Sun can ever be right overhead.',
      says: 'Tropic! The tropics mark the farthest north and south the Sun can be right overhead.' },
    { id: 'midnight', k: 'polar', name: 'The midnight Sun', ask: 'The line in the far north beyond which the Sun does not set at all on the summer solstice.',
      says: 'Polar circle! On the summer solstice the Sun does not set inside the Arctic Circle.' },
    { id: 'nosun', k: 'polar', name: 'No sunrise at all', ask: 'The line round a region where, at times in winter, there is no sunlight at any hour.',
      says: 'Polar circle! Inside the polar circles there are winter days with no sunlight at all.' },
    { id: 'deg66', k: 'polar', name: 'About 66.5 degrees', ask: 'The two lines about 66.5 degrees north and south of the Equator.',
      says: 'Polar circle! The Arctic and Antarctic Circles are about 66.5 degrees north and south.' },
    { id: 'creeps', k: 'polar', name: 'On the move', ask: 'The line in the far north that moves about 15 metres further north every year.',
      says: 'Polar circle! The Arctic Circle moves about 15 metres north each year, as Earth\u2019s tilt slowly changes.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'zero', q: 'What latitude is the Equator at?',
      opts: ['0 degrees', '90 degrees', '45 degrees'], right: 0,
      why: 'It is the line of 0 degrees latitude, halfway between the poles.' },
    { id: 'halves', q: 'Which line divides the Earth into a northern and a southern hemisphere?',
      opts: ['The Equator', 'The Arctic Circle', 'The Tropic of Cancer'], right: 0,
      why: 'The Equator, halfway between the poles.' },
    { id: 'june', q: 'Where is the Sun right overhead at the June solstice?',
      opts: ['The Tropic of Cancer', 'The Equator', 'The South Pole'], right: 0,
      why: 'Its rays strike straight down on the Tropic of Cancer, 23.5 degrees north.' },
    { id: 'summer', q: 'What happens inside the Arctic Circle on the summer solstice?',
      opts: ['The Sun does not set', 'It snows all day', 'The Moon stays still'], right: 0,
      why: 'The Sun stays up all day and all night.' },
    { id: 'round', q: 'How far is it round the Earth at the Equator?',
      opts: ['40,075 km', '1,000 km', '400,000 km'], right: 0,
      why: '40,075 kilometres, the whole way round.' },
    { id: 'peak', q: 'Which mountain top is farthest from the centre of the Earth?',
      opts: ['Mount Chimborazo', 'Mount Everest', 'Mount Fuji'], right: 0,
      why: 'Earth bulges at the Equator, so Chimborazo in Ecuador sticks out farthest, though Everest is higher above the sea.' },
    { id: 'quick', q: 'Where are sunrise and sunset the fastest on Earth?',
      opts: ['Near the Equator', 'At the poles', 'On the Arctic Circle'], right: 0,
      why: 'Near the Equator, day turns to night in only a few minutes.' },
    { id: 'pole', q: 'How long does the North Pole stay light in summer?',
      opts: ['About six months', 'About one day', 'About one week'], right: 0,
      why: 'It has six months of light and six months of darkness.' }
  ];
  GG.LAT_LINE_FACTS = [
    'The Equator is the line of 0 degrees latitude, halfway between the North and South Poles. It divides the Earth into a northern and a southern hemisphere.',
    'The distance round the Earth at the Equator is 40,075 kilometres.',
    'Twice a year, at the March and September equinoxes, the Sun passes right over the Equator.',
    'Near the Equator, day turns to night in only a few minutes: sunrise and sunset there are the fastest on Earth.',
    'The Earth bulges at the Equator, so the top of Mount Chimborazo in Ecuador is the point farthest from the Earth\u2019s centre, though Mount Everest is higher above the sea.',
    'The Tropic of Cancer is about 23.5 degrees north of the Equator, and the Tropic of Capricorn about 23.5 degrees south.',
    'At the June solstice the Sun is right overhead at the Tropic of Cancer, and at the December solstice at the Tropic of Capricorn. It is never right overhead anywhere farther from the Equator.',
    'The Arctic Circle is about 66.5 degrees north of the Equator, and the Antarctic Circle the same distance south.',
    'Inside the polar circles, the Sun does not set at all around the summer solstice, and does not rise at all around the winter solstice. The North Pole has six months of light and six months of darkness.',
    'The Arctic Circle moves about 15 metres north each year, because the tilt of the Earth slowly changes. It has nothing to do with climate change.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', SKY = '#0c1a30', WHITE = '#ffffff', SEA = '#2f74b8', LAND = '#5fa86a';
  var LAT = { equator: 0, cancer: 23.44, capricorn: -23.44, arctic: 66.56, antarctic: -66.56 };
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  function stars(c, n, seed) {
    var s = seed || 1;
    function R() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
    c.fillStyle = 'rgba(255,255,255,0.65)';
    for (var i = 0; i < n; i++) c.fillRect(20 + R() * 180, 56 + R() * 244, 1.5, 1.5);
  }
  /* where a line of latitude crosses the globe: its height and half width */
  function at(y, r, lat) { var a = lat * Math.PI / 180; return { y: y - r * Math.sin(a), w: r * Math.cos(a) }; }
  /* one line of latitude, as a flat oval seen a little from above */
  function line(c, x, y, r, lat, col, w) {
    var L = at(y, r, lat);
    nib(c, col, w); c.beginPath(); c.ellipse(x, L.y, L.w, L.w * 0.1, 0, 0, Math.PI); c.stroke();
  }
  /* a globe: sea, two patches of land, and its five lines faintly; hl lists the lines drawn in gold */
  function globe(c, x, y, r, hl, spin) {
    c.save();
    c.fillStyle = SEA; circ(c, x, y, r);
    c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
    var s = spin || 0;
    c.fillStyle = LAND;
    for (var i = 0; i < 3; i++) {
      var px = x - r + ((i * 0.8 + s) % 2.4) * r, sz = r * (0.38 - i * 0.06);
      ell(c, px, y - r * (0.38 - i * 0.42), sz, sz * 0.75);
      ell(c, px + sz * 0.6, y - r * (0.38 - i * 0.42) + sz * 0.6, sz * 0.55, sz * 0.5);
    }
    c.restore();
    nib(c, 'rgba(255,255,255,0.35)', 1.5);
    c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
    for (var k in LAT) line(c, x, y, r, LAT[k], 'rgba(255,255,255,0.4)', 1.5);
    (hl || []).forEach(function (h) { line(c, x, y, r, LAT[h], GOLD, 4); });
  }
  function sun(c, x, y, r) { c.fillStyle = 'rgba(255,208,74,0.3)'; circ(c, x, y, r * 1.35); c.fillStyle = '#ffd04a'; circ(c, x, y, r); }
  function arrow(c, x0, y0, x1, y1, col, w) {
    nib(c, col, w); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0), h = 4 + w * 2;
    c.fillStyle = col; poly(c, [x1 + Math.cos(a) * h, y1 + Math.sin(a) * h, x1 + Math.cos(a + 2.3) * h, y1 + Math.sin(a + 2.3) * h, x1 + Math.cos(a - 2.3) * h, y1 + Math.sin(a - 2.3) * h]);
  }
  /* an angle from the centre of the globe up to a line, with its arc */
  function angle(c, x, y, r, lat, txt) {
    var a = lat * Math.PI / 180;
    nib(c, WHITE, 2); sline(c, x, y, x + r, y); sline(c, x, y, x + r * Math.cos(a), y - r * Math.sin(a));
    c.beginPath(); c.arc(x, y, r * 0.42, -a, 0); c.stroke();
    words(c, txt, x + r * 0.62, y - r * Math.sin(a / 2) * 0.62 - 2, 15, WHITE);
  }
  /* snowy ground along the bottom of the picture */
  function snow(c, top) {
    c.fillStyle = '#e8eef4'; c.beginPath(); c.moveTo(18, 302); c.lineTo(18, top + 10); c.quadraticCurveTo(80, top - 8, 120, top + 4); c.quadraticCurveTo(170, top + 14, 202, top); c.lineTo(202, 302); c.closePath(); c.fill();
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    rect(c, SKY, 18, 54, 184, 248);
    if (id !== 'midnight') stars(c, 22, id.length * 13 + id.charCodeAt(0));
    if (id === 'zero') {
      globe(c, 110, 156, 72, ['equator']);
      words(c, '0\u00b0', 110, 140, 16, WHITE);
      words(c, 'latitude 0', 110, 262, 16, WHITE);
    } else if (id === 'halves') {
      globe(c, 110, 166, 74, ['equator']);
      words(c, 'north', 110, 132, 16, WHITE); words(c, 'south', 110, 204, 16, WHITE);
    } else if (id === 'around') {
      globe(c, 110, 150, 70, ['equator']);
      arrow(c, 66, 157, 150, 157, WHITE, 2.5);
      words(c, '40,075 km', 110, 262, 16, WHITE);
    } else if (id === 'quick') {
      globe(c, 56, 100, 28, ['equator']);
      /* a sea horizon with the Sun half gone */
      rect(c, '#1c3c66', 18, 214, 184, 88);
      c.save(); c.beginPath(); c.rect(18, 54, 184, 160); c.clip(); sun(c, 128, 214, 30); c.restore();
      nib(c, WHITE, 2); sline(c, 18, 214, 202, 214);
      words(c, 'day to night', 110, 246, 16, WHITE); words(c, 'in minutes', 110, 270, 16, WHITE);
    } else if (id === 'june' || id === 'december') {
      var lat = id === 'june' ? LAT.cancer : LAT.capricorn, L = at(160, 62, lat);
      globe(c, 128, 160, 62, [id === 'june' ? 'cancer' : 'capricorn']);
      sun(c, 30, L.y, 14);
      arrow(c, 48, L.y, 62, L.y, GOLD, 3);
      words(c, id === 'june' ? 'June' : 'December', 110, 252, 16, WHITE); words(c, 'solstice', 110, 274, 16, WHITE);
    } else if (id === 'angle') {
      globe(c, 96, 166, 72, ['cancer', 'capricorn']);
      angle(c, 96, 166, 72, LAT.cancer, '23.5\u00b0');
      words(c, 'north and south', 110, 272, 16, WHITE);
    } else if (id === 'farthest') {
      globe(c, 110, 160, 70, ['cancer', 'capricorn']);
      var T = at(160, 70, LAT.cancer);
      c.save(); c.beginPath(); c.arc(110, 160, 70, 0, TAU); c.clip();
      c.fillStyle = 'rgba(255,216,74,0.22)'; c.fillRect(110 - 70, T.y, 140, 2 * (160 - T.y));
      c.restore();
      words(c, 'the Sun is never', 110, 250, 15, WHITE); words(c, 'overhead past here', 110, 272, 15, WHITE);
    } else if (id === 'midnight') {
      /* a pale night sky, snow, and the Sun still up, low */
      rect(c, '#2a4a78', 18, 54, 184, 248);
      snow(c, 232);
      sun(c, 140, 196, 16);
      globe(c, 56, 100, 28, ['arctic']);
      words(c, 'midnight', 110, 160, 16, WHITE);
      words(c, 'the Sun is up', 110, 274, 16, '#1c3150');
    } else if (id === 'nosun') {
      snow(c, 236);
      c.fillStyle = '#e8e8f0'; circ(c, 158, 96, 12); c.fillStyle = SKY; circ(c, 163, 92, 10);
      globe(c, 56, 100, 28, ['arctic']);
      words(c, 'midday, but', 110, 168, 16, WHITE); words(c, 'still dark', 110, 190, 16, WHITE);
      words(c, 'no sunrise', 110, 276, 16, '#1c3150');
    } else if (id === 'deg66') {
      globe(c, 96, 172, 72, ['arctic', 'antarctic']);
      angle(c, 96, 172, 72, LAT.arctic, '66.5\u00b0');
      words(c, 'north and south', 110, 274, 16, WHITE);
    } else {
      /* the top of the globe, close up, and the circle creeping north */
      globe(c, 110, 236, 130, ['arctic']);
      arrow(c, 110, 172, 110, 136, WHITE, 3);
      words(c, '15 m a year', 110, 278, 16, WHITE);
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 200, R = 62, BG = '#0e2238';
  var IX = { equator: 252, tropic: 308, polar: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    col = col || '#d8dce8';
    nib(c, col, 2); c.beginPath(); c.arc(x, y, 11, 0, TAU); c.stroke();
    nib(c, col, 3);
    if (k === 'equator') { sline(c, x - 11, y, x + 11, y); return; }
    if (k === 'tropic') { sline(c, x - 10, y - 4, x + 10, y - 4); sline(c, x - 10, y + 4, x + 10, y + 4); return; }
    /* a cap of ice inside each polar circle */
    c.fillStyle = col; c.beginPath(); c.arc(x, y, 11, -2.55, -0.59); c.closePath(); c.fill();
    c.beginPath(); c.arc(x, y, 11, 0.59, 2.55); c.closePath(); c.fill();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, LLT, 'screen-latlines', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1; globe(e2, CX, CY, R, null);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1), L, L2;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = g;
    if (k === 'equator') {
      /* the globe turns, and a gold Equator runs right round it */
      globe(c, CX, CY, R, null, t * 0.25);
      L = at(CY, R, 0);
      nib(c, GOLD, 4); c.beginPath(); c.ellipse(CX, L.y, L.w, L.w * 0.1, 0, 0, Math.PI * clamp(t / 1.2, 0, 1)); c.stroke();
    } else if (k === 'tropic') {
      /* a gold sunbeam lands right overhead on one tropic, then the other */
      var lat = Math.sin(t * 1.2) * LAT.cancer, B = at(CY, R, lat);
      line(c, CX, CY, R, LAT.cancer, GOLD, 4); line(c, CX, CY, R, LAT.capricorn, GOLD, 4);
      c.fillStyle = 'rgba(255,216,74,0.35)'; circ(c, CX - 92, B.y, 13); c.fillStyle = GOLD; circ(c, CX - 92, B.y, 9);
      arrow(c, CX - 78, B.y, CX - R * Math.cos(lat * Math.PI / 180) - 6, B.y, GOLD, 3);
    } else {
      /* a little gold Sun circles above the polar circle, never setting */
      L = at(CY, R, LAT.arctic); L2 = at(CY, R, LAT.antarctic);
      line(c, CX, CY, R, LAT.arctic, GOLD, 4); line(c, CX, CY, R, LAT.antarctic, GOLD, 4);
      var a = t * 1.6, sx = CX + Math.cos(a) * 26, sy = L.y - 7 + Math.sin(a) * 5;
      c.fillStyle = 'rgba(255,216,74,0.35)'; circ(c, sx, sy, 8); c.fillStyle = GOLD; circ(c, sx, sy, 5);
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { equator: 'the middle line', tropic: 'the Sun right overhead', polar: 'light or dark all day' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which line', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var LLT = GG.LatLines = GG.dr.kit('latlines', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = LLT.order, cardOf = LLT.cardOf, kindOf = LLT.kindOf;
  GG.pickTable(LLT, {
    key: 'latlines', pre: 'lq', per: PER_DAY, order: order, qs: QS, facts: GG.LAT_LINE_FACTS, next: 'nextCard',
    intro: 'Three kinds of line go round a globe. The Equator is the middle line, the tropics are as far as the Sun is ever right overhead, and inside the polar circles the Sun can stay up all day, or down all day.',
    q: 'Is it about the Equator, a tropic or a polar circle?',
    run: 'Watch the globe\u2026', more: 'And a question about the lines round the Earth:',
    at: 'the globe board'
  });
  GG.tableBase(LLT, { label: ['GLOBE', 'globe board'], prompt: ['Tap to find out about the lines round the Earth', 'Tap to look at today\u2019s globe cards'], spot: [187, 1180, -300, 9, true, 2], key: 'latlines', pre: 'lq', hint: 'Near here there is a globe board. Is each card about the Equator, a tropic or a polar circle?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little globe with a gold Equator, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = SEA; c.beginPath(); c.arc(0, -31, 11, 0, Math.PI * 2); c.fill();
      c.strokeStyle = GOLD; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-11, -31); c.lineTo(11, -31); c.stroke();
    }], draw: ['lq-stage', GG.dr.scene(LLT, 'screen-latlines', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
