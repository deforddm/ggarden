/* Guin's Garden - v1.431: Gagarin, Tereshkova, Armstrong or Ride?

   A famous astronauts board: four people who flew into space, Yuri
   Gagarin, Valentina Tereshkova, Neil Armstrong and Sally Ride. Each day
   three cards come up, each about one of them, and she says which
   astronaut it is about. On the board on the right, the card's astronaut
   comes to life: Vostok 1 goes once round the Earth, a skydiver floats
   down under a parachute to the aeroclub's field, an astronaut climbs
   down the Eagle's ladder onto the Moon, and the shuttle's robot arm
   lifts a satellite out of its bay.

   Sources (Wikipedia):
   - Vostok 1: launched from the Baikonur Cosmodrome on 12 April 1961;
     a single orbit around the Earth; it lasted 106 minutes (108 minutes
     was the time reported for 50 years); at launch Gagarin said "Let's
     go!" (Poyekhali!); he ejected at 7 km and parachuted to the ground
     separately from his capsule, in the Saratov region, seen by a farm
     woman, Annihayat Nurskanova, and her granddaughter, Rita; the call
     sign Kedr, Cedar.
   - Valentina Tereshkova: the first woman in space, on a solo mission on
     Vostok 6 on 16 June 1963; she orbited the Earth 48 times and spent
     almost three days in space; she remains the only woman to have flown
     into space solo; her call sign was Chaika; a textile factory worker
     and an amateur skydiver, trained in skydiving at the local Aeroclub.
   - Neil Armstrong: the first person to walk on the Moon, as commander
     of Apollo 11, on 20 July 1969, with Buzz Aldrin as Lunar Module
     pilot; "That's one small step for [a] man, one giant leap for
     mankind"; the two spent two and a half hours outside the Lunar
     Module Eagle; a naval aviator, test pilot and university professor;
     he flew the North American X-15 seven times; on Gemini 8 the first
     docking between two spacecraft; among the few personal items he took
     to the Moon and back, a World Scout Badge.
   - Sally Ride: in June 1983 she flew on the Space Shuttle mission STS-7,
     the first American woman in space and the third woman overall, and
     the youngest American astronaut to have flown in space, at 32; a
     physicist; she worked the robotic arm to deploy and retrieve SPAS-1,
     and moved it into the shape of a 7, as on the mission patch; ranked
     20th in Southern California for girls aged 12 and under at tennis;
     she took flying lessons and earned a private pilot's licence; she
     co-wrote six books on space for children, to encourage them to study
     science; Sally Ride Science made science programmes and books for
     older primary and middle school pupils.
   (The famous spacecraft board has Sputnik, Voyager, Hubble and the Space
   Station, and the Moon board names Apollo 11's landing place, so those
   are left out here.)

   Other files: index.html (#screen-astronauts), css/style.css (#xi-stage),
   src/data/changelog.js and the notebook's topic list (Space, with the
   spacecraft). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(26,35,80,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10785;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'gag', name: 'Yuri Gagarin', short: 'Gagarin', secret: 'First in space' },
    { id: 'ter', name: 'Valentina Tereshkova', short: 'Tereshkova', secret: 'First woman in space' },
    { id: 'arm', name: 'Neil Armstrong', short: 'Armstrong', secret: 'First on the Moon' },
    { id: 'rid', name: 'Sally Ride', short: 'Sally Ride', secret: 'Youngest American' }
  ];
  var CARDS = [
    { id: 'onelap', k: 'gag', name: 'One lap of Earth', ask: 'In 1961 this cosmonaut became the first person ever to fly in space, going once round the Earth.',
      says: 'Yuri Gagarin! His spacecraft was called Vostok 1.' },
    { id: 'letsgo', k: 'gag', name: 'Let\u2019s go!', ask: 'As his flight began, he called out \u201cPoyekhali!\u201d, which is Russian for \u201cLet\u2019s go!\u201d.',
      says: 'Yuri Gagarin! He flew on 12 April 1961.' },
    { id: 'parachute', k: 'gag', name: 'Down by parachute', ask: 'Near the end of his flight, he left his capsule and came down to the ground by parachute, on his own.',
      says: 'Yuri Gagarin! A farm worker and her granddaughter saw him land.' },
    { id: 'laps48', k: 'ter', name: 'Round 48 times', ask: 'In June 1963 she went round the Earth 48 times, and spent almost three days in space.',
      says: 'Valentina Tereshkova! Her spacecraft was Vostok 6.' },
    { id: 'solo', k: 'ter', name: 'All on her own', ask: 'She is still the only woman to have flown into space solo, with nobody else on board.',
      says: 'Valentina Tereshkova! She was the first woman in space.' },
    { id: 'skydiver', k: 'ter', name: 'A skydiver first', ask: 'Before she went to space, she worked in a textile factory, and trained in skydiving at her local aeroclub.',
      says: 'Valentina Tereshkova! Her call sign in space was Chaika.' },
    { id: 'smallstep', k: 'arm', name: 'One small step', ask: 'Stepping onto the Moon in 1969, he called it \u201cone small step\u201d for a man, and \u201cone giant leap\u201d for mankind.',
      says: 'Neil Armstrong! He was the first person to walk on the Moon.' },
    { id: 'eagle', k: 'arm', name: 'Outside the Eagle', ask: 'He and Buzz Aldrin spent two and a half hours on the Moon, outside their lunar module, the Eagle.',
      says: 'Neil Armstrong! Their mission was Apollo 11.' },
    { id: 'scoutbadge', k: 'arm', name: 'A Scout badge', ask: 'Among the few things of his own that he took to the Moon and back was a World Scout Badge.',
      says: 'Neil Armstrong! He had been a test pilot, too.' },
    { id: 'upat32', k: 'rid', name: 'Up at 32', ask: 'In 1983 she became the youngest American astronaut to fly in space, at the age of 32.',
      says: 'Sally Ride! She was the first American woman in space.' },
    { id: 'arm7', k: 'rid', name: 'The arm made a 7', ask: 'On her mission she worked the shuttle\u2019s robot arm, and once moved it into the shape of a 7, as on the mission\u2019s badge.',
      says: 'Sally Ride! The mission was called STS-7.' },
    { id: 'sixbooks', k: 'rid', name: 'Six books for kids', ask: 'She was a physicist, and helped to write six books about space for children, to get them into science.',
      says: 'Sally Ride! She loved to fly, and learned to fly planes too.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'gagyearq', q: 'In what year did Yuri Gagarin fly into space?',
      opts: ['1961', '1861', '2001'], right: 0,
      why: 'He flew on 12 April 1961.' },
    { id: 'gagroundq', q: 'How many times did Vostok 1 go round the Earth?',
      opts: ['Once', 'Ten times', 'A hundred times'], right: 0,
      why: 'It went once round the Earth, in under two hours.' },
    { id: 'terfirstq', q: 'Valentina Tereshkova was the first woman to do what?',
      opts: ['Fly into space', 'Sail round the world', 'Climb a mountain'], right: 0,
      why: 'She was the first woman in space, in June 1963.' },
    { id: 'terjobq', q: 'Before she trained for space, where did Valentina Tereshkova work?',
      opts: ['In a textile factory', 'In a zoo', 'In a library'], right: 0,
      why: 'She worked in a textile factory, and was a skydiver too.' },
    { id: 'armyearq', q: 'In what year did Neil Armstrong walk on the Moon?',
      opts: ['1969', '1929', '1999'], right: 0,
      why: 'Apollo 11 landed on the Moon on 20 July 1969.' },
    { id: 'armwhoq', q: 'Who walked on the Moon with Neil Armstrong?',
      opts: ['Buzz Aldrin', 'Yuri Gagarin', 'Sally Ride'], right: 0,
      why: 'Buzz Aldrin was with him, outside the Eagle.' },
    { id: 'ridesportq', q: 'Which sport did Sally Ride play well as a girl?',
      opts: ['Tennis', 'Cricket', 'Ice hockey'], right: 0,
      why: 'She was a good tennis player, ranked in Southern California.' },
    { id: 'ridejobq', q: 'Sally Ride was an astronaut, and also a what?',
      opts: ['Physicist', 'Painter', 'Composer'], right: 0,
      why: 'She was a physicist.' }
  ];
  GG.ASTRONAUTS_FACTS = [
    'Yuri Gagarin\u2019s spacecraft, Vostok 1, was launched from the Baikonur Cosmodrome on 12 April 1961.',
    'Vostok 1 went once round the Earth, and the whole flight took under two hours.',
    'Vostok 1\u2019s call sign during the flight was Kedr, which means cedar.',
    'Valentina Tereshkova flew Vostok 6 on 16 June 1963, all on her own.',
    'Valentina Tereshkova\u2019s call sign in space was Chaika.',
    'Neil Armstrong was a naval aviator, a test pilot and a university professor.',
    'Neil Armstrong flew the X-15, a rocket plane, seven times.',
    'On Gemini 8, Neil Armstrong and his crewmate made the first ever docking of two spacecraft.',
    'Sally Ride flew on the Space Shuttle mission STS-7, in June 1983.',
    'Sally Ride was the first American woman in space, and the third woman in space of all.',
    'On her mission, Sally Ride used the shuttle\u2019s robot arm to put a satellite out into space, and to fetch it back.',
    'Sally Ride Science made fun science programmes and books for older primary and middle school pupils.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SP0 = '#0e1430', SP1 = '#24306a', SKY0 = '#7ab8e8', SKY1 = '#d8eefa', OCEAN = '#3a7ac8', LAND = '#5aa84a', LANDD = '#3e8a3a',
    SUIT = '#f2f2ee', SUITD = '#c8c8c4', VISOR = '#e0b84a', ORANGE = '#e8803a', SILVER = '#c8ccd4', SILVERD = '#8a909c',
    FOIL = '#d8a83a', FOILD = '#a87a24', MOON = '#a8a8ae', MOOND = '#7e7e86', GRASS = '#7ab84a', GRASSD = '#5a983a', PANEL = '#2a4a9a', SKIN = '#e8b894';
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
  /* dark space, with a scatter of stars that always sit in the same places */
  function space(c, x, y, w, h) {
    backdrop(c, x, y, w, h, SP0, SP1);
    var n = Math.max(4, Math.round(w * h / 700));
    for (var i = 0; i < n; i++) {
      var sx = x + 2 + ((i * 73 + 11) % Math.max(1, w - 4)), sy = y + 2 + ((i * 41 + 7) % Math.max(1, h - 4));
      c.fillStyle = i % 3 ? 'rgba(255,255,255,0.75)' : 'rgba(255,240,200,0.9)'; circ(c, sx, sy, i % 4 ? 0.8 : 1.3);
    }
  }
  /* the Earth, seen from space, its middle at (x, y), r across */
  function earth(c, x, y, r) {
    c.fillStyle = 'rgba(140,200,255,0.3)'; circ(c, x, y, r * 1.08);
    c.fillStyle = OCEAN; circ(c, x, y, r);
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
    c.fillStyle = LAND;
    poly(c, [[x - r * 0.9, y - r * 0.5], [x - r * 0.35, y - r * 0.72], [x - r * 0.1, y - r * 0.3], [x - r * 0.4, y + r * 0.05], [x - r * 0.75, y - r * 0.05]]); c.fill();
    poly(c, [[x + r * 0.15, y - r * 0.05], [x + r * 0.62, y - r * 0.2], [x + r * 0.8, y + r * 0.35], [x + r * 0.45, y + r * 0.85], [x + r * 0.2, y + r * 0.45]]); c.fill();
    c.fillStyle = LANDD; ell(c, x - r * 0.5, y - r * 0.35, r * 0.18, r * 0.1, -0.3);
    c.fillStyle = 'rgba(255,255,255,0.8)'; ell(c, x - r * 0.1, y + r * 0.6, r * 0.42, r * 0.07, 0.15); ell(c, x + r * 0.3, y - r * 0.6, r * 0.36, r * 0.06, -0.1);
    c.fillStyle = 'rgba(10,20,50,0.28)'; c.beginPath(); c.arc(x + r * 0.45, y + r * 0.25, r * 1.05, 0, TAU); c.arc(x, y, r * 1.2, 0, TAU, true); c.fill('evenodd');
    c.restore();
  }
  /* Vostok: its round capsule in front and its cone-shaped back part, the
     capsule's middle at (x, y), s big, turned by a */
  function vostok(c, x, y, s, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0); c.scale(s, s);
    nib(c, SILVERD, 0.8); sline(c, -12, -9, -20, -16); sline(c, -12, 9, -20, 16);
    c.fillStyle = SILVERD; poly(c, [[-4, -6], [-12, -9], [-26, -4], [-26, 4], [-12, 9], [-4, 6]]); c.fill();
    c.fillStyle = SILVER; poly(c, [[-12, -7], [-24, -3], [-24, 0], [-12, 0]]); c.fill();
    c.fillStyle = SILVER; circ(c, 2, 0, 9);
    c.fillStyle = SILVERD; c.fillRect(-6, -1.2, 17, 2.4);
    c.restore();
  }
  /* an astronaut in a white spacesuit, standing, feet at (x, y), s big;
     step: how far one leg is forward, from -1 to 1 */
  function astronaut(c, x, y, s, step) {
    var k = step || 0;
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = SUITD; c.fillRect(-7, -28, 4, 16);
    c.fillStyle = SUIT; GG.roundRect(c, -5, -30, 12, 16, 3); c.fill();
    c.fillStyle = SUIT; poly(c, [[-4, -15], [-1, -15], [-1 + k * 3, -1], [-5 + k * 3, -1]]); c.fill();
    c.fillStyle = SUITD; poly(c, [[1, -15], [5, -15], [4 - k * 3, -1], [0 - k * 3, -1]]); c.fill();
    c.fillStyle = '#9a9a9e'; c.fillRect(-6 + k * 3, -2, 6, 3); c.fillRect(-1 - k * 3, -2, 6, 3);
    nib(c, SUIT, 3.2); sline(c, 5, -27, 9, -18);
    c.fillStyle = SUIT; circ(c, 1, -35, 6.5);
    c.fillStyle = VISOR; ell(c, 2.5, -35, 4.4, 3.6, 0);
    c.fillStyle = 'rgba(255,255,255,0.55)'; ell(c, 1.2, -36.5, 1.5, 0.8, -0.4);
    c.restore();
  }
  /* a cosmonaut in an orange suit and white helmet, waving, feet at (x, y), s big */
  function cosmonaut(c, x, y, s, wave) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = ORANGE; GG.roundRect(c, -6, -30, 12, 17, 3); c.fill();
    c.fillStyle = '#c86a2a'; c.fillRect(-5, -14, 4.5, 13); c.fillRect(0.5, -14, 4.5, 13);
    c.fillStyle = '#4a4a50'; c.fillRect(-6, -2, 6, 3); c.fillRect(0, -2, 6, 3);
    nib(c, ORANGE, 3.2); sline(c, -5, -27, -9, -17);
    var wv = wave || 0; sline(c, 5, -27, 10, -33 + wv * 2); sline(c, 10, -33 + wv * 2, 11 + wv, -40);
    c.fillStyle = '#f6f6f2'; circ(c, 0, -36, 7);
    c.fillStyle = SKIN; ell(c, 0.5, -35.5, 4.4, 4.8, 0);
    c.fillStyle = '#d8d8d4'; c.fillRect(-6, -43, 12, 2);
    c.restore();
  }
  /* a parachute, its top middle at (x, y), r wide, cols: its two colours */
  function parachute(c, x, y, r, col0, col1) {
    var n = 6, i;
    for (i = 0; i < n; i++) {
      var a0 = Math.PI + i * Math.PI / n, a1 = a0 + Math.PI / n;
      c.fillStyle = i % 2 ? col1 : col0;
      c.beginPath(); c.moveTo(x, y + r * 0.55); c.lineTo(x + Math.cos(a0) * r, y + r * 0.55 + Math.sin(a0) * r * 0.55); c.lineTo(x + Math.cos(a1) * r, y + r * 0.55 + Math.sin(a1) * r * 0.55); c.closePath(); c.fill();
    }
    c.fillStyle = col0; c.beginPath(); c.ellipse(x, y + r * 0.55, r, r * 0.55, 0, Math.PI, TAU); c.fill();
    for (i = 0; i < n; i++) { var a = Math.PI + (i + 0.5) * Math.PI / n; c.fillStyle = i % 2 ? col1 : col0; c.beginPath(); c.moveTo(x, y + r * 0.55); c.ellipse(x, y + r * 0.55, r, r * 0.55, 0, a - Math.PI / (2 * n), a + Math.PI / (2 * n)); c.closePath(); c.fill(); }
    c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(x - r, y + r * 0.5, r * 2, r * 0.08);
    nib(c, 'rgba(60,60,70,0.7)', 0.7);
    [-1, -0.5, 0.5, 1].forEach(function (q) { sline(c, x + q * r, y + r * 0.55, x, y + r * 1.6); });
  }
  /* a skydiver hanging under a parachute; (x, y) is the top of the parachute */
  function skydiver(c, x, y, r, col, suit) {
    parachute(c, x, y, r, '#f6f6f2', col || '#e85a6a');
    var py = y + r * 1.6, s = r / 20;
    c.fillStyle = suit || '#4a6ac8'; GG.roundRect(c, x - 3 * s, py, 6 * s, 9 * s, 2 * s); c.fill();
    c.fillStyle = suit ? '#c86a2a' : '#3a4a8a'; c.fillRect(x - 3 * s, py + 9 * s, 2.4 * s, 7 * s); c.fillRect(x + 0.6 * s, py + 9 * s, 2.4 * s, 7 * s);
    c.fillStyle = SKIN; circ(c, x, py - 2.5 * s, 2.6 * s);
    c.fillStyle = '#e8e4d8'; c.beginPath(); c.arc(x, py - 2.9 * s, 2.8 * s, Math.PI, TAU); c.fill();
  }
  /* a skydiver in free fall, arms and legs spread, its middle at (x, y), s big */
  function freefaller(c, x, y, s) {
    nib(c, '#4a6ac8', 2.4 * s); sline(c, x - 3 * s, y - 2 * s, x - 9 * s, y - 6 * s); sline(c, x + 3 * s, y - 2 * s, x + 9 * s, y - 6 * s);
    nib(c, '#3a4a8a', 2.6 * s); sline(c, x - 2 * s, y + 4 * s, x - 7 * s, y + 10 * s); sline(c, x + 2 * s, y + 4 * s, x + 7 * s, y + 10 * s);
    c.fillStyle = '#4a6ac8'; GG.roundRect(c, x - 3.5 * s, y - 4 * s, 7 * s, 10 * s, 3 * s); c.fill();
    c.fillStyle = SKIN; circ(c, x, y - 7 * s, 3 * s);
    c.fillStyle = '#e8e4d8'; c.beginPath(); c.arc(x, y - 7.4 * s, 3.2 * s, Math.PI, TAU); c.fill();
  }
  /* a little high-winged aeroplane, from the side, its middle at (x, y), s big, flying left */
  function plane(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#e8e4da'; poly(c, [[-14, -2], [-10, -5], [10, -4], [16, -9], [18, -9], [16, 1], [-12, 3]]); c.fill();
    c.fillStyle = '#c84a4a'; c.fillRect(-12, 0, 26, 1.6);
    c.fillStyle = '#d8d4ca'; c.fillRect(-8, -7, 16, 2);
    nib(c, '#6a6a70', 1); sline(c, -15, -6, -15, 2);
    nib(c, '#6a6a70', 0.8); sline(c, -2, 3, -3, 6); sline(c, 4, 3, 5, 6);
    c.restore();
  }
  function field(c, x, y, w, h) {
    backdrop(c, x, y, w, h, GRASS, GRASSD);
    nib(c, 'rgba(255,255,255,0.18)', 1); for (var i = 0; i < 5; i++) sline(c, x + i * w / 5 + 4, y + h * 0.4, x + i * w / 5 + 14, y + h * 0.4);
  }
  /* the grey ground of the Moon, with a few small craters */
  function moonGround(c, x, y, w, h) {
    backdrop(c, x, y, w, h, MOON, MOOND);
    c.fillStyle = 'rgba(70,70,78,0.35)';
    [[0.18, 0.5, 0.1], [0.72, 0.35, 0.07], [0.86, 0.78, 0.12]].forEach(function (q) { ell(c, x + q[0] * w, y + q[1] * h, q[2] * w, q[2] * w * 0.3, 0); });
    c.fillStyle = 'rgba(255,255,255,0.18)'; ell(c, x + 0.45 * w, y + 0.7 * h, 0.2 * w, 0.03 * w, 0);
  }
  /* a boot print in the dust, its middle at (x, y), s big */
  function bootprint(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s * 0.45);
    c.fillStyle = 'rgba(60,60,68,0.45)'; ell(c, 0, 0, 7, 3.2, 0);
    nib(c, 'rgba(200,200,206,0.45)', 0.8); sline(c, -3.5, -0.8, 3.5, -0.8); sline(c, -3.5, 1, 3.5, 1);
    c.restore();
  }
  /* the lunar module Eagle: its gold-wrapped lower part on four legs, and
     the grey part above; its feet at y, its middle at x, s big */
  function lander(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    nib(c, '#b8b8be', 1.6);
    sline(c, -10, -16, -20, 0); sline(c, 10, -16, 20, 0); sline(c, -6, -14, -9, 0); sline(c, 6, -14, 9, 0);
    c.fillStyle = '#b8b8be'; ell(c, -20, 0, 3.5, 1.2, 0); ell(c, 20, 0, 3.5, 1.2, 0);
    nib(c, '#9a9aa0', 0.8); sline(c, 16, -7, 19, -2); sline(c, 14, -11, 18, -6);
    c.fillStyle = FOIL; poly(c, [[-13, -26], [13, -26], [15, -20], [13, -13], [-13, -13], [-15, -20]]); c.fill();
    c.fillStyle = FOILD; c.fillRect(-13, -20, 26, 1.4); c.fillRect(-4, -26, 1.2, 13);
    c.fillStyle = '#c8c8cc'; poly(c, [[-10, -26], [-11, -36], [-5, -42], [7, -42], [11, -36], [10, -26]]); c.fill();
    c.fillStyle = '#9a9aa2'; poly(c, [[-11, -36], [-5, -42], [-3, -42], [-8, -36]]); c.fill();
    c.fillStyle = '#5a5a62'; c.fillRect(-2, -45, 1.4, 4);
    c.restore();
  }
  /* the shuttle from above, its bay doors open, its nose pointing right;
     its middle at (x, y), s big */
  function shuttle(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#2a2e36'; poly(c, [[18, -9], [-28, -28], [-40, -28], [-40, 28], [-28, 28], [18, 9]]); c.fill();
    c.fillStyle = '#f2f2ee'; poly(c, [[14, -8], [-28, -26], [-38, -26], [-38, 26], [-28, 26], [14, 8]]); c.fill();
    c.fillStyle = '#f2f2ee'; GG.roundRect(c, -44, -9, 80, 18, 6); c.fill();
    c.beginPath(); c.moveTo(34, -9); c.quadraticCurveTo(50, -6, 52, 0); c.quadraticCurveTo(50, 6, 34, 9); c.closePath(); c.fill();
    c.fillStyle = '#2a2e36'; c.beginPath(); c.moveTo(44, -5); c.quadraticCurveTo(52, -3, 52, 0); c.quadraticCurveTo(52, 3, 44, 5); c.closePath(); c.fill();
    c.fillStyle = '#d8d8d4'; poly(c, [[-48, -3], [-44, -3], [-44, 3], [-48, 3]]); c.fill();
    c.fillStyle = '#4a4e5a'; c.fillRect(-36, -6, 64, 12);
    c.fillStyle = '#e8e8ea'; c.fillRect(-36, -12, 64, 4); c.fillRect(-36, 8, 64, 4);
    nib(c, '#b8b8c0', 0.6); for (var i = -32; i < 28; i += 8) { sline(c, i, -12, i, -8); sline(c, i, 8, i, 12); }
    c.restore();
  }
  /* the shuttle's robot arm: from its shoulder at (x, y), two long parts
     at angles a0 and a1, s big; returns where its hand is */
  function robotArm(c, x, y, s, a0, a1) {
    var L0 = 26 * s, L1 = 24 * s, ex = x + Math.cos(a0) * L0, ey = y + Math.sin(a0) * L0, hx = ex + Math.cos(a1) * L1, hy = ey + Math.sin(a1) * L1;
    nib(c, '#e8e8ea', 3.2 * s); sline(c, x, y, ex, ey); sline(c, ex, ey, hx, hy);
    nib(c, '#9a9aa0', 1 * s); sline(c, x, y, ex, ey);
    c.fillStyle = '#5a5e6a'; circ(c, x, y, 2.2 * s); circ(c, ex, ey, 2.2 * s); circ(c, hx, hy, 2 * s);
    return [hx, hy];
  }
  /* a satellite: a gold box with two blue solar panels, its middle at (x, y), s big */
  function satellite(c, x, y, s, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0); c.scale(s, s);
    nib(c, '#9a9aa0', 1); sline(c, -16, 0, 16, 0);
    [-1, 1].forEach(function (q) {
      c.fillStyle = PANEL; c.fillRect(q < 0 ? -30 : 14, -6, 16, 12);
      nib(c, 'rgba(160,190,255,0.6)', 0.6); for (var i = 1; i < 4; i++) sline(c, (q < 0 ? -30 : 14) + i * 4, -6, (q < 0 ? -30 : 14) + i * 4, 6); sline(c, q < 0 ? -30 : 14, 0, q < 0 ? -14 : 30, 0);
    });
    c.fillStyle = FOIL; c.fillRect(-7, -7, 14, 14);
    c.fillStyle = FOILD; c.fillRect(-7, -1, 14, 2);
    c.restore();
  }
  /* a book standing, seen from its spine, at (x, y) its bottom left, w wide and h tall */
  function bookSpine(c, x, y, w, h, col) {
    c.fillStyle = col; c.fillRect(x, y - h, w, h);
    c.fillStyle = 'rgba(255,255,255,0.75)'; c.fillRect(x + 2, y - h + 6, w - 4, 2); c.fillRect(x + 2, y - 8, w - 4, 2);
    c.fillStyle = '#ffd84a'; circ(c, x + w / 2, y - h / 2, Math.min(w, h) * 0.18);
  }
  /* the World Scout badge: a purple round badge with a white rope ring
     and a white lily in the middle; its middle at (x, y), r across */
  function scoutBadge(c, x, y, r) {
    c.fillStyle = '#5a2a8a'; circ(c, x, y, r);
    nib(c, '#f6f2fa', r * 0.08); c.beginPath(); c.arc(x, y, r * 0.8, 0, TAU); c.stroke();
    nib(c, '#5a2a8a', r * 0.04); for (var i = 0; i < 24; i++) { var a = i * TAU / 24; sline(c, x + Math.cos(a) * r * 0.76, y + Math.sin(a) * r * 0.76, x + Math.cos(a + 0.12) * r * 0.84, y + Math.sin(a + 0.12) * r * 0.84); }
    c.fillStyle = '#f6f2fa';
    c.beginPath(); c.moveTo(x, y - r * 0.55); c.quadraticCurveTo(x + r * 0.2, y - r * 0.2, x + r * 0.08, y + r * 0.1); c.lineTo(x - r * 0.08, y + r * 0.1); c.quadraticCurveTo(x - r * 0.2, y - r * 0.2, x, y - r * 0.55); c.fill();
    [-1, 1].forEach(function (q) { c.beginPath(); c.moveTo(x + q * r * 0.06, y + r * 0.05); c.quadraticCurveTo(x + q * r * 0.5, y - r * 0.35, x + q * r * 0.42, y - r * 0.05); c.quadraticCurveTo(x + q * r * 0.34, y + r * 0.12, x + q * r * 0.12, y + r * 0.18); c.closePath(); c.fill(); });
    c.fillRect(x - r * 0.3, y + r * 0.14, r * 0.6, r * 0.1);
    c.beginPath(); c.moveTo(x - r * 0.1, y + r * 0.24); c.lineTo(x + r * 0.1, y + r * 0.24); c.lineTo(x, y + r * 0.48); c.closePath(); c.fill();
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'onelap') {
      space(c, 18, 54, 184, 248);
      earth(c, 110, 184, 44);
      nib(c, 'rgba(255,216,74,0.7)', 1.6); c.setLineDash([5, 5]); c.beginPath(); c.ellipse(110, 184, 84, 64, 0, 0, TAU); c.stroke(); c.setLineDash([]);
      vostok(c, 116, 120, 1.2, 0);
      box(c, '1961', 110, 86, 80);
      tag(c, 'one lap of Earth', 110, 282);
    } else if (id === 'letsgo') {
      backdrop(c, 18, 54, 184, 248, '#f8d6a0', '#a8d0ec');
      field(c, 18, 236, 184, 66);
      cosmonaut(c, 110, 250, 3.4, 1);
      box(c, 'Let\u2019s go!', 110, 86, 112);
      tag(c, 'let\u2019s go!', 110, 282);
    } else if (id === 'parachute') {
      sky(c, 18, 54, 184, 248); field(c, 18, 240, 184, 62);
      skydiver(c, 86, 80, 40, ORANGE, ORANGE);
      parachute(c, 170, 170, 16, '#f6f6f2', ORANGE);
      c.fillStyle = SILVERD; circ(c, 170, 205, 7);
      tag(c, 'down by parachute', 110, 282);
    } else if (id === 'laps48') {
      space(c, 18, 54, 184, 248);
      earth(c, 110, 176, 44);
      nib(c, 'rgba(255,216,74,0.42)', 1.1);
      for (i = 0; i < 8; i++) { c.beginPath(); c.ellipse(110, 176, 66 + i * 2.2, 26 + i * 1.6, -0.5 + i * 0.13, 0, TAU); c.stroke(); }
      vostok(c, 60, 132, 1.0, -0.45);
      box(c, '48 times', 110, 86, 104);
      tag(c, 'round 48 times', 110, 282);
    } else if (id === 'solo') {
      space(c, 18, 54, 184, 248);
      earth(c, 186, 270, 70);
      /* the capsule, opened up to show its one seat, and her in it */
      c.fillStyle = SILVERD; circ(c, 96, 150, 58);
      c.fillStyle = '#e8e8ec'; circ(c, 96, 150, 50);
      c.fillStyle = '#c8ccd8'; c.fillRect(52, 178, 88, 8);
      cosmonaut(c, 96, 180, 2.1, 1);
      tag(c, 'all on her own', 110, 282);
    } else if (id === 'skydiver') {
      sky(c, 18, 54, 184, 248); field(c, 18, 246, 184, 56);
      plane(c, 70, 84, 2.2);
      /* in free fall, arms and legs spread wide */
      freefaller(c, 134, 170, 2.4);
      c.fillStyle = '#d8d4ca'; c.fillRect(30, 226, 40, 20); c.fillStyle = '#b8b4aa'; poly(c, [[26, 228], [50, 214], [74, 228]]); c.fill();
      tag(c, 'a skydiver first', 110, 282);
    } else if (id === 'smallstep') {
      space(c, 18, 54, 184, 150); moonGround(c, 18, 196, 184, 106);
      earth(c, 168, 92, 16);
      lander(c, 70, 232, 2.1);
      astronaut(c, 130, 246, 2.3, 0.8);
      bootprint(c, 158, 258, 1.6); bootprint(c, 176, 266, 1.6);
      tag(c, 'one small step', 110, 282);
    } else if (id === 'eagle') {
      space(c, 18, 54, 184, 150); moonGround(c, 18, 196, 184, 106);
      lander(c, 110, 228, 2.8);
      astronaut(c, 44, 244, 1.8, 0.3); astronaut(c, 178, 248, 1.8, -0.4);
      tag(c, 'outside the Eagle', 110, 282);
    } else if (id === 'scoutbadge') {
      space(c, 18, 54, 184, 248);
      c.fillStyle = MOON; circ(c, 160, 236, 70);
      scoutBadge(c, 98, 150, 52);
      tag(c, 'a Scout badge', 110, 282);
    } else if (id === 'upat32') {
      space(c, 18, 54, 184, 248);
      earth(c, 40, 280, 70);
      astronaut(c, 132, 246, 3.6, 0);
      box(c, 'Age 32', 70, 96, 96);
      tag(c, 'up at 32', 110, 282);
    } else if (id === 'arm7') {
      space(c, 18, 54, 184, 248);
      earth(c, 60, 300, 90);
      shuttle(c, 110, 190, 1.75);
      robotArm(c, 62, 172, 1.7, -0.08, 2.08);
      box(c, '7', 170, 90, 44);
      tag(c, 'the arm made a 7', 110, 282);
    } else if (id === 'sixbooks') {
      backdrop(c, 18, 54, 184, 248, '#f6efe0', '#e6dac4');
      c.fillStyle = '#a07a50'; c.fillRect(18, 236, 184, 14);
      var cols = ['#3a5aa8', '#c84a5a', '#3a8a6a', '#e8a03a', '#7a4aa8', '#2a7ab0'];
      for (i = 0; i < 6; i++) bookSpine(c, 34 + i * 26, 236, 22, 110 + (i % 3) * 14, cols[i]);
      c.fillStyle = '#ffd84a'; for (i = 0; i < 3; i++) circ(c, 60 + i * 50, 88, 3);
      tag(c, 'six books for kids', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1a2350';
  var IX = { gag: 238, ter: 284, arm: 330, rid: 376 }, IY = 86;
  var WX = { gag: 222, ter: 310, arm: 222, rid: 310 }, WY = { gag: 140, ter: 140, arm: 206, rid: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* how far round the Earth Vostok 1 has gone, from 0 to 1 */
  function orbiting(f) { return ease(clamp(((+f || 0) - 0.04) / 0.86, 0, 1)); }
  /* how far down the skydiver has come, from 0 to 1, and whether her parachute is open */
  function floating(f) { var u = clamp(((+f || 0) - 0.04) / 0.86, 0, 1); return { down: u < 0.25 ? u * 1.6 : 0.4 + (u - 0.25) * 0.8, open: u >= 0.25 }; }
  /* how far the astronaut has come down the ladder and stepped out, from 0 to 1 */
  function stepping(f) { return clamp(((+f || 0) - 0.04) / 0.82, 0, 1); }
  /* how far the robot arm has lifted the satellite out, from 0 to 1 */
  function reaching(f) { return ease(clamp(((+f || 0) - 0.04) / 0.7, 0, 1)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, u;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'gag') {
      space(c, x, y, WW, WH);
      earth(c, x + 42, y + 31, 17);
      nib(c, 'rgba(255,216,74,0.45)', 1); c.setLineDash([3, 3]); c.beginPath(); c.ellipse(x + 42, y + 31, 34, 22, 0, 0, TAU); c.stroke(); c.setLineDash([]);
      u = lit ? orbiting(f) : 0;
      var oa = -Math.PI / 2 + u * TAU;
      if (lit && u > 0) { nib(c, 'rgba(255,216,74,0.95)', 1.6); c.beginPath(); c.ellipse(x + 42, y + 31, 34, 22, 0, -Math.PI / 2, oa); c.stroke(); }
      vostok(c, x + 42 + Math.cos(oa) * 34, y + 31 + Math.sin(oa) * 22, 0.4, oa + Math.PI / 2 + Math.PI);
    } else if (k === 'ter') {
      sky(c, x, y, WW, WH); field(c, x, y + 50, WW, 12);
      plane(c, x + 22, y + 9, 0.8);
      var F = lit ? floating(f) : { down: 1, open: true }, py = y + 14 + F.down * 30;
      if (F.open) skydiver(c, x + 54, py - 14, 9, '#e85a6a');
      else freefaller(c, x + 54, py, 0.7);
    } else if (k === 'arm') {
      space(c, x, y, WW, WH); moonGround(c, x, y + 44, WW, 18);
      earth(c, x + 72, y + 12, 6);
      lander(c, x + 28, y + 52, 0.78);
      /* the ladder down its front leg */
      nib(c, '#c8c8ce', 0.8); sline(c, x + 40, y + 33, x + 43, y + 52); sline(c, x + 43, y + 33, x + 46, y + 52);
      for (var r = 0; r < 4; r++) sline(c, x + 40.6 + r * 0.7, y + 36 + r * 4.4, x + 43.6 + r * 0.7, y + 36 + r * 4.4);
      u = lit ? stepping(f) : 1;
      var down = Math.min(1, u * 1.8), out = Math.max(0, (u - 0.55) / 0.45);
      astronaut(c, x + 44 + out * 16, y + 33 + down * 20, 0.62, lit && out > 0 ? Math.sin(u * 14) * 0.6 : 0);
      if (out > 0.3) bootprint(c, x + 50 + out * 6, y + 57, 0.5);
      if (out > 0.8) bootprint(c, x + 58 + out * 6, y + 59, 0.5);
    } else {
      space(c, x, y, WW, WH);
      earth(c, x + 20, y + 74, 34);
      shuttle(c, x + 40, y + 40, 0.62);
      u = lit ? reaching(f) : 0;
      var hand = robotArm(c, x + 26, y + 36, 0.62, -0.1 - u * 1.0, 0.1 - u * 0.8);
      var go = lit ? Math.max(0, f - 0.8) * 30 : 0;
      satellite(c, hand[0] + go, hand[1] - 3 - go * 0.5, 0.3, -u * 0.6);
    }
    c.restore();
  }
  var SAY = { gag: 'once round the Earth', ter: 'skydiving down', arm: 'onto the Moon', rid: 'the robot arm' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-astronauts', BG, 0.6, function (e2) {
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
    if (k === 'gag') { space(c, x - 15, y - 15, 30, 30); earth(c, x - 4, y + 18, 14); vostok(c, x + 3, y - 4, 0.42, -0.4); }
    else if (k === 'ter') { sky(c, x - 15, y - 15, 30, 30); skydiver(c, x, y - 13, 10, '#e85a6a'); }
    else if (k === 'arm') { space(c, x - 15, y - 15, 30, 30); moonGround(c, x - 15, y + 6, 30, 9); lander(c, x, y + 10, 0.5); }
    else { space(c, x - 15, y - 15, 30, 30); shuttle(c, x - 2, y + 1, 0.3); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which astronaut is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Astronauts = GG.dr.kit('astronauts', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.orbiting = orbiting; SET.floating = floating; SET.stepping = stepping; SET.reaching = reaching;
  GG.pickTable(SET, {
    key: 'astronauts', pre: 'xi', per: PER_DAY, order: order, qs: QS, facts: GG.ASTRONAUTS_FACTS, next: 'nextCard',
    intro: 'Yuri Gagarin, Valentina Tereshkova, Neil Armstrong and Sally Ride are four famous astronauts.',
    q: 'Which astronaut is it?',
    run: 'Off to find out\u2026', more: 'And a question about famous astronauts:',
    at: 'the famous astronauts board'
  });
  GG.tableBase(SET, { label: ['FAMOUS ASTRONAUTS', 'famous astronauts board'], prompt: ['Tap to look at the famous astronauts', 'Tap to look at today\u2019s famous astronaut cards'], spot: [358, -1180, 300, 14, true, 2], key: 'astronauts', pre: 'xi', hint: 'Near here there is a famous astronauts board. Is each card about Yuri Gagarin, Valentina Tereshkova, Neil Armstrong or Sally Ride?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with the Earth and Vostok 1 on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      space(c, -15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      earth(c, -4, -24, 10); vostok(c, 6, -40, 0.36, -0.3);
    }], draw: ['xi-stage', GG.dr.scene(SET, 'screen-astronauts', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
