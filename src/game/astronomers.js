/* Guin's Garden - v1.402: Copernicus, Kepler, Herschel or Leavitt?

   An astronomers board, four people who worked out how the sky works: on
   the left of the card, a picture of something about one of them:
   Nicolaus Copernicus (born in 1473 in Thorn, in the Kingdom of Poland;
   he put the Sun in the middle, with the Earth and the other planets
   going round it, and said the Earth turns round on its axis once a day;
   his book On the Revolutions of the Heavenly Spheres came out in 1543;
   element 112, copernicium, was named after him on his birthday in 2010),
   Johannes Kepler (born in 1571 in Weil der Stadt; his laws say each
   planet moves in an ellipse with the Sun at one focus, and sweeps out
   equal areas in equal times, so it goes faster nearer the Sun; in 1611
   he wrote the first description of the six-sided shape of snowflakes;
   his story Somnium, The Dream, tells of a trip to the Moon; a space
   telescope named after him went up in 2009 to look for planets round
   other stars), William Herschel (born in Hanover in 1738; a musician who
   wrote 24 symphonies; on 13 March 1781, at his house in Bath, he found
   the planet Uranus, which he first thought was a comet; he made more
   than 400 mirrors for telescopes) or Henrietta Swan Leavitt (born in
   1868 in Lancaster, Massachusetts; one of the computers at Harvard
   College Observatory, measuring how bright stars looked on photographs;
   she found 1,777 variable stars, and that the brighter a Cepheid is the
   longer it takes to brighten and fade, which let astronomers measure the
   distance to other galaxies; Edwin Hubble used it); on the right, four
   little windows, where the card's one lights up in gold and comes to
   life: the planets go round the Sun in the middle, a planet goes round
   an ellipse, faster near the Sun, sweeping out its area, a telescope
   finds a new blue-green planet among the stars, and a star brightens
   and fades while its brightness is drawn as a wave. Each day three cards
   come up, one at a time, out of twelve, and she says which it is. The
   space boards have planets, stars, telescopes and spacecraft, but none
   on the people who worked out how the sky works.
   Checked (December 2026):
   - Wikipedia, Nicolaus Copernicus: born on 19 February 1473 in the city
     of Thorn (Torun), in Royal Prussia, in the Crown of the Kingdom of
     Poland; a mathematician, astronomer, physician, classics scholar,
     translator, governor, diplomat and economist; his model placed the
     Sun rather than Earth at its centre; in it the earth performs a
     complete rotation on its fixed poles in a daily motion; his book De
     revolutionibus orbium coelestium was published in 1543.
   - Wikipedia, Copernicium: element 112, symbol Cn, named after the
     astronomer Nicolaus Copernicus; on 19 February 2010, the 537th
     anniversary of his birth, IUPAC accepted the name.
   - Wikipedia, Johannes Kepler: born on 27 December 1571 in the Free
     Imperial City of Weil der Stadt; all planets move in ellipses, with
     the Sun at one focus; planets sweep out equal areas in equal times,
     moving faster as they move closer to the Sun; Astronomia nova was
     published in 1609; in Prague he analysed Tycho Brahe's planetary
     observations; in Strena Seu de Nive Sexangula (1611) he published the
     first description of the hexagonal symmetry of snowflakes; Somnium
     described a fantastic trip to the Moon and is sometimes described as
     the first work of science fiction; two convex lenses can give higher
     magnification than Galileo's convex and concave lenses.
   - Wikipedia, Somnium (novel): Latin for The Dream; a detailed
     imaginative description of how the Earth might look when viewed from
     the Moon.
   - Wikipedia, Kepler space telescope: named after astronomer Johannes
     Kepler; launched in 2009 to discover Earth-sized planets orbiting
     other stars; 2,778 confirmed planets as of 2023.
   - Wikipedia, William Herschel: born in the Electorate of Hanover on 15
     November 1738; left for Britain in 1757, at 19; composed 24
     symphonies and many concertos; played the oboe, violin, harpsichord
     and organ; organist of the Octagon Chapel, Bath, from 1766; on 13
     March 1781 noted a new object in Gemini, at first thinking it a comet:
     Uranus, the first planet found since antiquity, first seen at his
     house at 19 New King Street, Bath; cast, ground and polished more
     than four hundred mirrors, and built and sold at least sixty
     telescopes; his largest, the 40-foot telescope; found Mimas,
     Enceladus, Titania and Oberon; in 1800 measured just beyond the red end
     of a prism's spectrum and found it warmer: infrared; worked with his
     younger sister, the astronomer Caroline Herschel.
   - Wikipedia, Henrietta Swan Leavitt: born on 4 July 1868 in Lancaster,
     Massachusetts; hired in 1902 by Edward Pickering to measure and
     catalogue the brightness of stars on the observatory's photographic
     plates; one of the computers at Harvard College Observatory; found
     1,777 variable stars; in 1908 noted that the brighter variables had
     the longer periods, and in 1912 studied 25 Cepheids in the Small
     Magellanic Cloud; the first standard candle for measuring the distance
     to other galaxies; Edwin Hubble used Leavitt's law to show some
     nebulae were too far away to be part of the Milky Way; the asteroid
     5383 Leavitt and the crater Leavitt on the Moon are named after her.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.astronomers = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(38,42,82,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9915;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'cop', name: 'Copernicus', short: 'Copernicus', secret: 'The Sun in the middle' },
    { id: 'kep', name: 'Kepler', short: 'Kepler', secret: 'Orbits are ellipses' },
    { id: 'her', name: 'Herschel', short: 'Herschel', secret: 'Found a new planet' },
    { id: 'lea', name: 'Leavitt', short: 'Leavitt', secret: 'Distances to galaxies' }
  ];
  var CARDS = [
    { id: 'book', k: 'cop', name: 'A book in 1543', ask: 'His great book, On the Revolutions of the Heavenly Spheres, came out in 1543.',
      says: 'Copernicus! In it, the Earth and the other planets go round the Sun.' },
    { id: 'spin', k: 'cop', name: 'Round once a day', ask: 'He said that the Earth turns right round on its axis once every day.',
      says: 'Copernicus! He was born in 1473, in the Kingdom of Poland.' },
    { id: 'element', k: 'cop', name: 'Element 112', ask: 'In 2010, on his birthday, 19 February, element number 112 was named after him.',
      says: 'Copernicus! The element is called copernicium.' },
    { id: 'snow', k: 'kep', name: 'A snowflake book', ask: 'In 1611 he wrote a little book with the first description of the six-sided shape of snowflakes.',
      says: 'Kepler! He also worked out how the planets move.' },
    { id: 'dream', k: 'kep', name: 'A trip to the Moon', ask: 'He wrote a story about a journey to the Moon, which tells how the Earth might look from there.',
      says: 'Kepler! The story is called Somnium, which is Latin for The Dream.' },
    { id: 'scope', k: 'kep', name: 'Up in space, 2009', ask: 'A space telescope named after him went up in 2009, to look for planets going round other stars.',
      says: 'Kepler! It found thousands of them.' },
    { id: 'march', k: 'her', name: '13 March 1781', ask: 'On 13 March 1781, at his house in Bath, he spotted something new among the stars of Gemini. At first he thought it was a comet.',
      says: 'Herschel! It was the planet Uranus.' },
    { id: 'music', k: 'her', name: '24 symphonies', ask: 'Before he was famous for the sky he was a musician, who wrote 24 symphonies and played the oboe, the violin and the organ.',
      says: 'Herschel! In 1766 he became the organist of a chapel in Bath.' },
    { id: 'mirrors', k: 'her', name: 'Over 400 mirrors', ask: 'He made more than 400 mirrors for telescopes, and with his helpers he built and sold at least 60 telescopes.',
      says: 'Herschel! His biggest was called the 40-foot telescope.' },
    { id: 'computer', k: 'lea', name: 'A human computer', ask: 'In 1902 she was hired at Harvard College Observatory, to measure how bright stars looked on photographs of the sky.',
      says: 'Leavitt! People who did this work were called computers.' },
    { id: 'variable', k: 'lea', name: '1,777 changing stars', ask: 'On photographs of the sky, she found 1,777 stars whose brightness goes up and down.',
      says: 'Leavitt! Stars like these are called variable stars.' },
    { id: 'hubble', k: 'lea', name: 'Helping Hubble', ask: 'Edwin Hubble used her discovery to show that some faint smudges in the sky are galaxies far beyond our own.',
      says: 'Leavitt! Her discovery is called Leavitt\u2019s law.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'sunq', q: 'What did Copernicus put in the middle, with the planets going round it?',
      opts: ['The Sun', 'The Earth', 'The Moon'], right: 0,
      why: 'Copernicus put the Sun in the middle, with the Earth and the other planets going round it.' },
    { id: 'bookq', q: 'In which year did the great book by Copernicus come out?',
      opts: ['1543', '1066', '1969'], right: 0,
      why: 'His book, On the Revolutions of the Heavenly Spheres, came out in 1543.' },
    { id: 'shapeq', q: 'What shape did Kepler say each planet\u2019s path is?',
      opts: ['An ellipse', 'A square', 'A straight line'], right: 0,
      why: 'Kepler\u2019s first law says that every planet moves in an ellipse, with the Sun at one focus.' },
    { id: 'fastq', q: 'When does a planet move fastest, as Kepler worked out?',
      opts: ['When it is nearest the Sun', 'When it is farthest from the Sun', 'It never changes speed'], right: 0,
      why: 'A planet sweeps out equal areas in equal times, so it moves fastest when it is nearest the Sun.' },
    { id: 'uranusq', q: 'Which planet did William Herschel find in 1781?',
      opts: ['Uranus', 'Neptune', 'Saturn'], right: 0,
      why: 'Herschel found Uranus on 13 March 1781, the first planet found since ancient times.' },
    { id: 'musicq', q: 'What else was William Herschel, besides an astronomer?',
      opts: ['A musician', 'A sailor', 'A painter'], right: 0,
      why: 'William Herschel was a musician too, who wrote 24 symphonies.' },
    { id: 'computerq', q: 'What were the people who measured stars on photographs at Harvard called?',
      opts: ['Computers', 'Navigators', 'Keepers'], right: 0,
      why: 'Henrietta Leavitt was one of the computers at Harvard College Observatory.' },
    { id: 'leavittq', q: 'What did Henrietta Leavitt\u2019s discovery help astronomers to measure?',
      opts: ['Distances to galaxies', 'The ages of mountains', 'How hot the Sun is'], right: 0,
      why: 'Her discovery gave astronomers their first way to measure the distance to other galaxies.' }
  ];
  GG.ASTRONOMERS_FACTS = [
    'Nicolaus Copernicus was born on 19 February 1473, in the city of Thorn, in the Kingdom of Poland.',
    'Copernicus was a mathematician and an astronomer, and a physician, a translator and an economist too.',
    'Johannes Kepler was born on 27 December 1571, in Weil der Stadt, in what is now Germany.',
    'Kepler\u2019s first law says that every planet moves in an ellipse, with the Sun at one focus.',
    'Kepler worked in Prague for the astronomer Tycho Brahe, studying his careful observations of the planets.',
    'Kepler described a telescope with two lenses that bulge outwards, which could magnify more than Galileo\u2019s.',
    'William Herschel was born in Hanover in 1738, and moved to Britain when he was 19.',
    'In 1800 William Herschel found that it is warmer just beyond the red end of the colours a prism makes. He had found infrared light.',
    'William Herschel often worked with his younger sister, Caroline Herschel, who was an astronomer too.',
    'Henrietta Swan Leavitt was born on 4 July 1868, in Lancaster, Massachusetts, in the United States.',
    'Henrietta Leavitt found that the brighter a Cepheid star really is, the longer it takes to brighten and fade again.',
    'An asteroid, 5383 Leavitt, and a crater on the Moon are named after Henrietta Leavitt.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440', DEG = Math.PI / 180;
  var NIGHT = '#141a3a', NIGHT2 = '#232a5a', SUN = '#ffc83a', SUND = '#f09a2a', EARTH = '#4a8ad8', LAND = '#5aa85a', URANUS = '#8adcd8', PAPER = '#f6efdc', BRASS = '#c8a04a', BRASSD = '#8a6a2a';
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
  /* a night sky with n little stars, the same ones each time for the same seed */
  function sky(c, x, y, w, h, n, seed) {
    backdrop(c, x, y, w, h, NIGHT, NIGHT2);
    var s = seed || 7;
    function rnd() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
    for (var i = 0; i < n; i++) { var sx = x + 3 + rnd() * (w - 6), sy = y + 3 + rnd() * (h - 6), r = 0.5 + rnd() * 1.1; c.fillStyle = 'rgba(255,255,240,' + (0.45 + rnd() * 0.5) + ')'; circ(c, sx, sy, r); }
  }
  /* a star that shines: a soft glow and four points */
  function twinkle(c, x, y, r, col) {
    var g = c.createRadialGradient(x, y, 0, x, y, r * 2.4);
    g.addColorStop(0, 'rgba(255,255,230,0.9)'); g.addColorStop(1, 'rgba(255,255,230,0)');
    c.fillStyle = g; circ(c, x, y, r * 2.4);
    c.fillStyle = col || '#fffbe0';
    c.beginPath(); c.moveTo(x, y - r * 1.8); c.quadraticCurveTo(x, y, x + r * 1.8, y); c.quadraticCurveTo(x, y, x, y + r * 1.8); c.quadraticCurveTo(x, y, x - r * 1.8, y); c.quadraticCurveTo(x, y, x, y - r * 1.8); c.fill();
    circ(c, x, y, r * 0.55);
  }
  /* the Sun, with a warm glow */
  function sun(c, x, y, r) {
    var g = c.createRadialGradient(x, y, r * 0.6, x, y, r * 2);
    g.addColorStop(0, 'rgba(255,210,80,0.55)'); g.addColorStop(1, 'rgba(255,210,80,0)');
    c.fillStyle = g; circ(c, x, y, r * 2);
    c.fillStyle = SUND; circ(c, x, y, r); c.fillStyle = SUN; circ(c, x - r * 0.12, y - r * 0.12, r * 0.82);
  }
  /* a round planet, with a little shine */
  function planet(c, x, y, r, col, dark) {
    c.fillStyle = dark || col; circ(c, x, y, r);
    c.fillStyle = col; circ(c, x - r * 0.15, y - r * 0.15, r * 0.8);
    c.fillStyle = 'rgba(255,255,255,0.45)'; circ(c, x - r * 0.4, y - r * 0.4, r * 0.28);
  }
  /* the Earth: blue, with green land */
  function earth(c, x, y, r) {
    c.fillStyle = EARTH; circ(c, x, y, r);
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
    c.fillStyle = LAND; ell(c, x - r * 0.35, y - r * 0.2, r * 0.42, r * 0.3, 0.5); ell(c, x + r * 0.35, y + r * 0.35, r * 0.3, r * 0.4, -0.3); ell(c, x + r * 0.2, y - r * 0.6, r * 0.3, r * 0.14, 0);
    c.fillStyle = 'rgba(255,255,255,0.3)'; circ(c, x - r * 0.4, y - r * 0.4, r * 0.3);
    c.restore();
  }
  /* a six-sided snowflake, r across, turned by a */
  function snowflake(c, x, y, r, col, a) {
    nib(c, col || '#ffffff', Math.max(1.2, r / 12));
    for (var i = 0; i < 6; i++) {
      var an = (a || 0) + i * TAU / 6, ca = Math.cos(an), sa = Math.sin(an);
      sline(c, x, y, x + ca * r, y + sa * r);
      for (var b = 1; b <= 2; b++) {
        var bx = x + ca * r * b * 0.33, by = y + sa * r * b * 0.33, bl = r * (0.36 - b * 0.08);
        sline(c, bx, by, bx + Math.cos(an + 0.9) * bl, by + Math.sin(an + 0.9) * bl);
        sline(c, bx, by, bx + Math.cos(an - 0.9) * bl, by + Math.sin(an - 0.9) * bl);
      }
    }
  }
  /* a faint spiral galaxy */
  function galaxy(c, x, y, r, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0); c.scale(1, 0.55);
    var g = c.createRadialGradient(0, 0, 0, 0, 0, r);
    g.addColorStop(0, 'rgba(255,240,210,0.95)'); g.addColorStop(0.3, 'rgba(220,200,255,0.5)'); g.addColorStop(1, 'rgba(160,150,255,0)');
    c.fillStyle = g; circ(c, 0, 0, r);
    nib(c, 'rgba(230,220,255,0.55)', r / 10);
    for (var arm = 0; arm < 2; arm++) { c.beginPath(); for (var k = 0; k <= 24; k++) { var u = k / 24, an = arm * Math.PI + u * 3.4, rr2 = r * (0.15 + 0.8 * u); if (k) c.lineTo(Math.cos(an) * rr2, Math.sin(an) * rr2); else c.moveTo(Math.cos(an) * rr2, Math.sin(an) * rr2); } c.stroke(); }
    c.restore();
  }
  /* a reflecting telescope on a stand: its stand's foot at (x,y), its tube L long pointing at angle a (up and to the right) */
  function telescope(c, x, y, L, a, col) {
    var w = Math.max(4, L / 5), ex = x + Math.cos(a) * L * 0.25, ey = y - L * 0.45 + Math.sin(a) * L * 0.25;
    nib(c, BRASSD, Math.max(1.5, L / 30)); sline(c, x, y - L * 0.45, x - L * 0.22, y); sline(c, x, y - L * 0.45, x + L * 0.22, y); sline(c, x, y - L * 0.45, x, y);
    c.save(); c.translate(x, y - L * 0.45); c.rotate(a);
    c.fillStyle = col || '#e8e2d4'; rr(c, -L * 0.3, -w / 2, L, w, w / 3); c.fill();
    nib(c, BRASSD, Math.max(1, L / 50)); rr(c, -L * 0.3, -w / 2, L, w, w / 3); c.stroke();
    c.fillStyle = BRASS; c.fillRect(L * 0.64, -w / 2 - 1, L * 0.06, w + 2); c.fillRect(-L * 0.3, -w / 2 - 1, L * 0.06, w + 2);
    c.fillStyle = '#1a1a2a'; c.fillRect(L * 0.68, -w / 2 + 1.5, 2, w - 3);
    c.restore();
    c.fillStyle = BRASSD; circ(c, x, y - L * 0.45, Math.max(1.5, w / 3));
    return [ex, ey];
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function night(c, n, seed) { sky(c, 18, 54, 184, 248, n || 40, seed || 7); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'book') {
      backdrop(c, 18, 54, 184, 248, '#efe4cc', '#d8c49c');
      /* an old book, open, with circles round a sun on its right-hand page */
      c.fillStyle = '#7a4a2a'; rr(c, 24, 112, 172, 132, 6); c.fill();
      c.fillStyle = PAPER; c.fillRect(30, 116, 78, 122); c.fillRect(112, 116, 78, 122);
      nib(c, '#a8946a', 1.5); sline(c, 110, 116, 110, 238);
      nib(c, '#c0b08c', 2); for (var i = 0; i < 8; i++) sline(c, 38, 132 + i * 13, i === 7 ? 80 : 100, 132 + i * 13);
      nib(c, '#5a4a3a', 1.3); for (var r = 9; r <= 33; r += 8) { c.beginPath(); c.arc(151, 177, r, 0, TAU); c.stroke(); }
      sun(c, 151, 177, 5);
      c.fillStyle = EARTH; circ(c, 151 + 25, 177 - 0, 2.6); c.fillStyle = '#b05a3a'; circ(c, 151 - 23, 177 - 23, 2.4); c.fillStyle = '#8a8a8a'; circ(c, 151 + 6, 177 + 7, 2);
      box(c, '1543', 110, 82, 70);
      tag(c, 'a book in 1543', 110, 282);
    } else if (id === 'spin') {
      night(c, 36, 11);
      sun(c, 42, 82, 13);
      earth(c, 118, 172, 50);
      /* its night side, away from the Sun */
      c.save(); c.beginPath(); c.arc(118, 172, 50, 0, TAU); c.clip();
      c.fillStyle = 'rgba(10,14,40,0.5)'; c.beginPath(); c.arc(118, 172, 50, -0.7, -0.7 + Math.PI); c.lineTo(118, 172); c.fill();
      c.restore();
      /* a curved arrow round it, for the way it turns */
      nib(c, GOLD, 4); c.beginPath(); c.arc(118, 172, 64, 0.35, 2.75); c.stroke();
      var ax = 118 + Math.cos(2.75) * 64, ay = 172 + Math.sin(2.75) * 64;
      c.fillStyle = GOLD; c.beginPath(); c.moveTo(ax - 9, ay - 1); c.lineTo(ax + 6, ay - 11); c.lineTo(ax + 7, ay + 7); c.closePath(); c.fill();
      tag(c, 'round once a day', 110, 282);
    } else if (id === 'element') {
      backdrop(c, 18, 54, 184, 248, '#e6eef4', '#c8d8e6');
      /* a tile from the table of elements */
      c.fillStyle = 'rgba(40,60,90,0.18)'; rr(c, 54, 104, 120, 120, 10); c.fill();
      c.fillStyle = '#ffffff'; rr(c, 48, 96, 120, 120, 10); c.fill();
      nib(c, '#5a6a8a', 4); rr(c, 48, 96, 120, 120, 10); c.stroke();
      words(c, '112', 80, 118, 18, '#5a6a8a');
      words(c, 'Cn', 108, 164, 54, INK);
      nib(c, '#5a6a8a', 2); sline(c, 64, 196, 152, 196);
      twinkle(c, 178, 90, 4, GOLD); twinkle(c, 36, 236, 3, GOLD); twinkle(c, 186, 228, 3, GOLD);
      tag(c, 'element 112', 110, 282);
    } else if (id === 'snow') {
      backdrop(c, 18, 54, 184, 248, '#5a8ac8', '#2e5a98');
      snowflake(c, 110, 158, 62, '#ffffff', -Math.PI / 2);
      snowflake(c, 40, 86, 12, 'rgba(255,255,255,0.8)', 0.3); snowflake(c, 182, 94, 9, 'rgba(255,255,255,0.8)', 0.6); snowflake(c, 178, 236, 11, 'rgba(255,255,255,0.8)', 0.1); snowflake(c, 36, 240, 8, 'rgba(255,255,255,0.8)', 0.9);
      box(c, '1611', 110, 72, 70);
      tag(c, 'a snowflake book', 110, 282);
    } else if (id === 'dream') {
      night(c, 44, 23);
      /* the Earth, seen from the Moon, over its grey ground */
      earth(c, 128, 126, 30);
      c.fillStyle = 'rgba(10,14,40,0.45)'; c.beginPath(); c.arc(128, 126, 30, 0.6, 0.6 + Math.PI); c.fill();
      c.fillStyle = '#8a8a92'; ell(c, 110, 300, 160, 74);
      c.fillStyle = '#a4a4ac'; ell(c, 110, 306, 150, 66);
      c.fillStyle = '#8a8a92'; ell(c, 60, 248, 16, 5); ell(c, 150, 256, 22, 6); ell(c, 104, 240, 10, 3);
      tag(c, 'a trip to the Moon', 110, 282);
    } else if (id === 'scope') {
      night(c, 40, 31);
      /* a far star, with a tiny planet passing in front of it */
      twinkle(c, 156, 92, 7); c.fillStyle = '#1a1a2a'; circ(c, 160, 93, 2.6);
      /* the space telescope: a tube with a sunshade, and a solar panel behind */
      c.save(); c.translate(84, 186); c.rotate(-0.55);
      c.fillStyle = '#2a3a7a'; c.fillRect(-30, -58, 22, 116);
      nib(c, '#8a9ad8', 1); for (var gy = -50; gy < 58; gy += 12) sline(c, -30, gy, -8, gy); sline(c, -19, -58, -19, 58);
      c.fillStyle = '#d8dce4'; rr(c, -8, -20, 86, 40, 6); c.fill();
      c.fillStyle = '#b8bcc8'; c.beginPath(); c.moveTo(78, -20); c.lineTo(96, -26); c.lineTo(96, 20); c.lineTo(78, 20); c.closePath(); c.fill();
      c.fillStyle = '#1a1a2a'; ell(c, 80, 0, 5, 18);
      c.fillStyle = BRASS; c.fillRect(-12, -16, 6, 32);
      c.restore();
      tag(c, 'up in space, 2009', 110, 282);
    } else if (id === 'march') {
      night(c, 46, 41);
      twinkle(c, 56, 88, 4.5); twinkle(c, 84, 76, 5);
      /* the new one: a little blue-green disc, not a point */
      c.fillStyle = 'rgba(138,220,216,0.3)'; circ(c, 146, 116, 11);
      planet(c, 146, 116, 5.5, URANUS, '#5aa8a4');
      telescope(c, 66, 250, 96, -0.62);
      tag(c, '13 March 1781', 110, 282);
    } else if (id === 'music') {
      backdrop(c, 18, 54, 184, 248, '#f2e8d4', '#dcc8a4');
      /* a sheet of music */
      c.fillStyle = '#ffffff'; c.fillRect(36, 70, 148, 72);
      nib(c, '#5a5a6a', 1.2); for (var l = 0; l < 5; l++) sline(c, 44, 88 + l * 8, 176, 88 + l * 8);
      var notes = [[58, 112], [78, 104], [98, 96], [118, 100], [138, 92], [158, 108]];
      notes.forEach(function (n) { c.fillStyle = INK; ell(c, n[0], n[1], 4.5, 3.4, -0.4); nib(c, INK, 1.5); sline(c, n[0] + 4, n[1] - 1, n[0] + 4, n[1] - 22); });
      /* organ pipes */
      var hs = [70, 86, 100, 112, 100, 86, 70];
      hs.forEach(function (h, i) { var px = 40 + i * 21; c.fillStyle = BRASSD; rr(c, px, 252 - h, 16, h, 4); c.fill(); c.fillStyle = '#e8c060'; rr(c, px + 2, 254 - h, 9, h - 4, 3); c.fill(); c.fillStyle = '#4a3a1a'; ell(c, px + 8, 252 - h * 0.25, 5, 2.4); });
      c.fillStyle = '#8a5a2a'; c.fillRect(30, 250, 160, 14);
      tag(c, '24 symphonies', 110, 282);
    } else if (id === 'mirrors') {
      backdrop(c, 18, 54, 184, 248, '#e8ddcc', '#cdb898');
      function disc(x, y, r) {
        c.fillStyle = '#6a6a74'; circ(c, x, y, r);
        var g = c.createLinearGradient(x - r, y - r, x + r, y + r);
        g.addColorStop(0, '#f4f6fa'); g.addColorStop(0.5, '#b8bcc8'); g.addColorStop(1, '#e4e8f0');
        c.fillStyle = g; circ(c, x, y, r * 0.88);
        nib(c, 'rgba(255,255,255,0.8)', Math.max(1.5, r / 10)); c.beginPath(); c.arc(x, y, r * 0.6, -2.5, -1.6); c.stroke();
      }
      disc(58, 100, 26); disc(160, 96, 22); disc(42, 222, 18); disc(178, 220, 20);
      disc(110, 164, 54);
      tag(c, 'over 400 mirrors', 110, 282);
    } else if (id === 'computer') {
      backdrop(c, 18, 54, 184, 248, '#c89a64', '#a8784a');
      /* a glass plate, a photograph of the sky: the stars show as dark dots */
      c.fillStyle = '#e8ece4'; c.fillRect(34, 72, 152, 120);
      nib(c, '#8a8a80', 2); c.strokeRect(34, 72, 152, 120);
      var s = 5; function rnd() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
      for (var k = 0; k < 70; k++) { c.fillStyle = 'rgba(30,30,40,' + (0.5 + rnd() * 0.5) + ')'; circ(c, 40 + rnd() * 140, 78 + rnd() * 108, 0.8 + rnd() * 2); }
      /* a magnifier over one part */
      nib(c, '#5a3a1a', 7); sline(c, 152, 176, 178, 206);
      c.fillStyle = 'rgba(220,240,255,0.35)'; circ(c, 132, 152, 28);
      nib(c, '#3a3a4a', 5); c.beginPath(); c.arc(132, 152, 28, 0, TAU); c.stroke();
      /* a notebook of numbers */
      c.fillStyle = '#fbfaf4'; c.fillRect(30, 206, 100, 56);
      nib(c, '#8aa0c0', 1.5); for (var q = 0; q < 4; q++) sline(c, 36, 218 + q * 12, 122, 218 + q * 12);
      tag(c, 'a human computer', 110, 282);
    } else if (id === 'variable') {
      night(c, 36, 53);
      /* the same star, dim, bright and dim again */
      twinkle(c, 48, 118, 3.5); twinkle(c, 110, 112, 8.5); twinkle(c, 172, 118, 3.5);
      /* how bright it is, drawn as a wave */
      nib(c, 'rgba(255,255,255,0.35)', 1.5); sline(c, 30, 236, 190, 236); sline(c, 30, 236, 30, 170);
      nib(c, GOLD, 3); c.beginPath();
      for (var xx = 0; xx <= 160; xx++) { var p = ((xx / 64) + 0.3) % 1, b = p < 0.2 ? p / 0.2 : 1 - (p - 0.2) / 0.8; b = b * b * (3 - 2 * b); var yy = 228 - b * 52; if (xx) c.lineTo(30 + xx, yy); else c.moveTo(30 + xx, yy); }
      c.stroke();
      tag(c, '1,777 changing stars', 110, 282);
    } else if (id === 'hubble') {
      night(c, 50, 61);
      galaxy(c, 126, 120, 56, -0.35);
      galaxy(c, 44, 84, 14, 0.4); galaxy(c, 182, 206, 12, 0.9);
      /* a domed observatory on a hill */
      c.fillStyle = '#2a3a2a'; ell(c, 70, 300, 120, 56);
      c.fillStyle = '#d8dce4'; c.fillRect(42, 214, 56, 34);
      c.fillStyle = '#e8ecf2'; c.beginPath(); c.arc(70, 214, 28, Math.PI, TAU); c.fill();
      c.fillStyle = '#2a2e4a'; c.fillRect(66, 188, 9, 26);
      tag(c, 'helping Hubble', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#262a52';
  var IX = { cop: 238, kep: 284, her: 330, lea: 376 }, IY = 86;
  var WX = { cop: 222, kep: 310, her: 222, lea: 310 }, WY = { cop: 140, kep: 140, her: 206, lea: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  function swell(t) { var s = beat(t); return s < 0.55 ? ease(s / 0.55) : 1; }
  /* Kepler: a planet on an ellipse round the Sun at one focus. Its angle round the middle (E) comes from how far round its year it is (M), as Kepler worked out: M = E - e sin E */
  var KE = 0.6, KA = 31, KP = 6;
  function keplerE(M) { var E = M; for (var i = 0; i < 12; i++) E -= (E - KE * Math.sin(E) - M) / (1 - KE * Math.cos(E)); return E; }
  function keplerAt(t) { var M = TAU * ((((+t || 0) / KP) % 1) + 1) % TAU; var E = keplerE(M); return [KA * Math.cos(E), KA * Math.sqrt(1 - KE * KE) * Math.sin(E), M]; }
  /* Leavitt: how bright the star is, quick to brighten and slow to fade, from 0 to 1 */
  var LP = 2.4;
  function cepheid(t) { var p = ((((+t || 0) / LP) % 1) + 1) % 1, b = p < 0.2 ? p / 0.2 : 1 - (p - 0.2) / 0.8; return b * b * (3 - 2 * b); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    sky(c, x, y, WW, WH, 14, k === 'cop' ? 3 : k === 'kep' ? 5 : k === 'her' ? 9 : 13);
    var tt = lit ? (+t || 0) : 0, f = lit ? swell(t) : 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'cop') {
      /* the planets go round the Sun in the middle */
      var cx = x + WW / 2, cy = y + WH / 2;
      nib(c, 'rgba(255,255,255,0.3)', 1); [11, 19, 27].forEach(function (r) { c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.stroke(); });
      sun(c, cx, cy, 5);
      var a1 = 0.6 + tt * 2.2, a2 = 2.4 + tt * 1.3, a3 = 4.2 + tt * 0.8;
      c.fillStyle = '#b8b8c0'; circ(c, cx + Math.cos(a1) * 11, cy + Math.sin(a1) * 11, 1.8);
      var ex = cx + Math.cos(a2) * 19, ey = cy + Math.sin(a2) * 19; earth(c, ex, ey, 3.2);
      c.fillStyle = '#e8e8ec'; circ(c, ex + Math.cos(tt * 6) * 5.5, ey + Math.sin(tt * 6) * 5.5, 1.1);
      c.fillStyle = '#d0644a'; circ(c, cx + Math.cos(a3) * 27, cy + Math.sin(a3) * 27, 2.4);
    } else if (k === 'kep') {
      /* a planet goes round an ellipse, faster near the Sun, sweeping out its area */
      var ox = x + WW / 2 - 4, oy = y + WH / 2, fx = ox + KA * KE, KB = KA * Math.sqrt(1 - KE * KE);
      nib(c, 'rgba(255,255,255,0.45)', 1.2); c.beginPath(); c.ellipse(ox, oy, KA, KB, 0, 0, TAU); c.stroke();
      if (lit) {
        /* the area it has swept out in the last half second, from the Sun */
        c.fillStyle = 'rgba(255,216,74,0.45)'; c.beginPath(); c.moveTo(fx, oy);
        for (var s2 = 0; s2 <= 12; s2++) { var q = keplerAt(tt - 0.5 + s2 / 24); c.lineTo(ox + q[0], oy + q[1]); }
        c.closePath(); c.fill();
      }
      sun(c, fx, oy, 4.5);
      var P = keplerAt(tt); planet(c, ox + P[0], oy + P[1], 3.2, '#7ab8e8', '#4a88c8');
    } else if (k === 'her') {
      /* a telescope finds a new blue-green planet among the stars */
      twinkle(c, x + 16, y + 12, 2); twinkle(c, x + 30, y + 8, 2.2);
      var ux = x + 58 + 4 * f, uy = y + 18;
      c.globalAlpha *= 0.35 + 0.65 * f; planet(c, ux, uy, 3.4, URANUS, '#5aa8a4'); c.globalAlpha /= 0.35 + 0.65 * f;
      if (f > 0.4) { nib(c, GOLD, 1.6); c.globalAlpha *= (f - 0.4) / 0.6; c.beginPath(); c.arc(ux, uy, 8, 0, TAU); c.stroke(); c.globalAlpha /= (f - 0.4) / 0.6; }
      telescope(c, x + 22, y + WH - 2, 38, -0.5);
    } else {
      /* a star brightens and fades, and how bright it is is drawn as a wave */
      var b = lit ? cepheid(tt) : 0.5, sx = x + 18, sy = y + 30;
      twinkle(c, sx, sy, 2.5 + 3.5 * b);
      var gx0 = x + 36, gx1 = x + 80, gy0 = y + 10, gy1 = y + 50;
      nib(c, 'rgba(255,255,255,0.35)', 1); sline(c, gx0, gy1, gx1, gy1); sline(c, gx0, gy1, gx0, gy0);
      nib(c, GOLD, 1.8); c.beginPath();
      var n = 0; for (var gx = gx0; gx <= gx1; gx += 1) { var tq = tt - (gx1 - gx) / 18; var yq = gy1 - 4 - cepheid(lit ? tq : (gx - gx0) / 18) * 32; if (n++) c.lineTo(gx, yq); else c.moveTo(gx, yq); }
      c.stroke();
      if (lit) { c.fillStyle = '#ffffff'; circ(c, gx1, gy1 - 4 - b * 32, 2); }
    }
    c.restore();
  }
  var SAY = { cop: 'planets round the Sun', kep: 'faster near the Sun', her: 'a new planet spotted', lea: 'a star pulsing in time' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-astronomers', BG, 0.6, function (e2) {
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
    c.fillStyle = NIGHT; c.fillRect(x - 15, y - 15, 30, 30);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'cop') { nib(c, 'rgba(255,255,255,0.45)', 1); c.beginPath(); c.arc(x, y, 9, 0, TAU); c.stroke(); sun(c, x, y, 3.5); earth(c, x + 6.4, y - 6.4, 2.4); }
    else if (k === 'kep') { nib(c, 'rgba(255,255,255,0.55)', 1.2); c.beginPath(); c.ellipse(x - 1, y, 11, 7, 0, 0, TAU); c.stroke(); sun(c, x + 5.5, y, 2.6); planet(c, x - 12, y, 2.2, '#7ab8e8', '#4a88c8'); }
    else if (k === 'her') { c.fillStyle = '#fffbe0'; circ(c, x - 8, y - 6, 1); circ(c, x + 9, y + 7, 1); circ(c, x - 6, y + 9, 0.8); planet(c, x + 1, y - 1, 6, URANUS, '#5aa8a4'); }
    else { twinkle(c, x - 4, y - 4, 3); nib(c, GOLD, 1.4); c.beginPath(); for (var i = 0; i <= 16; i++) { var yy = y + 9 - cepheid(i / 16 * LP) * 6; if (i) c.lineTo(x - 7 + i * 1.1, yy); else c.moveTo(x - 7, yy); } c.stroke(); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which astronomer?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Astronomers = GG.dr.kit('astronomers', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.swell = swell; SET.keplerAt = keplerAt; SET.cepheid = cepheid;
  GG.pickTable(SET, {
    key: 'astronomers', pre: 'vg', per: PER_DAY, order: order, qs: QS, facts: GG.ASTRONOMERS_FACTS, next: 'nextCard',
    intro: 'Nicolaus Copernicus, Johannes Kepler, William Herschel and Henrietta Leavitt are four astronomers who worked out how the sky works.',
    q: 'Which astronomer is it?',
    run: 'Off to find out\u2026', more: 'And a question about astronomers:',
    at: 'the astronomers board'
  });
  GG.tableBase(SET, { label: ['ASTRONOMERS', 'astronomers board'], prompt: ['Tap to look at astronomers', 'Tap to look at today\u2019s astronomer cards'], spot: [329, 300, -1180, 14, true, 2], key: 'astronomers', pre: 'vg', hint: 'Near here there is an astronomers board. Is each card about Copernicus, Kepler, Herschel or Leavitt?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with the Sun and a planet going round it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = NIGHT; c.fillRect(-15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      nib(c, 'rgba(255,255,255,0.55)', 1); c.beginPath(); c.arc(0, -33, 10, 0, TAU); c.stroke();
      sun(c, 0, -33, 3.5); earth(c, 7, -40, 2.4);
      c.fillStyle = '#fffbe0'; circ(c, -11, -43, 0.9); circ(c, 11, -24, 0.9);
    }], draw: ['vg-stage', GG.dr.scene(SET, 'screen-astronomers', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
