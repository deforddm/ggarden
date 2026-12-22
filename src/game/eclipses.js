/* Guin's Garden - v1.183: Solar or lunar eclipse?

   A little model on a stand: a yellow ball for the Sun, a blue and green
   one for Earth and a small grey one for the Moon, on wires. Each day
   three cards come up, one at a time, out of twelve: the Moon in the way,
   dark in the middle of the day, a glowing halo, a ring around the Moon,
   a bite out of the Sun, special glasses, Earth in the way, a red Moon,
   only at full moon, seen from the night side, safe to watch, and a few
   hours of dimming. She says whether it is a solar eclipse or a lunar
   eclipse. Then the picture comes alive.
   Every fact was checked (December 2026), in NASA Space Place's "Lunar
   eclipses and solar eclipses", NASA Science's "Types of eclipses" and
   NASA's "What you need to know about the March 2025 total lunar eclipse"
   (its general parts only): a solar eclipse happens when the Moon passes
   between the Sun and Earth and casts its shadow on Earth, so during the
   day it gets dark; in a total solar eclipse the sky darkens as if it
   were dawn or dusk and the Sun's corona, its outer atmosphere, can be
   seen; in an annular eclipse the Moon is farther from Earth, looks
   smaller than the Sun and leaves a ring of Sun showing; in a partial
   solar eclipse only part of the Sun is covered, giving it a crescent
   shape; except during the brief total phase of a total solar eclipse it
   is not safe to look directly at the Sun without eye protection made for
   solar viewing, such as eclipse glasses; you have to be on the sunny side
   of Earth, in the Moon's shadow, to see one; the same spot sees a solar
   eclipse for a few minutes about every 375 years on average, while a
   total one happens about every year and a half somewhere on Earth; a
   lunar eclipse happens when Earth gets in the way of the Sun's light
   hitting the Moon, at full moon, and anyone on the night half of Earth
   can see it; Earth's shadow dims the Moon and sometimes turns it a
   coppery red over a few hours, because Earth's atmosphere bends some
   reddish sunlight onto it, as if all the world's sunrises and sunsets
   were projected onto the Moon; no special equipment is needed to watch a
   lunar eclipse; there is not an eclipse every month because the Moon's
   path around Earth is tilted compared with Earth's path around the Sun.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.eclipses = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'solar' or 'lunar'),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, oval = GG.dr.ell0, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3345;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var SUN = '#ffd54a', SUNEDGE = '#f0a020', MOON = '#c8c8cc', NIGHT = '#141a34', DUSK = '#3a3a5a', RED = '#b8502a';
  var KINDS = [
    { id: 'solar', name: 'Solar eclipse', short: 'Solar', secret: 'The Moon hides the Sun' },
    { id: 'lunar', name: 'Lunar eclipse', short: 'Lunar', secret: 'Earth\u2019s shadow on the Moon' }
  ];
  var CARDS = [
    { id: 'between', k: 'solar', name: 'The Moon in the way', ask: 'The Moon moves between the Sun and Earth, and its shadow falls on Earth.',
      says: 'Solar eclipse! A solar eclipse happens when the Moon passes between the Sun and Earth and casts its shadow on Earth.' },
    { id: 'daydark', k: 'solar', name: 'Dark in the day', ask: 'In the middle of the day, the sky goes as dark as dawn or dusk.',
      says: 'Solar eclipse! In a total solar eclipse the sky darkens as if it were dawn or dusk.' },
    { id: 'corona', k: 'solar', name: 'A glowing halo', ask: 'A pale glow shines all round a black disc in the sky.',
      says: 'Solar eclipse! When the Moon covers the whole Sun, you can see the corona, the Sun\u2019s outer atmosphere.' },
    { id: 'ring', k: 'solar', name: 'A ring of light', ask: 'The Moon is too far away to cover all of the Sun, so a bright ring shows round it.',
      says: 'Solar eclipse! In an annular eclipse the Moon looks smaller than the Sun, so a ring of Sun shows all round it.' },
    { id: 'crescent', k: 'solar', name: 'A crescent Sun', ask: 'Only part of the Sun is covered, so it looks like a crescent.',
      says: 'Solar eclipse! In a partial solar eclipse only part of the Sun is covered, giving it a crescent shape.' },
    { id: 'glasses', k: 'solar', name: 'Special glasses', ask: 'To watch it safely, you need eye protection made for looking at the Sun.',
      says: 'Solar eclipse! It is not safe to look straight at the Sun without eye protection made for it, such as eclipse glasses.' },
    { id: 'shadow', k: 'lunar', name: 'Earth in the way', ask: 'Earth moves between the Sun and the Moon, and its shadow falls on the Moon.',
      says: 'Lunar eclipse! In a lunar eclipse, Earth gets in the way of the sunlight that lights up the Moon.' },
    { id: 'red', k: 'lunar', name: 'A red Moon', ask: 'The Moon turns a coppery red.',
      says: 'Lunar eclipse! Earth\u2019s air bends a little reddish sunlight onto the Moon, as if all the world\u2019s sunrises and sunsets shone on it.' },
    { id: 'full', k: 'lunar', name: 'Only at full moon', ask: 'It can only happen at full moon.',
      says: 'Lunar eclipse! Lunar eclipses happen at full moon, as Earth\u2019s shadow covers the Moon.' },
    { id: 'night', k: 'lunar', name: 'Seen from the night', ask: 'Anyone on the night half of Earth can see it.',
      says: 'Lunar eclipse! If you are on the night half of Earth when it happens, you can see it.' },
    { id: 'safe', k: 'lunar', name: 'Safe to watch', ask: 'You can watch it without any special equipment.',
      says: 'Lunar eclipse! You don\u2019t need any special equipment to watch a lunar eclipse.' },
    { id: 'hours', k: 'lunar', name: 'A few hours', ask: 'The Moon slowly dims, and sometimes turns red, over a few hours.',
      says: 'Lunar eclipse! Earth\u2019s shadow dims the Moon, and sometimes turns it red, over a few hours.' }
  ];
  var RUN = 3.4, HOLD = 2.4;
  var QS = [
    { id: 'between', q: 'In a solar eclipse, what comes between the Sun and Earth?',
      opts: ['The Moon', 'Mars', 'A cloud'], right: 0,
      why: 'In a solar eclipse the Moon passes between the Sun and Earth.' },
    { id: 'red', q: 'What colour can the Moon turn in a total lunar eclipse?',
      opts: ['Coppery red', 'Bright green', 'Sky blue'], right: 0,
      why: 'Earth\u2019s air bends reddish sunlight onto the Moon, so it can turn a coppery red.' },
    { id: 'safe', q: 'Which eclipse can you watch without special glasses?',
      opts: ['A lunar eclipse', 'A solar eclipse', 'Neither'], right: 0,
      why: 'You don\u2019t need special equipment to watch a lunar eclipse. Looking at the Sun needs eye protection made for it.' },
    { id: 'full', q: 'At which phase of the Moon do lunar eclipses happen?',
      opts: ['Full moon', 'Half moon', 'Any phase at all'], right: 0,
      why: 'Lunar eclipses happen at full moon.' },
    { id: 'month', q: 'Why isn\u2019t there an eclipse every month?',
      opts: ['The Moon\u2019s path is tilted', 'The Moon gets tired', 'The Sun hides'], right: 0,
      why: 'The Moon\u2019s path around Earth is tilted compared with Earth\u2019s path around the Sun, so most months they do not line up.' },
    { id: 'corona', q: 'What is the Sun\u2019s corona?',
      opts: ['Its outer atmosphere', 'A crown that the Moon wears', 'A planet'], right: 0,
      why: 'The corona is the Sun\u2019s outer atmosphere. It can be seen when the Moon covers the whole Sun.' },
    { id: 'ring', q: 'In an annular eclipse, what do you see round the Moon?',
      opts: ['A ring of Sun', 'A rainbow', 'Nothing at all'], right: 0,
      why: 'In an annular eclipse the Moon looks smaller than the Sun, so a ring of Sun shows round it.' },
    { id: 'often', q: 'On average, how often does one spot on Earth see a solar eclipse?',
      opts: ['About every 375 years', 'Every week', 'Every birthday'], right: 0,
      why: 'On average the same spot on Earth sees a solar eclipse for a few minutes only about every 375 years.' }
  ];
  GG.ECLIPSE_FACTS = [
    'A solar eclipse happens when the Moon passes between the Sun and Earth, and the Moon\u2019s shadow falls on Earth.',
    'A lunar eclipse happens when Earth gets in the way of the sunlight that lights up the Moon.',
    'Looking straight at the Sun is not safe without eye protection made for it, such as eclipse glasses, even when the Moon covers part of it.',
    'In a total solar eclipse the sky goes dark like dawn or dusk, and the corona, the Sun\u2019s outer atmosphere, can be seen.',
    'In an annular eclipse the Moon is farther from Earth and looks smaller than the Sun, so a ring of Sun shows round it.',
    'Lunar eclipses happen at full moon. In a total lunar eclipse the Moon can turn a coppery red.',
    'The red comes from sunlight bent through Earth\u2019s air: it is as if all the world\u2019s sunrises and sunsets shone on the Moon.',
    'There is not an eclipse every month, because the Moon\u2019s path around Earth is tilted compared with Earth\u2019s path around the Sun.',
    'A total solar eclipse happens about every year and a half somewhere on Earth, but any one spot sees a total solar eclipse only about once every 375 years on average.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('eclipses', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  function arrow(c, x0, y0, x1, y1, col, w) {
    nib(c, col, w || 4); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0), s = (w || 4) * 2.2;
    c.fillStyle = col; poly(c, [x1 + Math.cos(a) * s, y1 + Math.sin(a) * s, x1 + Math.cos(a + 2.4) * s * 1.2, y1 + Math.sin(a + 2.4) * s * 1.2, x1 + Math.cos(a - 2.4) * s * 1.2, y1 + Math.sin(a - 2.4) * s * 1.2]);
  }
  function label(c, s, x, y, col, mw) {
    cfont(c, '800 16px Nunito, sans-serif');
    nib(c, 'rgba(0,0,0,0.45)', 4); c.strokeText(s, x, y, mw || 200);
    c.fillStyle = col || '#ffffff'; c.fillText(s, x, y, mw || 200);
  }
  function stars(c, a) {
    c.fillStyle = 'rgba(255,255,240,' + (0.8 * a).toFixed(3) + ')';
    for (var i = 0; i < 26; i++) circ(c, 16 + (i * 89) % 388, 46 + (i * 53) % 280, 1 + (i % 3) * 0.6);
  }
  function sun(c, x, y, r, glow) {
    if (glow) { c.fillStyle = 'rgba(255,220,120,0.35)'; circ(c, x, y, r * 1.5); }
    c.fillStyle = SUN; circ(c, x, y, r);
    nib(c, SUNEDGE, 2); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
  }
  function moon(c, x, y, r, col) {
    c.fillStyle = col || MOON; circ(c, x, y, r);
    c.fillStyle = 'rgba(0,0,0,0.12)'; circ(c, x - r * 0.3, y - r * 0.2, r * 0.22); circ(c, x + r * 0.25, y + r * 0.3, r * 0.16); circ(c, x + r * 0.35, y - r * 0.35, r * 0.1);
  }
  function earth(c, x, y, r, night) {
    c.fillStyle = '#3a7ac8'; circ(c, x, y, r);
    c.fillStyle = '#5aa84a'; oval(c, x - r * 0.3, y - r * 0.2, r * 0.35, r * 0.25); oval(c, x + r * 0.3, y + r * 0.3, r * 0.3, r * 0.2);
    if (night) { c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); rect(c, 'rgba(10,14,40,0.62)', night > 0 ? x : x - r, y - r, r, 2 * r); c.restore(); }
  }
  function land(c, col) {
    c.fillStyle = col; c.beginPath(); c.moveTo(10, 300); c.quadraticCurveTo(110, 270, 210, 296); c.quadraticCurveTo(310, 318, 410, 286); c.lineTo(410, 336); c.lineTo(10, 336); c.closePath(); c.fill();
  }
  function person(c, x, y, col, glasses) {
    c.fillStyle = col; circ(c, x, y - 34, 9); rect(c, col, x - 7, y - 25, 14, 25);
    if (glasses) { rect(c, '#2a2a2a', x - 9, y - 37, 18, 6); }
  }
  /* the Sun's disc with the Moon's disc over it at (mx, my): a crescent or a ring is what is left */
  function covered(c, sx, sy, r, mx, my, mr, corona) {
    if (corona > 0) { c.fillStyle = 'rgba(240,240,255,' + (0.5 * corona).toFixed(3) + ')'; circ(c, sx, sy, r * 1.6); c.fillStyle = 'rgba(255,255,255,' + (0.6 * corona).toFixed(3) + ')'; circ(c, sx, sy, r * 1.25); }
    sun(c, sx, sy, r, corona <= 0);
    c.fillStyle = '#1a1a22'; circ(c, mx, my, mr);
  }

  /* each card's picture; t is the time (0 before it runs), e how far in */
  function picture(c, C, t, e) {
    var i, u, x, play = e > 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    switch (C.id) {
      case 'between':
      case 'shadow':
        rect(c, NIGHT, 10, 40, 400, 296); stars(c, 1);
        sun(c, 40, 188, 70, true);
        var lun = C.id === 'shadow';
        u = play ? clamp(t / 2.2, 0, 1) : 0;
        var ex = lun ? 230 : 340, mx = lun ? 300 + u * 60 - 30 : 240 + u * 40 - 20, my = 188 + (1 - ease(u)) * (lun ? -60 : 60);
        /* the shadow, a dark cone behind whichever is in the middle */
        if (!lun && u > 0.5) { c.fillStyle = 'rgba(0,0,0,' + (0.5 * (u - 0.5) * 2).toFixed(3) + ')'; poly(c, [mx, my - 12, ex - 6, 188 - 4, ex - 6, 188 + 4, mx, my + 12]); }
        if (lun) { c.fillStyle = 'rgba(0,0,0,0.45)'; poly(c, [ex + 10, 188 - 34, 400, 188 - 14, 400, 188 + 14, ex + 10, 188 + 34]); }
        earth(c, ex, 188, lun ? 36 : 40, 1);
        moon(c, lun ? 330 + u * 30 : mx, lun ? my : my, lun ? 14 : 14, lun && u > 0.6 ? RED : MOON);
        if (play) { c.globalAlpha = e; label(c, 'Sun', 60, 290); label(c, 'Earth', ex, lun ? 250 : 254); label(c, 'Moon', lun ? 360 : mx, lun ? 140 : my - 24, '#ffffff', 80); c.globalAlpha = 1; }
        break;
      case 'daydark':
        u = play ? ease(clamp(t / 1.8, 0, 1)) : 0;
        rect(c, '#8fc8f0', 10, 40, 400, 296); rect(c, 'rgba(20,24,50,' + (0.78 * u).toFixed(3) + ')', 10, 40, 400, 296);
        stars(c, u * 0.8);
        covered(c, 280, 110, 30, 280 + (1 - u) * 50, 110, 31, u > 0.95 ? 1 : 0);
        land(c, u > 0.5 ? '#2a3a2a' : '#5aa84a');
        for (i = 0; i < 3; i++) { c.fillStyle = 'rgba(255,230,150,' + (0.9 * u).toFixed(3) + ')'; rect(c, c.fillStyle, 60 + i * 40, 262, 10, 12); }
        if (play) { c.globalAlpha = e; label(c, 'midday', 110, 90); c.globalAlpha = 1; }
        break;
      case 'corona':
        rect(c, '#1c2040', 10, 40, 400, 296); stars(c, 0.7);
        u = play ? 0.6 + 0.4 * Math.sin(t * 2) : 0.8;
        covered(c, 210, 180, 60, 210, 180, 61, u);
        nib(c, 'rgba(255,255,255,0.35)', 2); for (i = 0; i < 12; i++) { var a = i / 12 * TAU; sline(c, 210 + Math.cos(a) * 66, 180 + Math.sin(a) * 66, 210 + Math.cos(a) * (96 + (i % 3) * 12), 180 + Math.sin(a) * (96 + (i % 3) * 12)); }
        if (play) { c.globalAlpha = e; label(c, 'corona', 330, 300); c.globalAlpha = 1; }
        break;
      case 'ring':
        rect(c, '#4a6a9a', 10, 40, 400, 296);
        u = play ? ease(clamp(t / 2, 0, 1)) : 0;
        sun(c, 210, 180, 70, true);
        c.fillStyle = '#1a1a22'; circ(c, 210 + (1 - u) * 90, 180, 56);
        land(c, '#3a5a3a');
        if (play) { c.globalAlpha = e; label(c, 'a ring of Sun', 210, 290); c.globalAlpha = 1; }
        break;
      case 'crescent':
      case 'glasses':
        rect(c, '#9fcff0', 10, 40, 400, 296);
        u = play ? ease(clamp(t / 2, 0, 1)) : 0.5;
        covered(c, C.id === 'glasses' ? 300 : 210, C.id === 'glasses' ? 100 : 160, C.id === 'glasses' ? 36 : 64, (C.id === 'glasses' ? 300 : 210) + (C.id === 'glasses' ? 24 : 40) * (1.4 - u * 0.6), C.id === 'glasses' ? 92 : 148, C.id === 'glasses' ? 36 : 64, 0);
        land(c, '#5aa84a');
        if (C.id === 'glasses') {
          person(c, 120, 300, '#e07a5a', true); person(c, 170, 304, '#5a7ae0', true);
          rect(c, '#ffffff', 40, 70, 130, 70); nib(c, '#2a2a2a', 2); c.strokeRect(40, 70, 130, 70);
          rect(c, '#2a2a2a', 60, 92, 36, 20); rect(c, '#2a2a2a', 112, 92, 36, 20); nib(c, '#2a2a2a', 3); sline(c, 96, 100, 112, 100);
          if (play) { c.globalAlpha = e; c.fillStyle = '#2a2a2a'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('eclipse glasses', 105, 160, 150); c.globalAlpha = 1; }
        } else if (play) { c.globalAlpha = e; label(c, 'a crescent of Sun', 210, 280); c.globalAlpha = 1; }
        break;
      case 'red':
      case 'hours':
        rect(c, NIGHT, 10, 40, 400, 296); stars(c, 1);
        land(c, '#1e2a1e');
        if (C.id === 'red') {
          u = play ? ease(clamp(t / 2, 0, 1)) : 0;
          moon(c, 210, 160, 54, mix(MOON, RED, u));
          if (play) { c.globalAlpha = e; label(c, 'coppery red', 210, 260); c.globalAlpha = 1; }
        } else {
          u = play ? clamp(t / 2.6, 0, 1) : 0;
          for (i = 0; i < 6; i++) {
            var f = i / 5; if (play && f > u + 0.01) break;
            var x0 = 50 + i * 64, y0 = 200 - Math.sin(f * Math.PI) * 110;
            moon(c, x0, y0, 20, mix(MOON, RED, Math.sin(f * Math.PI)));
            if (i > 0 && i < 5) { c.fillStyle = 'rgba(10,10,20,' + (0.35 * Math.sin(f * Math.PI)).toFixed(3) + ')'; circ(c, x0, y0, 20); }
          }
          if (play) { c.globalAlpha = e; label(c, 'a few hours', 210, 300); c.globalAlpha = 1; }
        }
        break;
      case 'full':
        rect(c, NIGHT, 10, 40, 400, 296); stars(c, 1);
        sun(c, 30, 188, 50, true); earth(c, 210, 188, 34, 1);
        u = play ? clamp(t / 2.2, 0, 1) : 0;
        for (i = 0; i < 8; i++) {
          var aa = -Math.PI / 2 + i / 8 * TAU, qx = 210 + Math.cos(aa) * 110, qy = 188 + Math.sin(aa) * 110;
          c.fillStyle = MOON; circ(c, qx, qy, 12);
          c.save(); c.beginPath(); c.arc(qx, qy, 12, 0, TAU); c.clip(); rect(c, 'rgba(20,24,50,0.9)', qx, qy - 12, 12, 24); c.restore();
        }
        c.fillStyle = 'rgba(255,214,90,' + (0.5 + 0.5 * u).toFixed(3) + ')'; c.beginPath(); c.arc(320, 188, 18, 0, TAU); c.fill();
        moon(c, 320, 188, 12, u > 0.5 ? RED : MOON);
        if (play) { c.globalAlpha = e; label(c, 'full moon', 330, 236); c.globalAlpha = 1; }
        break;
      case 'night':
        rect(c, NIGHT, 10, 40, 400, 296); stars(c, 1);
        sun(c, 20, 188, 50, true);
        earth(c, 200, 188, 70, 1);
        u = play ? clamp(t / 2.2, 0, 1) : 0;
        c.fillStyle = 'rgba(0,0,0,0.4)'; poly(c, [270, 140, 400, 160, 400, 216, 270, 236]);
        moon(c, 350, 188, 16, u > 0.5 ? RED : MOON);
        for (i = 0; i < 3; i++) { var py = 140 + i * 48; c.fillStyle = '#ffd5a0'; circ(c, 246 + (i === 1 ? 8 : 0), py, 5); }
        if (play) { c.globalAlpha = e; label(c, 'night side', 230, 290); c.globalAlpha = 1; }
        break;
      case 'safe':
        rect(c, NIGHT, 10, 40, 400, 296); stars(c, 1);
        moon(c, 300, 110, 40, mix(MOON, RED, play ? ease(clamp(t / 2, 0, 1)) : 0.4));
        land(c, '#1e2a1e');
        person(c, 140, 304, '#e07a5a', false); person(c, 190, 306, '#5a7ae0', false);
        nib(c, '#2a2a2a', 3); sline(c, 196, 274, 214, 262);
        if (play) { c.globalAlpha = e; label(c, 'no glasses needed', 210, 200, '#ffffff', 220); c.globalAlpha = 1; }
        break;
    }
  }
  function mix(a, b, f) {
    f = clamp(f, 0, 1);
    var pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
    var r = Math.round(((pa >> 16) & 255) * (1 - f) + ((pb >> 16) & 255) * f), g = Math.round(((pa >> 8) & 255) * (1 - f) + ((pb >> 8) & 255) * f), bl = Math.round((pa & 255) * (1 - f) + (pb & 255) * f);
    return 'rgb(' + r + ',' + g + ',' + bl + ')';
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    c.fillStyle = '#20243a'; c.fillRect(0, 0, CW, CH);
    rect(c, '#b8bcd0', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    var e = play ? clamp((t - 0.3) / 0.6, 0, 1) : 0;
    picture(c, C, play ? t : 0, e);
    c.restore();
  }

  /* the key at the side: which body is in the middle, for each kind; the one it is lit up */
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which one?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 166 + i * 100, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 430, y - 44, 156, 88);
      sun(c, 452, y - 16, 10, false);
      if (i === 0) { moon(c, 506, y - 16, 6); earth(c, 556, y - 16, 12, 0); }
      else { earth(c, 506, y - 16, 12, 0); moon(c, 562, y - 16, 6, RED); }
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 16px Nunito, sans-serif'); c.fillText(K.name, 508, y + 14, 150);
      cfont(c, '700 15px Nunito, sans-serif'); c.fillText(i ? 'Earth in the middle' : 'Moon in the middle', 508, y + 34, 150);
    }
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var EC = GG.Eclipses = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, eclipses: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 110, -1180, -300, 5, true, 2); },
    labelOf: function () { return ['ECLIPSE', 'eclipse model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out which kind of eclipse' : 'Tap to look at today\u2019s eclipse cards';
    },

    /* ---------- in the world ---------- */
    /* a little table with three balls on wires in a row: a yellow Sun, a small grey Moon and a blue and green Earth. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        GG.dr.nib(c, '#5a5a62', 1); GG.dr.sline(c, -14, -18, -14, -32); GG.dr.sline(c, 1, -18, 1, -32); GG.dr.sline(c, 13, -18, 13, -32);
        c.fillStyle = '#ffd54a'; c.beginPath(); c.arc(-14, -36, 7, 0, TAU); c.fill();
        c.fillStyle = '#c8c8cc'; c.beginPath(); c.arc(1, -34, 3, 0, TAU); c.fill();
        c.fillStyle = '#3a7ac8'; c.beginPath(); c.arc(13, -35, 5, 0, TAU); c.fill();
        c.fillStyle = '#5aa84a'; c.beginPath(); c.arc(12, -36, 2, 0, TAU); c.fill();
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('ec-stage');
      var c = GG.dr.ctx(this, v, cv), now = Date.now();
      if (!c) return;
      var t = GG.dr.cardAt(this, v, now, RUN, HOLD, cardOf, order), C = v._C;
      if (t === null) return;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play);
      if (play) effect(c, C, f);
      else { c.fillStyle = '#f0b030'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 508, 180); }
      c.restore();
      if (t >= RUN) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      GG.dr.cardLabel(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      GG.dr.topCards(c, order(), C, G, v, 'k', 12, 152);
    }
  };
  GG.pickTable(EC, {
    key: 'eclipses', pre: 'ec', per: PER_DAY, order: order, qs: QS, facts: GG.ECLIPSE_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'In a solar eclipse the Moon gets in the way of the Sun. In a lunar eclipse Earth gets in the way of the sunlight on the Moon. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which kind of eclipse is it?';
    },
    run: 'Watch the sky\u2026', more: 'And a question about eclipses:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the eclipse model: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(EC, { key: 'eclipses', pre: 'ec', hint: 'Near here there is a little model of the Sun, the Moon and Earth on wires. Which kind of eclipse is each card about?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
