/* Guin's Garden - v1.203: Core, photosphere or corona?

   A model of the Sun on a stand, with a quarter cut away to show the
   layers inside: the core in the middle, then the radiative zone and the
   bubbling convection zone, the bright photosphere around the outside and
   the pale glow of the corona beyond it. Each day three cards come up, one
   at a time, out of twelve: hydrogen turning into helium, the hottest
   part, the very middle, energy's long trip out, the surface we see,
   sunspots, sunlight leaving for space, a layer 400 km thick, a total
   eclipse, a layer hotter than the one below, the solar wind and very
   thin gas. She says which layer of the Sun it is. Then that layer glows
   on the model, and little sparks run between it and the picture.
   Every fact was checked (December 2026):
   - NASA Science, "Sun: Facts": the core is the hottest part of the Sun,
     with temperatures topping 27 million F (15 million C); energy from the
     core is carried outward by radiation, which bounces around the
     radiative zone, taking about 170,000 years to get from the core to the
     top of the convection zone; in the convection zone the temperature
     drops below 2 million C, and large bubbles of hot plasma move upward
     toward the photosphere; the part of the Sun we call its surface is the
     photosphere, about 250 miles thick, at about 10,000 F (5,500 C); most
     of the Sun's radiation escapes outward from the photosphere into
     space; sunspots are areas slightly cooler than the surrounding
     photosphere; above the surface are the thin chromosphere and the huge
     corona; the corona reaches up to 3.5 million F (2 million C), much
     hotter than the photosphere, and why it is hotter than the layers
     below it is one of the Sun's biggest mysteries; material that leaves
     the corona at supersonic speeds becomes the solar wind; never look
     directly at the Sun without protecting your eyes.
   - NASA Science, "Layers of the Sun" (The Sun Spot): the core is the
     central region, where nuclear reactions consume hydrogen to form
     helium and release the energy that leaves the surface as visible
     light; the convection zone runs from a depth of about 200,000 km up
     to the visible surface, where its motion is seen as granules; the
     photosphere is the visible surface; in the chromosphere above it the
     temperature rises from 6,000 C to about 20,000 C; the corona is the
     Sun's outer atmosphere; the solar wind is an outward flow of coronal
     gas.
   - NASA Space Place, "What Is the Sun's Corona?": the corona is the
     outermost part of the Sun's atmosphere, usually hidden by the bright
     light of the Sun's surface; it is about 10 million times less dense
     than the surface, so it is much less bright; in a total solar eclipse
     the Moon blocks the bright light and the glowing white corona can be
     seen around the eclipsed Sun; the corona is hundreds of times hotter
     than the surface; the solar wind comes from it and travels through
     the solar system; except in the brief total part of a total solar
     eclipse it is not safe to look directly at the Sun without special
     eye protection.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.sunlayers = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,24,48,0.78)');
  var olab = GG.dr.olabelFn(150);
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3945;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'core', name: 'Core', short: 'Core', secret: 'The very middle' },
    { id: 'photo', name: 'Photosphere', short: 'Photosphere', secret: 'The surface we see' },
    { id: 'corona', name: 'Corona', short: 'Corona', secret: 'The outer glow' }
  ];
  var CARDS = [
    { id: 'fuse', k: 'core', name: 'Hydrogen to helium', look: 'fuse', ask: 'Hydrogen is joined together into helium, and that makes the Sun\u2019s energy.',
      says: 'Core! In the core, nuclear reactions turn hydrogen into helium. That makes the Sun\u2019s energy.' },
    { id: 'hot', k: 'core', name: 'The hottest part', look: 'hot', ask: 'The hottest part of the whole Sun, about 15 million \u00b0C.',
      says: 'Core! The core is the hottest part of the Sun, about 15 million \u00b0C (27 million \u00b0F).' },
    { id: 'middle', k: 'core', name: 'Right in the middle', look: 'middle', ask: 'The Sun\u2019s central region, right in the very middle.',
      says: 'Core! The core is the Sun\u2019s central region. The radiative and convection zones lie around it.' },
    { id: 'trip', k: 'core', name: 'A long trip out', look: 'trip', ask: 'Where the Sun\u2019s energy starts a trip outward that takes about 170,000 years.',
      says: 'Core! Energy from the core takes about 170,000 years to bounce out to the top of the convection zone.' },
    { id: 'surface', k: 'photo', name: 'The surface we see', look: 'surface', ask: 'The part of the Sun we call its surface, the part we can see.',
      says: 'Photosphere! The photosphere is the part of the Sun we call its surface, the part we see.' },
    { id: 'spots', k: 'photo', name: 'Sunspots', look: 'spots', ask: 'Dark sunspots, which are patches a little cooler than the gas around them.',
      says: 'Photosphere! Sunspots are patches of the photosphere a little cooler than the rest, so they look dark.' },
    { id: 'light', k: 'photo', name: 'Light escapes', look: 'light', ask: 'Where most of the Sun\u2019s light escapes out into space.',
      says: 'Photosphere! Most of the Sun\u2019s light escapes out into space from the photosphere.' },
    { id: 'thick', k: 'photo', name: '400 km thick', look: 'thick', ask: 'A layer about 400 kilometres thick, at about 5,500 \u00b0C.',
      says: 'Photosphere! The photosphere is about 400 km (250 miles) thick and about 5,500 \u00b0C (10,000 \u00b0F).' },
    { id: 'eclipse', k: 'corona', name: 'A total eclipse', look: 'eclipse', ask: 'A glowing white crown that shows around the Moon in a total solar eclipse.',
      says: 'Corona! When the Moon covers the Sun\u2019s bright face, the glowing white corona shows around it.' },
    { id: 'hotter', k: 'corona', name: 'Hotter than below', look: 'hotter', ask: 'The Sun\u2019s outer atmosphere, much hotter than the surface below it.',
      says: 'Corona! The corona can reach 2 million \u00b0C, much hotter than the photosphere. Why is still a mystery.' },
    { id: 'wind', k: 'corona', name: 'The solar wind', look: 'wind', ask: 'Where the solar wind comes from, travelling out through the solar system.',
      says: 'Corona! Gas leaves the corona so fast that it becomes the solar wind, travelling through the solar system.' },
    { id: 'thin', k: 'corona', name: 'Very thin gas', look: 'thin', ask: 'Gas about 10 million times less dense than the Sun\u2019s surface, so it looks dim.',
      says: 'Corona! The corona is about 10 million times less dense than the surface, so it is much dimmer.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'hottest', q: 'Which is the hottest part of the Sun?',
      opts: ['The core', 'The photosphere', 'The corona'], right: 0,
      why: 'The core is the hottest part of the Sun, about 15 million \u00b0C.' },
    { id: 'photo', q: 'What is the photosphere?',
      opts: ['The surface we see', 'The very middle of the Sun', 'A kind of telescope'], right: 0,
      why: 'The photosphere is the part of the Sun we call its surface. Most sunlight leaves from it.' },
    { id: 'eclipse', q: 'When can you see the corona glowing white around the Moon?',
      opts: ['In a total solar eclipse', 'At every sunset', 'On cloudy days'], right: 0,
      why: 'In a total solar eclipse the Moon blocks the Sun\u2019s bright face, and the glowing white corona shows.' },
    { id: 'spots', q: 'Why do sunspots look dark?',
      opts: ['They are a little cooler', 'They are holes in the Sun', 'The Moon is in the way'], right: 0,
      why: 'Sunspots are a little cooler than the photosphere around them, so they look darker.' },
    { id: 'fuse', q: 'What does the core turn hydrogen into?',
      opts: ['Helium', 'Water', 'Oxygen'], right: 0,
      why: 'Nuclear reactions in the core turn hydrogen into helium and release the Sun\u2019s energy.' },
    { id: 'wind', q: 'What flows out from the corona through the solar system?',
      opts: ['The solar wind', 'Rain', 'Moonlight'], right: 0,
      why: 'Gas leaving the corona very fast becomes the solar wind, which travels through the solar system.' },
    { id: 'safe', q: 'Is it safe to look straight at the Sun?',
      opts: ['No, never without eye protection', 'Yes, if you squint', 'Yes, for a minute'], right: 0,
      why: 'Never look straight at the Sun without protecting your eyes.' },
    { id: 'trip', q: 'About how long does energy take to get from the core to the top of the convection zone?',
      opts: ['About 170,000 years', 'About 8 minutes', 'About a hundred years'], right: 0,
      why: 'The energy bounces around the radiative zone for about 170,000 years before it reaches the top of the convection zone.' }
  ];
  GG.SUN_LAYER_FACTS = [
    'The Sun has layers. The core is in the middle, the photosphere is the surface we see and the corona is the outer atmosphere.',
    'In the core, nuclear reactions turn hydrogen into helium. That is where the Sun\u2019s energy comes from.',
    'The core is the hottest part of the Sun, about 15 million \u00b0C (27 million \u00b0F).',
    'Energy from the core bounces around the radiative zone, taking about 170,000 years to reach the top of the convection zone.',
    'In the convection zone, big bubbles of hot gas rise up towards the surface.',
    'The photosphere is the surface we see. It is about 400 km (250 miles) thick and about 5,500 \u00b0C (10,000 \u00b0F).',
    'Most of the Sun\u2019s light escapes out into space from the photosphere.',
    'Sunspots are patches of the photosphere a little cooler than the rest, so they look darker.',
    'Above the photosphere is the thin chromosphere, where the temperature climbs from about 6,000 \u00b0C to about 20,000 \u00b0C.',
    'The corona is the Sun\u2019s outer atmosphere. It can reach 2 million \u00b0C, much hotter than the surface, and why is still a mystery.',
    'The corona is about 10 million times less dense than the surface, so it is dim. It shows in a total solar eclipse.',
    'Gas leaving the corona very fast becomes the solar wind, which travels through the solar system.',
    'Never look straight at the Sun without protecting your eyes.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('sunlayers', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336;
  var GLOW = '#ffe27a';
  /* the Sun model: its middle and the photosphere's radius */
  var SX = 300, SY = 172, SR = 76;
  /* where each layer's sparks start */
  var FROM = { core: [SX - 12, SY - 12], photo: [SX - 55, SY + 53], corona: [SX - 76, SY + 72] };
  var STARS = [24, 52, 62, 300, 150, 58, 180, 306, 392, 52, 214, 60, 396, 288, 248, 318, 30, 196, 374, 262, 196, 44];
  function back(c) {
    var g = c.createLinearGradient(0, TOP, 0, BOT);
    g.addColorStop(0, '#121830'); g.addColorStop(1, '#222a4a');
    c.fillStyle = g; c.fillRect(L, TOP, R - L, BOT - TOP);
    c.fillStyle = 'rgba(255,255,255,0.7)';
    for (var i = 0; i < STARS.length; i += 2) circ(c, STARS[i], STARS[i + 1], 1.4);
  }
  /* a quarter wedge from the middle, facing up and to the left */
  function wedge(c, r) { c.beginPath(); c.moveTo(SX, SY); c.arc(SX, SY, r, Math.PI, Math.PI * 1.5); c.closePath(); }
  /* the starry sky and the still parts of the Sun. v1.203: painted once
     (for each screen sharpness) and then copied, not drawn afresh each frame;
     kept in the card's store, so it is let go when the card closes */
  function still(c) {
    var d = SU._dpr || 1, STILL = GG.cardStore('screen-sunlayers'), cv = STILL[d];
    if (!cv) {
      cv = STILL[d] = document.createElement('canvas');
      cv.width = Math.round((R - L) * d); cv.height = Math.round((BOT - TOP) * d);
      var x = cv.getContext('2d'); x.scale(d, d); x.translate(-L, -TOP); back(x); paintSun(x);
    }
    c.drawImage(cv, L, TOP, R - L, BOT - TOP);
  }
  function paintSun(c) {
    var i, a;
    /* the corona: a pale glow with streamers */
    var g = c.createRadialGradient(SX, SY, SR, SX, SY, SR + 36);
    g.addColorStop(0, 'rgba(255,248,226,0.5)'); g.addColorStop(1, 'rgba(255,248,226,0)');
    c.fillStyle = g; circ(c, SX, SY, SR + 36);
    nib(c, 'rgba(255,248,226,0.3)', 3); c.lineCap = 'round';
    for (i = 0; i < 12; i++) {
      a = i * TAU / 12 + 0.15;
      var len = SR + 20 + (i % 3) * 6;
      sline(c, SX + Math.cos(a) * (SR + 3), SY + Math.sin(a) * (SR + 3), SX + Math.cos(a) * len, SY + Math.sin(a) * len);
    }
    /* the thin red chromosphere, then the photosphere */
    c.fillStyle = '#ff6a4a'; circ(c, SX, SY, SR + 2.5);
    var pg = c.createRadialGradient(SX - 14, SY - 14, 8, SX, SY, SR);
    pg.addColorStop(0, '#fff0a0'); pg.addColorStop(0.7, '#ffc048'); pg.addColorStop(1, '#ec8a2a');
    c.fillStyle = pg; circ(c, SX, SY, SR);
    /* two sunspots on the near side */
    c.fillStyle = 'rgba(150,70,20,0.85)'; circ(c, SX + 34, SY + 36, 7.5); circ(c, SX + 16, SY + 52, 5);
    c.fillStyle = '#4a2008'; circ(c, SX + 34, SY + 36, 3.8); circ(c, SX + 16, SY + 52, 2.4);
    /* the quarter cut away: convection zone, radiative zone, core */
    c.save(); wedge(c, SR - 4); c.clip();
    c.fillStyle = '#ee7a2c'; circ(c, SX, SY, SR - 4);
    c.fillStyle = '#f8b444'; circ(c, SX, SY, 50);
    nib(c, 'rgba(255,244,190,0.75)', 1.5);
    for (i = 0; i < 4; i++) {
      a = Math.PI + (i + 0.6) / 4.6 * Math.PI / 2;
      c.beginPath();
      for (var j = 0; j < 5; j++) {
        var r2 = 30 + j * 4.5, w = (j % 2 ? 0.08 : -0.08);
        if (j) c.lineTo(SX + Math.cos(a + w) * r2, SY + Math.sin(a + w) * r2); else c.moveTo(SX + Math.cos(a) * r2, SY + Math.sin(a) * r2);
      }
      c.stroke();
    }
    c.fillStyle = '#fff6c8'; circ(c, SX, SY, 26);
    c.restore();
    nib(c, '#b8501a', 2); sline(c, SX, SY, SX - SR + 4, SY); sline(c, SX, SY, SX, SY - SR + 4);
  }
  /* what moves on the Sun: bubbles rising in the convection zone, and the
     lit layer once she answers */
  function sun(c, lit, e, t) {
    var i, a;
    c.save(); wedge(c, SR - 4); c.clip();
    c.fillStyle = 'rgba(255,206,110,0.85)';
    for (i = 0; i < 7; i++) {
      a = Math.PI + (i + 0.5) / 7 * Math.PI / 2;
      var rr = 55 + ((t * 0.35 + i * 0.37) % 1) * 15;
      circ(c, SX + Math.cos(a) * rr, SY + Math.sin(a) * rr, 4);
    }
    c.restore();
    if (lit && e > 0) {
      c.save(); c.globalAlpha = e * (0.55 + 0.25 * Math.sin(t * 5)); c.fillStyle = GLOW;
      if (lit === 'core') { wedge(c, 28); c.fill(); }
      else if (lit === 'photo') { c.beginPath(); c.arc(SX, SY, SR + 1, 0, TAU); c.arc(SX, SY, SR - 7, 0, TAU, true); c.fill(); }
      else { c.fillStyle = 'rgba(255,236,150,0.7)'; c.beginPath(); c.arc(SX, SY, SR + 34, 0, TAU); c.arc(SX, SY, SR + 4, 0, TAU, true); c.fill(); }
      c.restore();
      c.save(); c.globalAlpha = e;
      words(c, 'core', SX - 44, SY - 36, lit === 'core');
      words(c, 'photosphere', SX + 12, SY + SR + 30, lit === 'photo');
      words(c, 'corona', SX + 80, SY + 74, lit === 'corona');
      c.restore();
    }
  }
  function words(c, s, x, y, on) { olab(c, s, x, y, on ? GLOW : 'rgba(255,255,255,0.8)'); }
  /* little sparks running between the lit layer and the picture */
  function sparks(c, from, to, t, e) {
    if (e <= 0) return;
    c.save(); c.globalAlpha = e;
    nib(c, 'rgba(255,220,90,0.5)', 2); c.setLineDash([4, 6]); sline(c, from[0], from[1], to[0], to[1]); c.setLineDash([]);
    c.fillStyle = '#ffd040';
    for (var i = 0; i < 3; i++) { var f = (t * 0.7 + i / 3) % 1; circ(c, from[0] + (to[0] - from[0]) * f, from[1] + (to[1] - from[1]) * f, 5); }
    c.restore();
  }
  function big(c, s, x, y, col) { cfont(c, '800 16px Nunito, sans-serif'); c.fillStyle = col || '#fff4c8'; c.fillText(s, x, y, 170); }
  /* a little thermometer: its middle, the top and bottom of its tube, how full */
  function therm(c, x, top, bot, f) {
    c.fillStyle = '#ffffff'; GG.dr.qbox(c, x - 9, top, 18, bot - top, 9); c.fill(); circ(c, x, bot + 8, 17);
    c.fillStyle = '#e8302a'; circ(c, x, bot + 8, 12);
    var y = bot - (bot - top - 8) * clamp(f, 0, 1);
    c.fillRect(x - 4.5, y, 9, bot + 8 - y);
  }

  /* ---------- the twelve pictures, on the left, each moving with t ---------- */
  var PX = 100, PY = 160;
  var CORNERS = [44, 100, 156, 100, 44, 220, 156, 220];
  function grains(c, x, y, r, t, n) {
    for (var i = 0; i < n; i++) {
      var a = i * 2.39996, d = r * Math.sqrt((i + 0.5) / n);
      c.fillStyle = 'rgba(255,250,214,' + (0.22 + 0.16 * Math.sin(t * 2 + i)) + ')';
      circ(c, x + Math.cos(a) * d, y + Math.sin(a) * d, 4.5);
    }
  }
  var PICS = {
    fuse: function (c, t) {
      var f = (t * 0.45) % 1, g = ease(clamp(f / 0.6, 0, 1)), i;
      if (f < 0.62) {
        for (i = 0; i < 8; i += 2) {
          var x = PX + (CORNERS[i] - PX) * (1 - g), y = PY + (CORNERS[i + 1] - PY) * (1 - g);
          c.fillStyle = '#e84a5a'; circ(c, x, y, 15);
          big(c, 'H', x, y + 1, '#ffffff');
        }
      } else {
        var h = (f - 0.62) / 0.38;
        c.save(); c.globalAlpha = 1 - h; nib(c, '#ffe27a', 4); c.lineCap = 'round';
        for (i = 0; i < 10; i++) { var a = i * TAU / 10; sline(c, PX + Math.cos(a) * 30, PY + Math.sin(a) * 30, PX + Math.cos(a) * (44 + 30 * h), PY + Math.sin(a) * (44 + 30 * h)); }
        c.restore();
        c.fillStyle = '#e84a5a'; circ(c, PX - 8, PY - 8, 11); circ(c, PX + 8, PY + 8, 11);
        c.fillStyle = '#9aa0b8'; circ(c, PX + 8, PY - 8, 11); circ(c, PX - 8, PY + 8, 11);
        big(c, 'He', PX, PY + 46);
      }
    },
    hot: function (c, t) {
      therm(c, PX, 76, 236, 0.96 + 0.04 * Math.sin(t * 3));
      nib(c, 'rgba(255,170,60,0.7)', 3); c.lineCap = 'round';
      for (var i = 0; i < 3; i++) {
        var y = 136 + i * 40 - ((t * 20) % 20);
        c.beginPath(); c.moveTo(56, y); c.quadraticCurveTo(48, y - 8, 56, y - 16); c.quadraticCurveTo(64, y - 24, 56, y - 32); c.stroke();
        c.beginPath(); c.moveTo(144, y); c.quadraticCurveTo(136, y - 8, 144, y - 16); c.quadraticCurveTo(152, y - 24, 144, y - 32); c.stroke();
      }
      big(c, '15 million \u00b0C', PX, 58);
    },
    middle: function (c, t) {
      var C = ['#ee7a2c', '#f8b444', '#ffd870', '#fff6c8'], RS = [70, 52, 34, 16];
      for (var i = 0; i < 4; i++) { c.fillStyle = C[i]; circ(c, PX, PY + 6, RS[i]); }
      var p = 0.5 + 0.5 * Math.sin(t * 4);
      c.fillStyle = 'rgba(255,255,255,' + (0.4 + 0.5 * p) + ')'; circ(c, PX, PY + 6, 6 + 3 * p);
      GG.dr.arrow(c, 28, 66, 82, 146, '#ffffff', 4);
    },
    trip: function (c, t) {
      var P = [36, 262, 80, 226, 46, 196, 106, 180, 62, 144, 128, 126, 86, 98, 156, 76], i;
      nib(c, 'rgba(255,230,140,0.45)', 2.5); c.setLineDash([6, 6]);
      c.beginPath(); c.moveTo(P[0], P[1]); for (i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.stroke(); c.setLineDash([]);
      c.fillStyle = '#fff6c8'; circ(c, P[0], P[1], 11);
      var f = (t * 0.25) % 1, n = P.length / 2 - 1, s = Math.min(n - 1, Math.floor(f * n)), u = f * n - s;
      var x = P[s * 2] + (P[s * 2 + 2] - P[s * 2]) * u, y = P[s * 2 + 1] + (P[s * 2 + 3] - P[s * 2 + 1]) * u;
      c.fillStyle = 'rgba(255,226,122,0.45)'; circ(c, x, y, 12); c.fillStyle = '#ffe27a'; circ(c, x, y, 6);
      big(c, '170,000 years', 122, 286);
    },
    surface: function (c, t) {
      var g = c.createRadialGradient(PX - 16, PY - 16, 8, PX, PY, 66);
      g.addColorStop(0, '#fff2a8'); g.addColorStop(0.75, '#ffc048'); g.addColorStop(1, '#e8862a');
      c.fillStyle = 'rgba(255,200,90,0.25)'; circ(c, PX, PY, 80);
      c.fillStyle = g; circ(c, PX, PY, 66);
      grains(c, PX, PY, 58, t, 46);
    },
    spots: function (c, t) {
      c.save(); GG.dr.qbox(c, 26, 80, 148, 170, 14); c.clip();
      c.fillStyle = '#e8902e'; c.fillRect(26, 80, 148, 170);
      c.fillStyle = 'rgba(255,214,120,0.85)';
      for (var y = 84; y < 252; y += 15) for (var x = 28 + (y % 2) * 7; x < 178; x += 15) circ(c, x + Math.sin(x * y) * 2, y + Math.cos(x + y) * 2, 6.5);
      var sx = 86 + 6 * Math.sin(t * 0.5);
      c.fillStyle = '#a8582a'; circ(c, sx, 150, 30); circ(c, 140, 214, 15);
      c.fillStyle = '#3a1a08'; circ(c, sx, 150, 15); circ(c, 140, 214, 7);
      c.restore();
      nib(c, 'rgba(255,255,255,0.7)', 2); GG.dr.qbox(c, 26, 80, 148, 170, 14); c.stroke();
    },
    light: function (c, t) {
      var g = c.createRadialGradient(20, PY, 10, 20, PY, 56);
      g.addColorStop(0, '#fff2a8'); g.addColorStop(1, '#f0902e');
      c.fillStyle = g; circ(c, 20, PY, 56);
      nib(c, '#ffe27a', 4); c.lineCap = 'round'; c.setLineDash([12, 10]); c.lineDashOffset = -t * 40;
      for (var i = -3; i <= 3; i++) { var a = i * 0.22; sline(c, 20 + Math.cos(a) * 60, PY + Math.sin(a) * 60, 20 + Math.cos(a) * 170, PY + Math.sin(a) * 170); }
      c.setLineDash([]); c.lineDashOffset = 0;
      c.fillStyle = '#3a7ad8'; circ(c, 170, 110, 11); c.fillStyle = '#5ab04a'; ell(c, 167, 107, 5, 4, 0.4);
    },
    thick: function (c, t) {
      c.fillStyle = '#ee7a2c'; c.fillRect(24, 196, 152, 60);
      c.fillStyle = '#ffc048';
      c.beginPath(); c.moveTo(24, 196);
      for (var x = 24; x <= 176; x += 8) c.lineTo(x, 124 + 3 * Math.sin(x * 0.3 + t * 3));
      c.lineTo(176, 196); c.closePath(); c.fill();
      GG.dr.arrow(c, 160, 160, 160, 132, '#6a2a00', 3); GG.dr.arrow(c, 160, 160, 160, 190, '#6a2a00', 3);
      big(c, '400 km', 96, 160, '#6a2a00');
      big(c, '5,500 \u00b0C', 96, 96);
    },
    eclipse: function (c, t) {
      var p = 0.5 + 0.5 * Math.sin(t * 2);
      var g = c.createRadialGradient(PX, PY, 40, PX, PY, 92);
      g.addColorStop(0, 'rgba(255,255,255,' + (0.75 + 0.2 * p) + ')'); g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g; circ(c, PX, PY, 92);
      nib(c, 'rgba(255,255,255,0.4)', 3); c.lineCap = 'round';
      for (var i = 0; i < 8; i++) { var a = i * TAU / 8 + 0.3; sline(c, PX + Math.cos(a) * 46, PY + Math.sin(a) * 46, PX + Math.cos(a) * (78 + (i % 2) * 10), PY + Math.sin(a) * (78 + (i % 2) * 10)); }
      c.fillStyle = '#ff7a8a'; circ(c, PX - 30, PY - 30, 4); circ(c, PX + 38, PY + 18, 3);
      c.fillStyle = '#10121c'; circ(c, PX, PY, 42);
    },
    hotter: function (c, t) {
      therm(c, 58, 96, 236, 0.45 + 0.02 * Math.sin(t * 3));
      therm(c, 142, 96, 236, 0.96 + 0.04 * Math.sin(t * 3));
      big(c, '5,500 \u00b0C', 58, 290);
      big(c, '2 million \u00b0C', 142, 76);
    },
    wind: function (c, t) {
      var EX = 54, EY = PY;
      nib(c, 'rgba(140,200,255,0.35)', 2); c.beginPath(); c.arc(EX, EY, 34, -1.2, 1.2); c.stroke();
      c.fillStyle = '#3a7ad8'; circ(c, EX, EY, 16); c.fillStyle = '#5ab04a'; ell(c, EX - 3, EY - 3, 7, 5, 0.4); ell(c, EX + 5, EY + 7, 4, 3, 0);
      c.fillStyle = '#ffe9a0';
      for (var i = 0; i < 14; i++) {
        var y0 = 72 + i * 13, x = 190 - ((t * 60 + i * 37) % 176), dy = y0 - EY;
        var push = Math.abs(dy) < 40 ? (40 - Math.abs(dy)) * clamp((110 - x) / 40, 0, 1) * (dy < 0 ? -1 : 1) : 0;
        circ(c, x, y0 + push, 3.5);
      }
    },
    thin: function (c, t) {
      var i, x, y;
      nib(c, 'rgba(255,255,255,0.8)', 2.5);
      GG.dr.qbox(c, 26, 100, 66, 140, 10); c.stroke(); GG.dr.qbox(c, 108, 100, 66, 140, 10); c.stroke();
      rect(c, 'rgba(255,255,255,0.8)', 32, 92, 54, 8); rect(c, 'rgba(255,255,255,0.8)', 114, 92, 54, 8);
      c.fillStyle = '#ffc048';
      for (i = 0; i < 48; i++) {
        x = 34 + (i % 6) * 10 + 2 * Math.sin(t * 5 + i); y = 110 + Math.floor(i / 6) * 16 + 2 * Math.cos(t * 4 + i * 1.3);
        circ(c, x, y, 4);
      }
      c.fillStyle = '#fff4c8';
      for (i = 0; i < 3; i++) {
        x = 141 + 20 * Math.sin(t * 0.7 + i * 2.1); y = 170 + 50 * Math.sin(t * 0.5 + i * 1.7);
        circ(c, x, y, 4);
      }
    }
  };
  var SAYS = { core: 'it is in the core', photo: 'it is at the photosphere', corona: 'it is in the corona' };

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    c.fillStyle = '#262a44'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8ccd8', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(L, TOP, R - L, BOT - TOP); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    var e = play ? ease(clamp((t - 0.3) / 1.2, 0, 1)) : 0;
    still(c);
    PICS[C.look](c, play ? t : 0.8);
    sun(c, play ? C.k : null, e, t);
    if (play) sparks(c, FROM[C.k], [PX + 60, PY], t, clamp((t - 0.8) / 0.5, 0, 1));
    if (play) {
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, SAYS[C.k], 210, 318);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side: a little Sun with that layer filled in */
  function icon(c, id, x, y) {
    c.save();
    c.fillStyle = '#1a2038'; c.fillRect(x - 16, y - 16, 32, 32);
    var on = function (k) { return k === id ? '#e8a020' : '#8a8aa8'; };
    c.fillStyle = on('corona'); circ(c, x, y, 15);
    c.fillStyle = '#1a2038'; circ(c, x, y, 12);
    c.fillStyle = on('photo'); circ(c, x, y, 10);
    c.fillStyle = '#1a2038'; circ(c, x, y, 7);
    c.fillStyle = on('core'); circ(c, x, y, 4.5);
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'Which layer is it?', kindOf(C.k).secret, function (e) { GG.dr.keyRows(c, e, KINDS, C.k, icon, 428, 160, 452, 528, 110); });
  }

  /* ------------------------------------------------------------------ */
  var SU = GG.SunLayers = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 130, -1180, 300, 5, true, 2); },
    labelOf: function () { return ['SUN', 'sun model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find which layer of the Sun each card is about' : 'Tap to look at today\u2019s Sun cards';
    },

    /* ---------- in the world ---------- */
    /* an orange Sun on a stand, a quarter cut away. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = 'rgba(255,236,170,0.45)'; c.beginPath(); c.arc(0, -27, 18, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#f8a838'; c.beginPath(); c.arc(0, -27, 14, 0, Math.PI * 2); c.fill();
        GG.dr.nib(c, '#c8601a', 1.2); c.stroke();
        c.fillStyle = '#ee7a2c'; c.beginPath(); c.moveTo(0, -27); c.arc(0, -27, 13, Math.PI, Math.PI * 1.5); c.closePath(); c.fill();
        c.fillStyle = '#f8b444'; c.beginPath(); c.moveTo(0, -27); c.arc(0, -27, 9, Math.PI, Math.PI * 1.5); c.closePath(); c.fill();
        c.fillStyle = '#fff6c8'; c.beginPath(); c.moveTo(0, -27); c.arc(0, -27, 4.5, Math.PI, Math.PI * 1.5); c.closePath(); c.fill();
        c.fillStyle = '#7a3a10'; c.beginPath(); c.arc(6, -21, 1.8, 0, Math.PI * 2); c.fill();
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'su-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(SU, {
    key: 'sunlayers', pre: 'su', per: PER_DAY, order: order, qs: QS, facts: GG.SUN_LAYER_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'The Sun has layers: the core in the middle, the photosphere we see and the corona, its outer atmosphere. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it the core, the photosphere or the corona?';
    },
    run: 'Watch the Sun\u2026', more: 'And a question about the Sun:',
    at: 'the sun model'
  });
  GG.tableBase(SU, { key: 'sunlayers', pre: 'su', hint: 'Near here there is a model of the Sun. Which layer of the Sun is each card about?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
