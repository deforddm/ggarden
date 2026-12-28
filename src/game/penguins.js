/* Guin's Garden - v1.343: King, gentoo, chinstrap or macaroni?

   A penguin board: on the left of the card, a picture about one of four
   kinds of penguin from the far south, the king (the second largest, with
   orange-gold on its neck), the gentoo (white patches by its eyes and a
   red-orange beak), the chinstrap (a black band under its chin) or the
   macaroni (orange, tufty plumes for eyebrows); on the right, four
   windows, one for each, where the card's one lights up in gold and its
   penguin waddles and flaps. Each day three cards come up, one at a time,
   out of twelve, and she says which penguin it is. The flightless birds
   board has the emperor penguin; this one has four others, and nothing on
   it is about what penguins catch. Checked (December 2026):
   - British Antarctic Survey, "Antarctic Penguins" (public information
     leaflet, 2017): king penguins are the second largest penguins, about
     94 cm tall and 16 kg, with a striking patch of orange-gold feathers on
     their neck; their woolly-coated chicks were once listed as an entirely
     different species from their parents; a single egg is laid any time
     from November to April, and it can take 10 to 13 months to raise a
     chick, so king penguins raise only two chicks every three years; they
     live on subantarctic islands. Gentoo penguins (about 75 cm, 5.6 kg)
     have the most prominent tail of all penguins, which sticks out behind
     and sweeps from side to side as they walk, white patches from their
     eyes and a bright red-orange beak; when they can, they make a nest of
     pebbles and other objects, and all nests are fiercely defended; they
     dive to 150 m, and can make over 450 dives in 15 hours. Chinstrap
     penguins (about 71 cm, 5 kg) are named after the black band of
     feathers under their chin; they often dive at night, unusually; they
     return each year to the same nest site with the same partner, and
     some islands have colonies of over 100,000 pairs; they live mostly on
     the Antarctic Peninsula. Macaroni penguins (about 71 cm, 5 kg) have
     orange tufty plumes for eyebrows; with an estimated population of over
     six million breeding pairs, they are the most numerous penguins; they
     lay two eggs, the first much smaller than the second, and raise one
     chick.
   - Australian Antarctic Division, "Chinstrap penguin": the narrow band
     of black feathers extends from ear to ear, just below the chin and
     the cheeks.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.penguins = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(26,42,58,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8145;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'kin', name: 'King', short: 'King', secret: 'An orange-gold neck' },
    { id: 'gen', name: 'Gentoo', short: 'Gentoo', secret: 'White eye patches' },
    { id: 'chi', name: 'Chinstrap', short: 'Chinstrap', secret: 'A band under the chin' },
    { id: 'mac', name: 'Macaroni', short: 'Macaroni', secret: 'Tufty orange plumes' }
  ];
  var CARDS = [
    { id: 'big', k: 'kin', name: 'Orange-gold patch', ask: 'The second largest penguin, about 94 cm tall, with a patch of orange-gold feathers on its neck.',
      says: 'King! Kings live on islands in the Southern Ocean, a little warmer than Antarctica.' },
    { id: 'woolly', k: 'kin', name: 'A woolly coat', ask: 'Its woolly-coated chicks were once thought to be a different kind of animal from their parents.',
      says: 'King! Its chicks look nothing like the grown-ups.' },
    { id: 'slow', k: 'kin', name: 'Two in three years', ask: 'Raising one chick can take 10 to 13 months, so a pair raises only two chicks every three years.',
      says: 'King! It lays just one egg at a time.' },
    { id: 'tail', k: 'gen', name: 'A swishing tail', ask: 'It has the most noticeable tail of any penguin, and it sweeps from side to side as it walks.',
      says: 'Gentoo! Its tail sticks out behind it.' },
    { id: 'pebbles', k: 'gen', name: 'A nest of pebbles', ask: 'When it can, it makes a nest of pebbles and other things, and guards it fiercely.',
      says: 'Gentoo! Sometimes it makes do with a scrape in the ground.' },
    { id: 'beak', k: 'gen', name: 'Red-orange beak', ask: 'A penguin with a bright red-orange beak that can make over 450 dives in 15 hours.',
      says: 'Gentoo! It can dive to 150 metres.' },
    { id: 'band', k: 'chi', name: 'A black band', ask: 'A thin band of black feathers runs from ear to ear, just under its chin.',
      says: 'Chinstrap! It is named after that band.' },
    { id: 'night', k: 'chi', name: 'Diving at night', ask: 'Unusually for a penguin, it often dives at night.',
      says: 'Chinstrap! Most of them live on the Antarctic Peninsula.' },
    { id: 'partner', k: 'chi', name: 'The same partner', ask: 'Each year it comes back to the same nest site, with the same partner.',
      says: 'Chinstrap! Some of their colonies have over 100,000 pairs.' },
    { id: 'plumes', k: 'mac', name: 'Tufty eyebrows', ask: 'It has orange, tufty plumes for eyebrows.',
      says: 'Macaroni! Its plumes stick out over its eyes.' },
    { id: 'most', k: 'mac', name: 'Six million pairs', ask: 'With over six million breeding pairs, it is the most numerous penguin of all.',
      says: 'Macaroni! They nest in huge colonies on hillsides.' },
    { id: 'eggs', k: 'mac', name: 'A small first egg', ask: 'It lays two eggs, the first much smaller than the second, and raises one chick.',
      says: 'Macaroni! The bigger egg is the one that hatches.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'second', q: 'Which is the second largest penguin?',
      opts: ['The king penguin', 'The macaroni penguin', 'The chinstrap penguin'], right: 0,
      why: 'It is the king penguin, about 94 cm tall. Only the emperor penguin is bigger.' },
    { id: 'woolly', q: 'Why were king penguin chicks once thought to be a different animal?',
      opts: ['Their woolly coats look so unlike their parents', 'They could fly', 'They were bright green'], right: 0,
      why: 'Their woolly coats look nothing like the grown-ups\u2019 sleek black and white feathers.' },
    { id: 'months', q: 'How long can it take king penguins to raise one chick?',
      opts: ['10 to 13 months', 'About a week and a half', 'Only one afternoon'], right: 0,
      why: 'It can take 10 to 13 months, so a pair raises only two chicks every three years.' },
    { id: 'tail', q: 'What does a gentoo penguin\u2019s tail do as it walks?',
      opts: ['It sweeps from side to side', 'It stays perfectly still', 'It lights up at night'], right: 0,
      why: 'Its tail sticks out behind it and sweeps from side to side.' },
    { id: 'nest', q: 'What does a gentoo penguin make its nest from, when it can?',
      opts: ['Pebbles and other things', 'Snow bricks', 'Leaves from very tall trees'], right: 0,
      why: 'It makes a nest of pebbles and other things, and guards it fiercely.' },
    { id: 'chin', q: 'How did the chinstrap penguin get its name?',
      opts: ['From the black band under its chin', 'From the strap of a diver\u2019s helmet', 'From a famous explorer\u2019s hat'], right: 0,
      why: 'It is named after the thin band of black feathers under its chin.' },
    { id: 'night', q: 'When do chinstrap penguins often dive, unusually for penguins?',
      opts: ['At night', 'Only on Sundays', 'Never at all'], right: 0,
      why: 'They often dive at night.' },
    { id: 'most', q: 'Which is the most numerous penguin?',
      opts: ['The macaroni penguin', 'The king penguin', 'The gentoo penguin'], right: 0,
      why: 'It is the macaroni penguin, with over six million breeding pairs.' }
  ];
  GG.PENGUINS_FACTS = [
    'King penguins are the second largest penguins, about 94 cm tall, with a patch of orange-gold feathers on the neck.',
    'King penguin chicks have woolly coats, and were once thought to be a different kind of animal from their parents.',
    'A king penguin lays one egg, any time from November to April. Raising the chick can take 10 to 13 months, so a pair raises two chicks every three years.',
    'King penguins live on islands in the Southern Ocean, where it is a little warmer than in Antarctica itself.',
    'Gentoo penguins have white patches by their eyes and a bright red-orange beak. Their tail sweeps from side to side as they walk.',
    'Gentoo penguins make nests of pebbles and other things when they can, and guard them fiercely.',
    'Gentoo penguins can dive to 150 metres, and can make over 450 dives in 15 hours.',
    'Chinstrap penguins are named after the thin band of black feathers under their chin, from ear to ear. They often dive at night.',
    'Chinstrap penguins come back each year to the same nest site with the same partner. Some of their colonies have over 100,000 pairs.',
    'Macaroni penguins have orange, tufty plumes for eyebrows.',
    'With over six million breeding pairs, macaroni penguins are the most numerous penguins.',
    'Macaroni penguins lay two eggs, the first much smaller than the second, and raise one chick.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#1a2a3a', BLACK = '#1e2430', WHITE = '#f6f8fa', ICE = '#e8f2f8', SEA = '#3a78a8', ROCK = '#8a8478';
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function sky(c, x, y, w, h) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, '#a8d4ee'); g.addColorStop(1, '#e6f4fc');
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function shore(c, x, y, w, h, col) { c.fillStyle = col || ICE; c.fillRect(x, y, w, h); }
  /* a penguin standing, three-quarters to the right; (x, y) its feet, h its height. o.flap lifts the flippers, o.tilt leans it */
  function penguin(c, x, y, h, k, o) {
    o = o || {};
    var s = h / 100;
    c.save(); c.translate(x, y); c.rotate(o.tilt || 0); c.scale(s, s);
    /* feet */
    c.fillStyle = k === 'gen' ? '#f08a4a' : '#3a3a40';
    c.beginPath(); c.ellipse(-8, -2, 9, 4, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(10, -2, 9, 4, 0, 0, TAU); c.fill();
    /* tail: the gentoo's sticks out */
    c.fillStyle = BLACK;
    if (k === 'gen') poly(c, [-18, -16, -36, -8, -18, -6]); else poly(c, [-16, -12, -24, -6, -14, -6]);
    /* body: black back, white front */
    c.beginPath(); c.ellipse(0, -40, 22, 38, 0, 0, TAU); c.fill();
    c.fillStyle = WHITE; c.beginPath(); c.ellipse(5, -36, 15, 32, 0.05, 0, TAU); c.fill();
    /* head */
    c.fillStyle = BLACK; c.beginPath(); c.arc(4, -80, 15, 0, TAU); c.fill();
    /* flipper */
    var fl = o.flap || 0;
    c.save(); c.translate(-10, -58); c.rotate(0.25 - fl * 0.9);
    c.fillStyle = BLACK; c.beginPath(); c.ellipse(0, 18, 6, 22, 0, 0, TAU); c.fill(); c.restore();
    if (k === 'kin') { c.fillStyle = 'rgba(255,190,60,0.9)'; c.beginPath(); c.ellipse(8, -64, 10, 6, 0, 0, TAU); c.fill(); }
    marks(c, k);
    c.restore();
  }
  /* the face of each kind, in a penguin's own coordinates (head at 4, -80, radius 15) */
  function marks(c, k) {
    if (k === 'kin') {
      c.fillStyle = '#1e2430'; poly(c, [16, -84, 38, -79, 16, -76]); c.fillStyle = '#ff8a3a'; poly(c, [18, -79, 32, -79.5, 18, -77]);
      c.fillStyle = '#ffb020'; c.beginPath(); c.ellipse(-2, -78, 5, 8, 0.3, 0, TAU); c.fill();
    } else if (k === 'gen') {
      c.fillStyle = '#ff5a2a'; poly(c, [16, -84, 32, -80, 16, -76]);
      c.fillStyle = WHITE; c.beginPath(); c.moveTo(0, -90); c.quadraticCurveTo(8, -96, 14, -88); c.quadraticCurveTo(8, -90, 2, -86); c.closePath(); c.fill();
    } else if (k === 'chi') {
      /* a white face and throat under a black cap, and the thin black band from ear to ear */
      c.fillStyle = WHITE; c.beginPath(); c.moveTo(-6, -82); c.quadraticCurveTo(4, -86, 19, -83); c.quadraticCurveTo(22, -72, 14, -64); c.quadraticCurveTo(0, -62, -8, -70); c.closePath(); c.fill();
      nib(c, BLACK, 1.8); c.beginPath(); c.moveTo(-7, -77); c.quadraticCurveTo(4, -66, 18, -71); c.stroke();
      c.fillStyle = '#1e2430'; poly(c, [17, -83, 30, -81, 17, -78]);
    } else if (k === 'mac') {
      c.fillStyle = '#b8482a'; poly(c, [15, -85, 31, -80, 15, -75]);
      /* golden plumes from the forehead, sweeping back over the eye */
      c.fillStyle = '#ffb020';
      poly(c, [12, -90, 2, -96, -14, -94, 0, -91]); poly(c, [10, -88, -2, -90, -16, -86, -2, -87]);
      nib(c, '#ffd060', 1.4); sline(c, 12, -90, -12, -97); sline(c, 10, -88, -16, -89); sline(c, 8, -89, -14, -82);
    } else { c.fillStyle = '#1e2430'; poly(c, [16, -83, 30, -80, 16, -77]); }
    c.fillStyle = k === 'chi' ? WHITE : WHITE; circ(c, 9, -82, 2.6);
    c.fillStyle = '#101418'; circ(c, 10, -82, 1.4);
  }
  /* a king penguin chick: a round woolly brown bundle */
  function chick(c, x, y, h) {
    var s = h / 60;
    c.fillStyle = '#7a5a3a';
    for (var i = 0; i < 14; i++) { var a = i / 14 * TAU; circ(c, x + Math.cos(a) * 18 * s, y - 28 * s + Math.sin(a) * 24 * s, 7 * s); }
    c.beginPath(); c.ellipse(x, y - 28 * s, 19 * s, 26 * s, 0, 0, TAU); c.fill();
    c.beginPath(); c.arc(x + 4 * s, y - 52 * s, 11 * s, 0, TAU); c.fill();
    c.fillStyle = '#1e2430'; poly(c, [x + 12 * s, y - 54 * s, x + 22 * s, y - 51 * s, x + 12 * s, y - 49 * s]);
    c.fillStyle = '#101418'; circ(c, x + 7 * s, y - 54 * s, 1.6 * s);
  }
  function pebble(c, x, y, r, i) { c.fillStyle = ['#8a8478', '#a09888', '#6e6a62'][i % 3]; c.beginPath(); c.ellipse(x, y, r, r * 0.7, 0, 0, TAU); c.fill(); }
  /* a head, large, for the close-ups */
  function head(c, x, y, r, k) {
    c.save(); c.translate(x, y); var s = r / 15; c.scale(s, s); c.translate(-4, 80);
    c.fillStyle = BLACK; c.beginPath(); c.arc(4, -80, 15, 0, TAU); c.fill();
    c.fillStyle = BLACK; c.beginPath(); c.ellipse(4, -58, 16, 14, 0, 0, TAU); c.fill();
    c.fillStyle = WHITE; c.beginPath(); c.ellipse(8, -56, 10, 11, 0, 0, TAU); c.fill();
    c.restore();
    penguinHeadMarks(c, x, y, r, k);
  }
  function penguinHeadMarks(c, x, y, r, k) {
    c.save(); c.translate(x, y); var s = r / 15; c.scale(s, s); c.translate(-4, 80);
    marks(c, k);
    c.restore();
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'big') {
      sky(c, 18, 54, 184, 248); shore(c, 18, 250, 184, 52, '#6a8a5a');
      penguin(c, 96, 262, 170, 'kin');
      nib(c, '#ffffff', 2); sline(c, 176, 262, 176, 92); sline(c, 170, 262, 182, 262); sline(c, 170, 92, 182, 92);
      tag(c, 'about 94 cm', 150, 76 + 4);
    } else if (id === 'woolly') {
      sky(c, 18, 54, 184, 248); shore(c, 18, 240, 184, 62, '#6a8a5a');
      penguin(c, 70, 258, 150, 'kin'); chick(c, 150, 258, 92);
      tag(c, 'a woolly coat', 150, 284);
    } else if (id === 'slow') {
      c.fillStyle = '#f4efe2'; c.fillRect(18, 54, 184, 248);
      for (i = 0; i < 3; i++) {
        var by = 84 + i * 66;
        c.fillStyle = '#ffffff'; c.fillRect(30, by, 160, 54); nib(c, '#c8bca0', 2); c.strokeRect(30, by, 160, 54);
        c.fillStyle = INK; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('Year ' + (i + 1), 40, by + 27);
        if (i < 2) chick(c, 158, by + 52, 46); else { nib(c, '#c8bca0', 2); c.setLineDash([4, 4]); c.beginPath(); c.arc(158, by + 27, 16, 0, TAU); c.stroke(); c.setLineDash([]); }
      }
      tag(c, '2 chicks in 3 years', 110, 286);
    } else if (id === 'tail') {
      sky(c, 18, 54, 184, 248); shore(c, 18, 236, 184, 66);
      penguin(c, 110, 252, 150, 'gen', { tilt: 0.08 });
      nib(c, '#5a7a9a', 2); for (i = 0; i < 3; i++) { c.beginPath(); c.arc(64, 238, 10 + i * 6, 2.4, 3.6); c.stroke(); }
      tag(c, 'swish, swish', 110, 284);
    } else if (id === 'pebbles') {
      sky(c, 18, 54, 184, 248); shore(c, 18, 222, 184, 80, '#b8b0a0');
      for (i = 0; i < 18; i++) { var a = i / 18 * TAU; pebble(c, 110 + Math.cos(a) * 52, 252 + Math.sin(a) * 14, 6 + (i % 3), i); }
      penguin(c, 110, 254, 140, 'gen');
      pebble(c, 148, 152, 5, 2);
      tag(c, 'a nest of pebbles', 110, 286);
    } else if (id === 'beak') {
      c.fillStyle = '#2a5a88'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = 'rgba(255,255,255,0.25)'; for (i = 0; i < 20; i++) circ(c, 24 + rnd(i, 3) * 176, 60 + rnd(i, 4) * 236, 2 + rnd(i, 5) * 2);
      head(c, 92, 170, 52, 'gen');
      tag(c, 'a red-orange beak', 110, 284);
    } else if (id === 'band') {
      sky(c, 18, 54, 184, 248);
      head(c, 92, 170, 52, 'chi');
      tag(c, 'from ear to ear', 110, 284);
    } else if (id === 'night') {
      c.fillStyle = '#0e1a30'; c.fillRect(18, 54, 184, 100);
      c.fillStyle = '#f4f0d0'; circ(c, 170, 80, 12);
      c.fillStyle = '#123a5a'; c.fillRect(18, 120, 184, 182);
      nib(c, 'rgba(200,220,255,0.4)', 1.5); for (i = 0; i < 6; i++) sline(c, 24 + i * 32, 122, 40 + i * 32, 122);
      penguin(c, 80, 250, 120, 'chi', { tilt: 1.2, flap: 0.6 });
      c.fillStyle = 'rgba(220,240,255,0.6)'; for (i = 0; i < 6; i++) circ(c, 150 + rnd(i, 7) * 30, 160 + i * 14, 2 + rnd(i, 8) * 2);
      tag(c, 'under the Moon', 110, 284);
    } else if (id === 'partner') {
      sky(c, 18, 54, 184, 248);
      c.fillStyle = '#8a8478'; poly(c, [18, 302, 18, 220, 110, 200, 202, 214, 202, 302]);
      for (i = 0; i < 12; i++) { var a2 = i / 12 * TAU; pebble(c, 110 + Math.cos(a2) * 44, 240 + Math.sin(a2) * 10, 5, i); }
      penguin(c, 86, 244, 120, 'chi'); penguin(c, 134, 246, 112, 'chi', { flap: 0.4 });
      tag(c, 'back again', 110, 284);
    } else if (id === 'plumes') {
      sky(c, 18, 54, 184, 248);
      head(c, 92, 172, 52, 'mac');
      tag(c, 'orange plumes', 110, 284);
    } else if (id === 'most') {
      sky(c, 18, 54, 184, 248);
      c.fillStyle = '#7a7468'; poly(c, [18, 302, 18, 120, 202, 90, 202, 302]);
      for (i = 0; i < 46; i++) { var px = 24 + (i % 9) * 21 + (Math.floor(i / 9) % 2) * 10, py = 130 + Math.floor(i / 9) * 30; if (px < 200) penguin(c, px, py + 10, 24, 'mac'); }
      tag(c, 'over six million pairs', 110, 284);
    } else if (id === 'eggs') {
      shore(c, 18, 54, 184, 248, '#b8b0a0');
      for (i = 0; i < 16; i++) { var a3 = i / 16 * TAU; pebble(c, 110 + Math.cos(a3) * 66, 176 + Math.sin(a3) * 44, 7 + (i % 3), i); }
      c.fillStyle = '#f4f0e0'; c.beginPath(); c.ellipse(82, 180, 14, 18, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(134, 176, 22, 28, 0, 0, TAU); c.fill();
      nib(c, '#c8c0a8', 2); c.beginPath(); c.ellipse(82, 180, 14, 18, 0, 0, TAU); c.stroke(); c.beginPath(); c.ellipse(134, 176, 22, 28, 0, 0, TAU); c.stroke();
      tag(c, 'small, then big', 110, 284);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1a2a3a';
  var IX = { kin: 238, gen: 284, chi: 330, mac: 376 }, IY = 86;
  var WX = { kin: 222, gen: 310, chi: 222, mac: 310 }, WY = { kin: 140, gen: 140, chi: 206, mac: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    sky(c, x, y, WW, WH);
    c.fillStyle = SEA; c.fillRect(x, y + 34, WW, 10);
    shore(c, x, y + 44, WW, 18, k === 'kin' ? '#6a8a5a' : (k === 'gen' ? ICE : '#8a8478'));
    var ph = lit ? t * 2.2 : 0, step = lit ? Math.sin(ph) : 0;
    penguin(c, x + WW / 2 + (lit ? Math.sin(t * 0.7) * 10 : 0), y + 56, 50, k, { tilt: step * 0.12, flap: lit ? (Math.sin(ph * 0.5) > 0.6 ? 0.8 : 0) : 0 });
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-penguins', BG, 0.6, function (e2) {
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
  var SAY = { kin: 'the second largest', gen: 'a red-orange beak', chi: 'a black band ear to ear', mac: 'orange plumes' };

  /* the key at the side: a little head of each */
  function sign(c, k, x, y) {
    c.fillStyle = '#a8d4ee'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'kin') { head(c, x - 2, y + 2, 10, 'kin'); c.fillStyle = '#ffb020'; c.beginPath(); c.ellipse(x - 5, y + 1, 3, 5, 0.3, 0, TAU); c.fill(); c.fillStyle = '#1e2430'; poly(c, [x + 6, y - 1, x + 14, y + 1, x + 6, y + 3]); }
    else head(c, x - 2, y + 2, 10, k);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which penguin is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Penguins = GG.dr.kit('penguins', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'penguins', pre: 'jz', per: PER_DAY, order: order, qs: QS, facts: GG.PENGUINS_FACTS, next: 'nextCard',
    intro: 'Here are four kinds of penguin from the far south.',
    q: 'Which penguin is it?',
    run: 'Off to find out\u2026', more: 'And a question about penguins:',
    at: 'the penguin board'
  });
  GG.tableBase(SET, { label: ['PENGUINS', 'penguin board'], prompt: ['Tap to look at four kinds of penguin', 'Tap to look at today\u2019s penguin cards'], spot: [270, -300, -1180, 14, true, 2], key: 'penguins', pre: 'jz', hint: 'Near here there is a penguin board. Is each card about a king, a gentoo, a chinstrap or a macaroni penguin?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a penguin on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#a8d4ee'; c.fillRect(-18, -46, 36, 30);
      penguin(c, 0, -18, 26, 'gen');
    }], draw: ['jz-stage', GG.dr.scene(SET, 'screen-penguins', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
