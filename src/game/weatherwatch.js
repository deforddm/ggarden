/* Guin's Garden - v1.380: Balloon, radar, satellite or buoy?

   A board of four ways people watch the weather: on the left of the card,
   a picture about one of them: a weather balloon (let go at the same times
   every day from over 800 places; it climbs higher than most planes fly;
   it grows bigger and bigger until it bursts, and a little parachute
   brings its sensors down), a weather radar (it sends out a pulse and
   listens for the echo; it spends nearly all its time listening; each one
   in the United Kingdom and Ireland sees rain out to 255 km), a weather
   satellite (some stay over one spot, 35,800 km above the equator; some go
   round from pole to pole every 100 minutes; at night they see the
   coldest, highest clouds as white) or a weather buoy (some drift with the
   currents; some are round and some are shaped like a boat; anchored ones
   measure the wind and its gusts); on the right, four little windows,
   where the card's one lights up in gold and comes to life. Each day three
   cards come up, one at a time, out of twelve, and she says which it is.
   The weather boards have the instruments in a weather station, the
   layers of the sky, fronts and storms, but none on how the weather is
   watched from high above, from space and at sea.
   Checked (December 2026):
   - US National Weather Service, Radiosonde Observation fact sheet:
     worldwide, over 800 upper-air stations, launching at the same times
     every day; the radiosonde sends back pressure, temperature, relative
     humidity and GPS position each second; the balloon, filled with
     hydrogen or helium, rises to over 35 km, growing from about 1.5 m to
     6 to 8 m across before it bursts, and a small orange parachute slows
     the radiosonde's fall; a flight can last more than two hours.
   - NOAA JetStream, How radar works: the radar sends a pulse and listens
     for the return, and from it works out how far away the target is; in
     an hour it spends a little more than 7 seconds sending pulses and the
     rest, 59 minutes and 53 seconds, listening.
   - Met Office, Types of observations: weather radars send out pulses to
     find where rain, hail and snow are and how heavy; 18 radars cover the
     United Kingdom and Ireland all day and night, each out to 255 km;
     geostationary satellites go round once every 24 hours, 35,800 km above
     the equator; polar orbiting ones go round about every 100 minutes,
     about 850 km up, and see most of the Earth at least twice a day;
     drifting buoys measure the sea's temperature and the air's pressure;
     moored buoys work for up to two years between visits.
   - Met Office, Observations from space: loops of satellite pictures show
     clouds moving; at night infrared pictures show the highest and coldest
     cloud tops as white.
   - NOAA National Data Buoy Center, the moored buoys: discus buoys are
     round, 3, 10 or 12 m across, and the 6 m NOMAD is boat-shaped; they
     measure the air's pressure, the wind's direction, speed and gusts, and
     the air and sea temperature.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.weatherwatch = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(34,56,78,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9255;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'bal', name: 'Weather balloon', short: 'Balloon', secret: 'High in the air' },
    { id: 'rad', name: 'Radar', short: 'Radar', secret: 'Finds rain and snow' },
    { id: 'sat', name: 'Satellite', short: 'Satellite', secret: 'Pictures from space' },
    { id: 'buo', name: 'Buoy', short: 'Buoy', secret: 'Floats at sea' }
  ];
  var CARDS = [
    { id: 'places', k: 'bal', name: 'Over 800 places', ask: 'Every day, at the same times, one is let go from each of over 800 places around the world.',
      says: 'Weather balloon! It carries a little box of sensors called a radiosonde.' },
    { id: 'higher', k: 'bal', name: 'Higher than planes', ask: 'It climbs more than 35 kilometres up, higher than most planes fly, sending back how warm and damp the air is every second.',
      says: 'Weather balloon! It is filled with hydrogen or helium.' },
    { id: 'bigger', k: 'bal', name: 'Bigger and bigger', ask: 'It starts about 1.5 metres wide and grows to over 6 metres wide before it bursts, and a little orange parachute brings its sensors down.',
      says: 'Weather balloon! A flight can last more than two hours.' },
    { id: 'pulse', k: 'rad', name: 'Pulse and echo', ask: 'It sends out a pulse and listens for the echo, which tells it where rain, hail or snow is and how far away.',
      says: 'Radar! It can tell how heavy the rain is, too.' },
    { id: 'listening', k: 'rad', name: 'Mostly listening', ask: 'In a whole hour it sends out pulses for only about 7 seconds, and spends all the rest of the time listening.',
      says: 'Radar! That is 59 minutes and 53 seconds of listening.' },
    { id: 'range', k: 'rad', name: 'Out to 255 km', ask: 'In 2026, eighteen of them watch over the United Kingdom and Ireland, each seeing rain up to 255 kilometres away.',
      says: 'Radar! They keep watch all day and all night.' },
    { id: 'geo', k: 'sat', name: 'Over one spot', ask: 'Some go round the Earth once every 24 hours, 35,800 kilometres above the equator, so they stay over the same spot.',
      says: 'Satellite! Its pictures, one after another, show the clouds moving.' },
    { id: 'polar', k: 'sat', name: 'Pole to pole', ask: 'Some go round from pole to pole about every 100 minutes, about 850 kilometres up.',
      says: 'Satellite! In a day it sees most of the Earth at least twice.' },
    { id: 'night', k: 'sat', name: 'Clouds at night', ask: 'At night it takes infrared pictures, in which the highest and coldest cloud tops look white.',
      says: 'Satellite! By day its pictures look like what your eyes would see from space.' },
    { id: 'drift', k: 'buo', name: 'Drifting along', ask: 'Some float wherever the ocean currents take them, measuring how warm the sea is and the pressure of the air.',
      says: 'Buoy! Ships at sea help send in weather readings too.' },
    { id: 'shapes', k: 'buo', name: 'Round or boat-shaped', ask: 'Some are round, 3, 10 or 12 metres across, and some are shaped like a boat.',
      says: 'Buoy! The boat-shaped ones are 6 metres long.' },
    { id: 'gusts', k: 'buo', name: 'Wind and gusts', ask: 'Anchored in the sea, it measures the wind and its gusts, the pressure of the air and how warm the air and sea are.',
      says: 'Buoy! An anchored one can keep working for up to two years between visits.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'placesq', q: 'From how many places are weather balloons let go every day?',
      opts: ['Over 800', 'Only 8', 'Just one'], right: 0,
      why: 'Weather balloons go up every day from over 800 places around the world.' },
    { id: 'chuteq', q: 'What brings a weather balloon\u2019s sensors back down after it bursts?',
      opts: ['A little parachute', 'A rocket', 'A kite'], right: 0,
      why: 'A small orange parachute slows the sensors\u2019 fall back to the ground.' },
    { id: 'echoq', q: 'What does a weather radar listen for?',
      opts: ['Echoes', 'Birdsong', 'Thunder'], right: 0,
      why: 'A weather radar sends out a pulse and listens for the echo.' },
    { id: 'rangeq', q: 'How far away can each weather radar in the United Kingdom see rain?',
      opts: ['255 kilometres', '5 kilometres', '5,000 kilometres'], right: 0,
      why: 'Each weather radar in the United Kingdom and Ireland can see rain up to 255 kilometres away.' },
    { id: 'polarq', q: 'How long does a satellite going from pole to pole take to go round the Earth?',
      opts: ['About 100 minutes', 'A week', 'A year'], right: 0,
      why: 'A satellite going round from pole to pole takes about 100 minutes.' },
    { id: 'geoq', q: 'Why does a satellite 35,800 kilometres above the equator stay over one spot?',
      opts: ['It goes round once every 24 hours', 'It is tied on', 'It stands still'], right: 0,
      why: 'It goes round the Earth once every 24 hours, just as the Earth turns, so it stays over the same spot.' },
    { id: 'driftq', q: 'What do drifting buoys float along with?',
      opts: ['Ocean currents', 'Passing ships', 'Flying seabirds'], right: 0,
      why: 'Drifting buoys float wherever the ocean currents take them.' },
    { id: 'nightq', q: 'In a satellite\u2019s night pictures, which clouds look white?',
      opts: ['The highest, coldest ones', 'The smallest', 'None'], right: 0,
      why: 'In infrared pictures at night, the highest and coldest cloud tops look white.' }
  ];
  GG.WEATHERWATCH_FACTS = [
    'Weather balloons are let go at the same times every day from over 800 places around the world.',
    'A weather balloon carries a little box of sensors, a radiosonde, which sends back the air\u2019s pressure, warmth and dampness every second.',
    'A weather balloon can climb more than 35 kilometres, higher than most planes fly.',
    'A weather balloon starts about 1.5 metres wide and grows to over 6 metres wide before it bursts.',
    'A small orange parachute brings a weather balloon\u2019s sensors back down, after a flight of two hours or more.',
    'A weather radar sends out a pulse and listens for the echo, which tells it where rain, hail or snow is, how heavy it is and how far away.',
    'In an hour, a weather radar sends out pulses for only about 7 seconds and spends the rest of the time listening.',
    'In 2026, 18 weather radars watch over the United Kingdom and Ireland all day and night, each seeing up to 255 kilometres.',
    'Some weather satellites go round 35,800 kilometres above the equator once every 24 hours, so they stay over the same spot.',
    'Other weather satellites go round from pole to pole about every 100 minutes, about 850 kilometres up, and see most of the Earth at least twice a day.',
    'Pictures from weather satellites, played one after another, show the clouds moving.',
    'At night, weather satellites take infrared pictures, in which the highest and coldest cloud tops look white.',
    'Drifting buoys float with the ocean currents, measuring the sea\u2019s warmth and the air\u2019s pressure.',
    'Some weather buoys are round, 3, 10 or 12 metres across, and some are shaped like a boat, 6 metres long.',
    'Anchored weather buoys measure the wind\u2019s direction, speed and gusts, the air\u2019s pressure, and how warm the air and sea are.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#22384e';
  var SKY0 = '#7ab4e4', SKY1 = '#cfe6f8', SEA = '#4a8ac0', SEA_D = '#3a72a6', WHITE = '#f6f6f2', LINE = '#8a96a2';
  var YEL = '#f0c030', YEL_D = '#c89a20', PANEL = '#3a6ab8', BODY = '#d8b040', LAND = '#6ab060', CLOUD = '#ffffff';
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
  function poly(c, pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
  function cloud(c, x, y, s, col) {
    c.fillStyle = col || CLOUD; circ(c, x, y, 8 * s); circ(c, x + 9 * s, y - 4 * s, 9 * s); circ(c, x + 19 * s, y, 7 * s); c.fillRect(x - 2 * s, y, 23 * s, 6 * s);
  }
  /* a weather balloon of radius r at (x, y), with its string and little sensor box */
  function balloon(c, x, y, r, lw) {
    nib(c, LINE, lw || 1.4); sline(c, x, y + r, x, y + r * 2.4);
    c.fillStyle = '#e8eaee'; c.fillRect(x - r * 0.28, y + r * 2.4, r * 0.56, r * 0.42);
    c.fillStyle = WHITE; ell(c, x, y, r * 0.92, r);
    nib(c, '#c8ccd4', lw || 1.2); c.beginPath(); c.ellipse(x, y, r * 0.92, r, 0, 0, TAU); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.9)'; ell(c, x - r * 0.35, y - r * 0.4, r * 0.18, r * 0.26);
  }
  /* a radar dome on its tower, the dome's middle at (x, y) */
  function radarTower(c, x, y, s) {
    c.fillStyle = '#9aa4ae'; c.fillRect(x - 3 * s, y + 6 * s, 6 * s, 30 * s);
    nib(c, '#7a848e', 1.4 * s); sline(c, x - 8 * s, y + 36 * s, x - 3 * s, y + 8 * s); sline(c, x + 8 * s, y + 36 * s, x + 3 * s, y + 8 * s);
    c.fillStyle = WHITE; c.beginPath(); c.arc(x, y + 6 * s, 10 * s, Math.PI, 0); c.closePath(); c.fill(); circ(c, x, y + 1 * s, 9.6 * s);
    nib(c, '#c8ccd4', 1 * s); sline(c, x - 9 * s, y + 2 * s, x + 9 * s, y + 2 * s); sline(c, x - 7 * s, y - 4 * s, x + 7 * s, y - 4 * s);
    c.fillStyle = '#b8c0c8'; c.fillRect(x - 11 * s, y + 6 * s, 22 * s, 3 * s);
  }
  function earth(c, x, y, r) {
    c.fillStyle = '#3a7ac8'; circ(c, x, y, r);
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
    c.fillStyle = LAND; ell(c, x - r * 0.35, y - r * 0.2, r * 0.32, r * 0.45, 0.3); ell(c, x + r * 0.35, y + r * 0.25, r * 0.28, r * 0.36, -0.4); ell(c, x + r * 0.1, y - r * 0.6, r * 0.25, r * 0.12);
    c.fillStyle = 'rgba(255,255,255,0.85)'; ell(c, x, y - r * 0.92, r * 0.5, r * 0.14); ell(c, x, y + r * 0.94, r * 0.45, r * 0.12);
    c.restore();
  }
  function satellite(c, x, y, s, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = PANEL; c.fillRect(-16 * s, -4 * s, 10 * s, 8 * s); c.fillRect(6 * s, -4 * s, 10 * s, 8 * s);
    nib(c, '#a8c0e8', 0.8 * s); sline(c, -11 * s, -4 * s, -11 * s, 4 * s); sline(c, 11 * s, -4 * s, 11 * s, 4 * s);
    nib(c, '#8a96a2', 1.2 * s); sline(c, -6 * s, 0, 6 * s, 0);
    c.fillStyle = BODY; c.fillRect(-4.5 * s, -5 * s, 9 * s, 10 * s);
    c.fillStyle = '#ffffff'; circ(c, 0, 6.5 * s, 2 * s);
    c.restore();
  }
  /* a round weather buoy with its mast and a little cup wind meter turned by ph */
  function buoy(c, x, y, s, ph) {
    nib(c, '#5a6470', 1.6 * s); sline(c, x, y - 6 * s, x, y - 26 * s);
    nib(c, '#5a6470', 1.2 * s); sline(c, x - 6 * s, y - 20 * s, x + 6 * s, y - 20 * s);
    c.fillStyle = '#e8eaee'; c.fillRect(x - 4 * s, y - 15 * s, 8 * s, 6 * s);
    var k, a = (ph || 0) * TAU;
    nib(c, '#5a6470', 1 * s); for (k = 0; k < 3; k++) { var aa = a + k * TAU / 3, ex = x + Math.cos(aa) * 5 * s, ey = y - 28 * s + Math.sin(aa) * 1.6 * s; sline(c, x, y - 28 * s, ex, ey); c.fillStyle = '#d84a4a'; circ(c, ex, ey, 1.5 * s); }
    c.fillStyle = YEL; c.beginPath(); c.ellipse(x, y - 2 * s, 12 * s, 6 * s, 0, 0, TAU); c.fill();
    c.fillStyle = YEL_D; c.fillRect(x - 12 * s, y - 2 * s, 24 * s, 4 * s);
    c.fillStyle = YEL; ell(c, x, y - 4 * s, 12 * s, 4 * s);
  }
  function waves(c, x, y, w, ph, col, amp) {
    c.fillStyle = col || SEA; c.beginPath(); c.moveTo(x, y + 140); c.lineTo(x, y);
    for (var i = 0; i <= w; i += 3) c.lineTo(x + i, y + Math.sin(i * 0.12 + (ph || 0) * TAU) * (amp || 2.4));
    c.lineTo(x + w, y + 140); c.lineTo(x, y + 140); c.closePath(); c.fill();
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
    if (id === 'places') {
      /* the Earth, with little balloons going up from all round it */
      earth(c, 110, 166, 62);
      var P = [[-40, -30], [-10, -48], [24, -40], [48, -10], [36, 30], [-4, 40], [-38, 20], [-52, -4], [10, -10], [-20, 0], [20, 14]];
      for (i = 0; i < P.length; i++) balloon(c, 110 + P[i][0], 166 + P[i][1] - 6, 3.4, 0.8);
      tag(c, 'over 800 places', 110, 282);
    } else if (id === 'higher') {
      backdrop(c, 18, 54, 184, 248, '#1e3a6a', SKY1);
      c.fillStyle = LAND; c.fillRect(18, 262, 184, 40);
      balloon(c, 120, 90, 16, 2);
      /* a plane far below it */
      c.fillStyle = WHITE; ell(c, 80, 190, 22, 4.5);
      poly(c, [76, 190, 64, 204, 70, 204, 88, 190], WHITE); poly(c, [76, 190, 64, 176, 70, 176, 88, 190], WHITE); poly(c, [60, 190, 54, 182, 58, 182, 66, 190], WHITE);
      cloud(c, 130, 222, 1.2);
      tag(c, 'higher than planes', 110, 282);
    } else if (id === 'bigger') {
      backdrop(c, 18, 54, 184, 248, '#3a64a0', SKY1);
      balloon(c, 50, 238, 7, 1.2); balloon(c, 90, 178, 12, 1.6); balloon(c, 146, 100, 22, 2);
      /* and the little orange parachute coming down with the sensor box */
      c.fillStyle = '#f08a30'; c.beginPath(); c.arc(170, 198, 12, Math.PI, 0); c.closePath(); c.fill();
      nib(c, LINE, 1); sline(c, 158, 198, 170, 220); sline(c, 182, 198, 170, 220); sline(c, 170, 198, 170, 220);
      c.fillStyle = '#e8eaee'; c.fillRect(166, 220, 8, 6);
      tag(c, 'bigger and bigger', 110, 282);
    } else if (id === 'pulse') {
      c.fillStyle = LAND; c.fillRect(18, 252, 184, 50);
      radarTower(c, 48, 206, 1.1);
      cloud(c, 150, 120, 1.3, '#9aa4b4');
      nib(c, '#4a8ad8', 2.4); for (i = 0; i < 6; i++) { var rx = 150 + i * 7, ry = 140 + (i % 2) * 6; sline(c, rx, ry, rx - 3, ry + 12); }
      nib(c, GOLD, 3); for (i = 0; i < 3; i++) { c.beginPath(); c.arc(48, 206, 30 + i * 22, -0.95, -0.35); c.stroke(); }
      nib(c, '#ffffff', 2.4); for (i = 0; i < 2; i++) { c.beginPath(); c.arc(166, 134, 22 + i * 18, Math.PI * 0.72, Math.PI * 1.0); c.stroke(); }
      tag(c, 'pulse and echo', 110, 282);
    } else if (id === 'listening') {
      /* a clock face for one hour: almost all of it listening, a hair of gold for the pulses */
      c.fillStyle = '#f4f0e6'; circ(c, 110, 160, 66);
      c.fillStyle = '#9ac8ec'; c.beginPath(); c.moveTo(110, 160); c.arc(110, 160, 60, -Math.PI / 2 + 0.03, Math.PI * 1.5); c.closePath(); c.fill();
      c.fillStyle = '#e0a020'; c.beginPath(); c.moveTo(110, 160); c.arc(110, 160, 60, -Math.PI / 2, -Math.PI / 2 + 0.03); c.closePath(); c.fill();
      nib(c, INK, 3); c.beginPath(); c.arc(110, 160, 66, 0, TAU); c.stroke();
      nib(c, INK, 2.4); for (i = 0; i < 12; i++) { var a = i / 12 * TAU; sline(c, 110 + Math.cos(a) * 58, 160 + Math.sin(a) * 58, 110 + Math.cos(a) * 64, 160 + Math.sin(a) * 64); }
      /* an ear, for listening */
      c.fillStyle = '#e8b890'; ell(c, 110, 162, 16, 22);
      nib(c, '#b8805a', 3); c.beginPath(); c.arc(112, 158, 8, Math.PI * 0.9, Math.PI * 2.3); c.stroke();
      tag(c, 'mostly listening', 110, 282);
    } else if (id === 'range') {
      /* a rain map: a ring round the radar with rain inside it */
      c.fillStyle = '#d8e8c8'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#a8cce8'; poly(c, [18, 54, 70, 54, 52, 120, 30, 200, 18, 230], '#a8cce8');
      c.fillStyle = 'rgba(90,190,90,0.8)'; ell(c, 136, 130, 30, 18, 0.4); ell(c, 80, 200, 24, 14, -0.3);
      c.fillStyle = 'rgba(240,210,60,0.9)'; ell(c, 140, 128, 12, 7, 0.4);
      c.fillStyle = 'rgba(70,150,220,0.8)'; ell(c, 150, 210, 18, 10);
      nib(c, INK, 2); c.setLineDash([6, 5]); c.beginPath(); c.arc(110, 166, 84, 0, TAU); c.stroke(); c.setLineDash([]);
      c.fillStyle = INK; circ(c, 110, 166, 5);
      tag(c, 'out to 255 km', 110, 282);
    } else if (id === 'geo') {
      c.fillStyle = '#141428'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#ffffff'; for (i = 0; i < 14; i++) circ(c, 24 + (i * 53) % 170, 60 + (i * 41) % 200, 1);
      earth(c, 110, 180, 34);
      nib(c, 'rgba(255,255,255,0.4)', 1.4); c.setLineDash([4, 4]); c.beginPath(); c.ellipse(110, 180, 84, 26, 0, 0, TAU); c.stroke(); c.setLineDash([]);
      nib(c, 'rgba(255,216,74,0.7)', 1.6); sline(c, 110, 154, 110, 116);
      satellite(c, 110, 106, 1.2, 0);
      tag(c, 'over one spot', 110, 282);
    } else if (id === 'polar') {
      c.fillStyle = '#141428'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#ffffff'; for (i = 0; i < 14; i++) circ(c, 26 + (i * 47) % 170, 62 + (i * 37) % 200, 1);
      earth(c, 110, 166, 46);
      nib(c, 'rgba(255,255,255,0.5)', 1.6); c.beginPath(); c.ellipse(110, 166, 24, 76, 0.15, 0, TAU); c.stroke();
      satellite(c, 128, 96, 1, 0.15);
      tag(c, 'pole to pole', 110, 282);
    } else if (id === 'night') {
      c.fillStyle = '#141428'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#3a3a4a'; circ(c, 110, 164, 74);
      c.save(); c.beginPath(); c.arc(110, 164, 74, 0, TAU); c.clip();
      c.fillStyle = '#5a5a6a'; ell(c, 80, 150, 30, 40, 0.3); ell(c, 146, 190, 26, 30);
      c.fillStyle = 'rgba(255,255,255,0.95)'; ell(c, 120, 120, 26, 12, -0.3); ell(c, 96, 196, 20, 9, 0.2);
      c.fillStyle = 'rgba(200,200,210,0.8)'; ell(c, 150, 150, 18, 8, 0.5); ell(c, 70, 112, 14, 6);
      nib(c, 'rgba(255,255,255,0.9)', 3); c.beginPath(); c.arc(124, 168, 16, 0.3, 4.2); c.stroke();
      c.restore();
      tag(c, 'clouds at night', 110, 282);
    } else if (id === 'drift') {
      waves(c, 18, 170, 184, 0, SEA, 3);
      /* a small drifting buoy: a ball with a little aerial, and the currents that carry it */
      nib(c, '#5a6470', 2.4); sline(c, 100, 158, 100, 126);
      c.fillStyle = '#e8eaee'; circ(c, 100, 168, 14); c.fillStyle = '#d84a4a'; c.fillRect(86, 160, 28, 4);
      waves(c, 18, 174, 184, 0.3, SEA, 2);
      nib(c, 'rgba(255,255,255,0.55)', 2.4);
      c.beginPath(); c.moveTo(30, 230); c.bezierCurveTo(70, 210, 110, 250, 170, 224); c.stroke();
      c.beginPath(); c.moveTo(30, 260); c.bezierCurveTo(80, 240, 120, 280, 180, 252); c.stroke();
      poly(c, [170, 224, 160, 220, 162, 230], 'rgba(255,255,255,0.55)'); poly(c, [180, 252, 170, 248, 172, 258], 'rgba(255,255,255,0.55)');
      tag(c, 'drifting along', 110, 282);
    } else if (id === 'shapes') {
      waves(c, 18, 196, 184, 0, SEA, 3);
      /* a round buoy and a boat-shaped one */
      buoy(c, 58, 200, 1.9, 0.1);
      poly(c, [110, 186, 196, 186, 186, 206, 118, 206], YEL);
      c.fillStyle = '#e8eaee'; c.fillRect(144, 168, 18, 18);
      nib(c, '#5a6470', 2.2); sline(c, 153, 168, 153, 132); sline(c, 144, 142, 162, 142);
      waves(c, 18, 202, 184, 0.4, SEA_D, 2);
      tag(c, 'round or boat-shaped', 110, 282);
    } else if (id === 'gusts') {
      waves(c, 18, 214, 184, 0, SEA, 3);
      /* wind lines blowing past a big round buoy */
      nib(c, '#ffffff', 2.4); for (i = 0; i < 4; i++) { var wy = 90 + i * 22; c.beginPath(); c.moveTo(24, wy); c.bezierCurveTo(60, wy - 8, 90, wy + 8, 130 - i * 6, wy); c.stroke(); }
      buoy(c, 140, 216, 2.4, 0.2);
      waves(c, 18, 222, 184, 0.4, SEA_D, 2);
      tag(c, 'wind and gusts', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#22384e';
  var IX = { bal: 238, rad: 284, sat: 330, buo: 376 }, IY = 86;
  var WX = { bal: 222, rad: 310, sat: 222, buo: 310 }, WY = { bal: 140, rad: 140, sat: 206, buo: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far up the balloon has risen, 0 to 1, and how big it has grown (its radius) */
  function rise(t) { var p = beat(t); return { up: p, r: 4 + 6 * p }; }
  /* the pulse going out (0 to 1) in the first half, then its echo coming back (0 to 1) */
  function pulse(t) { var p = beat(t); return { out: clamp(p / 0.5, 0, 1), back: clamp((p - 0.5) / 0.5, 0, 1) }; }
  /* how far round the Earth the satellite has gone, 0 to 1 */
  function orbit(t) { return beat(t); }
  /* how far the buoy has bobbed (-1 to 1) and how far its cups have turned, 0 to 1 */
  function bob(t) { var p = beat(t); return { y: Math.sin(p * TAU), cups: (p * 4) % 1 }; }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    backdrop(c, x, y, WW, WH, SKY0, SKY1);
    if (k === 'bal') {
      c.fillStyle = LAND; c.fillRect(x, y + 54, WW, 8);
      var s = lit ? rise(t) : { up: 0.4, r: 6.4 };
      balloon(c, x + 42, y + 44 - s.up * 34, s.r, 1);
    } else if (k === 'rad') {
      c.fillStyle = LAND; c.fillRect(x, y + 54, WW, 8);
      radarTower(c, x + 16, y + 28, 0.55);
      cloud(c, x + 54, y + 16, 0.6, '#9aa4b4');
      var pl = lit ? pulse(t) : { out: 0, back: 0 };
      if (lit && pl.out < 1) { nib(c, GOLD, 2); c.beginPath(); c.arc(x + 16, y + 28, 8 + pl.out * 44, -0.8, 0.1); c.stroke(); }
      if (lit && pl.back > 0) { nib(c, '#ffffff', 1.8); c.beginPath(); c.arc(x + 62, y + 20, 4 + pl.back * 40, Math.PI * 0.85, Math.PI * 1.1); c.stroke(); }
    } else if (k === 'sat') {
      c.fillStyle = '#141428'; c.fillRect(x, y, WW, WH);
      earth(c, x + 42, y + 34, 15);
      var a = (lit ? orbit(t) : 0.85) * TAU;
      satellite(c, x + 42 + Math.cos(a) * 30, y + 34 + Math.sin(a) * 22, 0.5, a + Math.PI / 2);
    } else {
      var b = lit ? bob(t) : { y: 0, cups: 0 };
      waves(c, x, y + 44, WW, lit ? beat(t) : 0, SEA, 2.4);
      buoy(c, x + 42, y + 46 + b.y * 2, 0.8, b.cups);
      waves(c, x, y + 50, WW, (lit ? beat(t) : 0) + 0.3, SEA_D, 1.6);
    }
    c.restore();
  }
  var SAY = { bal: 'a balloon rising', rad: 'a radar pulse and echo', sat: 'a satellite going round', buo: 'a buoy on the waves' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-weatherwatch', BG, 0.6, function (e2) {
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

  /* the key at the side: a little drawing of each */
  function sign(c, k, x, y) {
    c.fillStyle = '#eef0f6'; circ(c, x, y, 15);
    c.lineCap = 'round';
    if (k === 'bal') balloon(c, x, y - 5, 6, 1);
    else if (k === 'rad') radarTower(c, x, y - 6, 0.42);
    else if (k === 'sat') satellite(c, x, y, 0.72, -0.5);
    else { c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip(); c.fillStyle = SEA; c.fillRect(x - 15, y + 6, 30, 10); buoy(c, x, y + 8, 0.5, 0.1); c.restore(); }
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.WeatherWatch = GG.dr.kit('weatherwatch', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.rise = rise; SET.pulse = pulse; SET.orbit = orbit; SET.bob = bob;
  GG.pickTable(SET, {
    key: 'weatherwatch', pre: 'uj', per: PER_DAY, order: order, qs: QS, facts: GG.WEATHERWATCH_FACTS, next: 'nextCard',
    intro: 'Here are four ways people watch the weather: from high in the air, from the ground, from space and from the sea.',
    q: 'Which is it?',
    run: 'Off to find out\u2026', more: 'And a question about watching the weather:',
    at: 'the balloon or radar board'
  });
  GG.tableBase(SET, { label: ['BALLOON OR RADAR', 'balloon or radar board'], prompt: ['Tap to look at how the weather is watched', 'Tap to look at today\u2019s balloon or radar cards'], spot: [307, 1180, -300, 14, true, 2], key: 'weatherwatch', pre: 'uj', hint: 'Near here there is a balloon or radar board. Is each card about a weather balloon, a radar, a satellite or a buoy?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a gold balloon on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#22384e'; c.fillRect(-18, -50, 36, 34);
      c.strokeStyle = '#ffd84a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, -32); c.lineTo(0, -24); c.stroke();
      c.fillStyle = '#ffd84a'; c.beginPath(); c.ellipse(0, -39, 7, 8, 0, 0, Math.PI * 2); c.fill(); c.fillRect(-2, -24, 4, 3);
    }], draw: ['uj-stage', GG.dr.scene(SET, 'screen-weatherwatch', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
