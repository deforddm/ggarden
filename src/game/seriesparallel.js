/* Guin's Garden - v1.205: Series or parallel circuit?

   A wiring board on a stand. Each day three cards come up, one at a time,
   out of twelve: a train on a single loop of track, a row of bulbs that
   all went out, two dim bulbs, a string of party lights, a loop with the
   same current all round, more and more bulbs; and a wire that splits in
   two, bulbs that keep shining when one breaks, the lights in a home, the
   plug sockets, a switch for each lamp and a power strip. She says
   whether each is a series or a parallel circuit. Then the board beside
   it draws that circuit, with the current flowing round as little dots.
   Every fact was checked (December 2026):
   - Oak National Academy, KS3 science, "Comparing series and parallel
     circuits": a series circuit is a circuit with a single loop; a
     parallel circuit has junctions that lead to separate loops; with the
     same battery, two bulbs in parallel are brighter than two in series;
     adding more resistors in series makes the current through all the
     components smaller.
   - UK Power Networks, Power Up, "Types of circuit": in a series circuit
     the current flows through one component, then the next; if there is
     a gap the current cannot flow and the whole circuit turns off; in a
     parallel circuit the current splits at a branch; if one branch is
     broken the parts in the other branches carry on working; this is how
     homes are wired, each room with its own parallel lighting circuit,
     and the mains sockets are wired in parallel too; with a switch in
     each branch, each part can be controlled separately.
   - Ausgrid, Learn Electricity, "Series and parallel circuits": there is
     only one path for the charges in a series circuit; the current is the
     same in all parts of a series circuit; celebratory light strings are
     often partly series, so if one bulb blows part of the string will no
     longer light; in a parallel circuit the current splits to flow along
     two or more paths; the circuit at home is a parallel circuit, and so
     is a power board; the voltage is the same for each part attached in
     parallel.
   - The brightness table's sources (src/game/brightness.js): adding bulbs
     to a series circuit makes them dimmer.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.seriesparallel = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,30,50,0.78)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, cfont = GG.dr.cfont;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 4005;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'series', name: 'Series', short: 'Series', secret: 'One single loop' },
    { id: 'parallel', name: 'Parallel', short: 'Parallel', secret: 'Branches that split' }
  ];
  var CARDS = [
    { id: 'loop', k: 'series', name: 'One loop', look: 'train', mode: '', ask: 'A circuit with just one loop, so the current has only one path to take.',
      says: 'Series! A series circuit is a single loop, so there is only one path for the current.' },
    { id: 'allout', k: 'series', name: 'All gone out', look: 'row', mode: 'broken', ask: 'One bulb breaks, and every other bulb in the circuit goes out too.',
      says: 'Series! In a series circuit, one break stops the current, so the whole circuit turns off.' },
    { id: 'dim', k: 'series', name: 'Two dim bulbs', look: 'dimpair', mode: 'dim', ask: 'Two bulbs on one battery, glowing dimmer than two bulbs on paths of their own.',
      says: 'Series! With the same battery, two bulbs in series are dimmer than two bulbs in parallel.' },
    { id: 'string', k: 'series', name: 'Party lights', look: 'string', mode: 'string', ask: 'A string of party lights where one blown bulb makes part of the string go dark.',
      says: 'Series! Strings of party lights are often partly series, so one blown bulb can turn off part of the string.' },
    { id: 'same', k: 'series', name: 'The same all round', look: 'meters', mode: 'meters', ask: 'A circuit where the current is the same in every part.',
      says: 'Series! The current is the same in all parts of a series circuit.' },
    { id: 'more', k: 'series', name: 'More and more bulbs', look: 'more', mode: 'more', ask: 'Adding more bulbs one after another, so the current through all of them gets smaller.',
      says: 'Series! Adding bulbs in series makes the current through all of them smaller, so they get dimmer.' },
    { id: 'split', k: 'parallel', name: 'A junction', look: 'split', mode: '', ask: 'A circuit that splits at a junction, so the current can flow along two or more paths.',
      says: 'Parallel! In a parallel circuit, the current splits at a junction and flows along each branch.' },
    { id: 'keepon', k: 'parallel', name: 'Still shining', look: 'stalks', mode: 'broken', ask: 'One bulb breaks, but the bulbs on the other branches keep shining.',
      says: 'Parallel! In a parallel circuit, the parts on the other branches carry on working.' },
    { id: 'rooms', k: 'parallel', name: 'Lights at home', look: 'rooms', mode: 'switch', ask: 'The way the lights in each room of a home are wired.',
      says: 'Parallel! Homes are wired in parallel, and each room has its own lighting circuit.' },
    { id: 'sockets', k: 'parallel', name: 'Plug sockets', look: 'sockets', mode: '', ask: 'The plug sockets in the walls of a home.',
      says: 'Parallel! The plug sockets in a home are wired in parallel, so each one gets the same voltage.' },
    { id: 'desk', k: 'parallel', name: 'A switch each', look: 'desk', mode: 'switch', ask: 'Two lamps, each with its own switch, so each one turns on and off by itself.',
      says: 'Parallel! A switch in each branch lets you control each part separately.' },
    { id: 'strip', k: 'parallel', name: 'A power strip', look: 'strip', mode: '', ask: 'A power strip that lets you plug in several things at once.',
      says: 'Parallel! A power strip is wired in parallel, so each thing plugged in has a path of its own.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'paths', q: 'How many paths does the current have in a series circuit?',
      opts: ['Just one', 'Two or more', 'None at all'], right: 0,
      why: 'A series circuit is a single loop, so there is only one path for the current.' },
    { id: 'keep', q: 'In a parallel circuit, one bulb breaks. What do the others do?',
      opts: ['They keep shining', 'They all go out', 'They get brighter'], right: 0,
      why: 'Each branch of a parallel circuit has its own path, so the other bulbs carry on shining.' },
    { id: 'home', q: 'How are the lights in a home wired?',
      opts: ['In parallel', 'In series', 'With no wires'], right: 0,
      why: 'Homes are wired in parallel. Each room has its own lighting circuit, and the sockets are in parallel too.' },
    { id: 'bright', q: 'Two bulbs on the same battery: which way are they brighter?',
      opts: ['In parallel', 'In series', 'Both the same'], right: 0,
      why: 'With the same battery, two bulbs in parallel are brighter than two bulbs in series.' },
    { id: 'junction', q: 'What is a junction in a circuit?',
      opts: ['Where the wires split into branches', 'A broken bulb', 'A kind of battery'], right: 0,
      why: 'A junction is where a parallel circuit splits, so the current can flow along each branch.' },
    { id: 'same', q: 'In a series circuit, where is the current the same?',
      opts: ['In every part', 'Only near the battery', 'Nowhere'], right: 0,
      why: 'The current is the same in all parts of a series circuit.' },
    { id: 'switch', q: 'What can a switch on each branch of a parallel circuit do?',
      opts: ['Turn each part on or off by itself', 'Make the battery bigger', 'Nothing'], right: 0,
      why: 'A switch in each branch lets you control each part of a parallel circuit separately.' },
    { id: 'string', q: 'Why can one blown bulb make part of a string of party lights go dark?',
      opts: ['The lights are partly in series', 'The bulbs are too bright', 'The string is too long'], right: 0,
      why: 'Strings of party lights are often partly series, so one blown bulb can turn off part of the string.' }
  ];
  GG.SERIES_PARALLEL_FACTS = [
    'A series circuit is a single loop. The current has only one path to take.',
    'A parallel circuit has junctions where it splits into branches, so the current can flow along each path.',
    'If one bulb in a series circuit breaks, the current stops and the whole circuit turns off.',
    'If one bulb in a parallel circuit breaks, the parts on the other branches carry on working.',
    'The current is the same in every part of a series circuit.',
    'Adding more bulbs in series makes the current through all of them smaller, so they get dimmer.',
    'With the same battery, two bulbs in parallel are brighter than two bulbs in series.',
    'Homes are wired in parallel. Each room has its own lighting circuit, and the plug sockets are in parallel too.',
    'A switch in each branch of a parallel circuit lets you turn each part on and off by itself.',
    'Strings of party lights are often partly series, so one blown bulb can make part of the string go dark.',
    'Each branch of a parallel circuit gets the same voltage from the battery.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('seriesparallel', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336;
  var PX = 110, PY = 182;
  var WIRE = '#3a4458', GLOW = '#ffd84a';
  function back(c) {
    var g = c.createLinearGradient(0, TOP, 0, BOT);
    g.addColorStop(0, '#e8eef6'); g.addColorStop(1, '#d4dce8');
    c.fillStyle = g; c.fillRect(L, TOP, R - L, BOT - TOP);
  }
  /* a bulb: its glass, the glow (0 to 1) and, if broken, a crack */
  function bulb(c, x, y, r, lit, broken) {
    if (lit > 0) {
      var g = c.createRadialGradient(x, y, r * 0.3, x, y, r * (1.6 + lit));
      g.addColorStop(0, 'rgba(255,230,120,' + (0.85 * lit) + ')'); g.addColorStop(1, 'rgba(255,230,120,0)');
      c.fillStyle = g; circ(c, x, y, r * (1.6 + lit));
    }
    c.fillStyle = lit > 0 ? 'rgb(255,' + Math.round(236 - 20 * lit) + ',' + Math.round(170 - 90 * lit) + ')' : '#dfe4ea'; circ(c, x, y, r);
    nib(c, '#6a7488', 2); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
    nib(c, lit > 0 ? '#c88a10' : '#8a92a2', 1.6); sline(c, x - r * 0.5, y - r * 0.5, x + r * 0.5, y + r * 0.5); sline(c, x - r * 0.5, y + r * 0.5, x + r * 0.5, y - r * 0.5);
    if (broken) { nib(c, '#d8302a', 3); sline(c, x - r * 0.9, y - r * 1.2, x + r * 0.2, y + r * 0.2); sline(c, x + r * 0.2, y + r * 0.2, x - r * 0.3, y + r * 1.1); }
  }
  function cell(c, x, y, up) {
    /* a battery drawn as a circuit symbol: long thin plate and short fat one */
    c.fillStyle = '#f4f1e6';
    if (up) { c.fillRect(x - 16, y - 8, 32, 16); nib(c, WIRE, 2.5); sline(c, x - 14, y - 5, x + 14, y - 5); nib(c, WIRE, 6); sline(c, x - 7, y + 5, x + 7, y + 5); }
    else { c.fillRect(x - 8, y - 16, 16, 32); nib(c, WIRE, 2.5); sline(c, x - 5, y - 14, x - 5, y + 14); nib(c, WIRE, 6); sline(c, x + 5, y - 7, x + 5, y + 7); }
  }
  /* a point a fraction f of the way round a path given as x, y pairs */
  function along(P, f) {
    var i, d = [], tot = 0;
    for (i = 2; i < P.length; i += 2) { var s = Math.hypot(P[i] - P[i - 2], P[i + 1] - P[i - 1]); d.push(s); tot += s; }
    var at = ((f % 1) + 1) % 1 * tot;
    for (i = 0; i < d.length; i++) { if (at <= d[i]) { var u = d[i] ? at / d[i] : 0; return [P[i * 2] + (P[i * 2 + 2] - P[i * 2]) * u, P[i * 2 + 1] + (P[i * 2 + 3] - P[i * 2 + 1]) * u]; } at -= d[i]; }
    return [P[0], P[1]];
  }
  function dots(c, P, t, n, sp) {
    c.fillStyle = '#2a8ad8';
    for (var i = 0; i < n; i++) { var p = along(P, t * sp + i / n); circ(c, p[0], p[1], 3.6); }
  }
  function path(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.stroke(); }

  /* ---------- the board on the right: the circuit itself ---------- */
  var BX0 = 226, BX1 = 398, BY0 = 72, BY1 = 290;
  var SL = [250, 104, 374, 104, 374, 258, 250, 258, 250, 104];
  function board(c, C, e, t) {
    c.fillStyle = '#f4f1e6'; GG.dr.qbox(c, BX0, BY0 - 10, BX1 - BX0, BY1 - BY0 + 20, 14); c.fill();
    nib(c, '#a8a08a', 2); GG.dr.qbox(c, BX0, BY0 - 10, BX1 - BX0, BY1 - BY0 + 20, 14); c.stroke();
    if (e <= 0) {
      cfont(c, '800 64px Nunito, sans-serif'); c.fillStyle = 'rgba(90,96,120,0.35)'; c.fillText('?', (BX0 + BX1) / 2, (BY0 + BY1) / 2 + 4);
      return;
    }
    c.save(); c.globalAlpha = e;
    if (C.k === 'series') series(c, C.mode, t); else parallel(c, C.mode, t);
    c.restore();
  }
  function series(c, mode, t) {
    nib(c, WIRE, 4); c.lineJoin = 'round'; path(c, SL);
    cell(c, 250, 181, false);
    var n = mode === 'more' || mode === 'string' ? 4 : 2, lit = mode === 'more' ? 0.25 : mode === 'dim' ? 0.4 : 0.55, flow = true, i;
    if (mode === 'broken' || mode === 'string') flow = false;
    for (i = 0; i < n; i++) {
      var x = 250 + (i + 1) * 124 / (n + 1);
      c.fillStyle = '#f4f1e6'; c.fillRect(x - 15, 96, 30, 16);
      bulb(c, x, 104, n > 2 ? 11 : 14, flow ? lit : 0, !flow && i === 1);
    }
    if (mode === 'meters') {
      var M = [[312, 258], [374, 181], [250, 128]];
      for (i = 0; i < 3; i++) {
        c.fillStyle = '#ffffff'; circ(c, M[i][0], M[i][1], 13);
        nib(c, WIRE, 2); c.beginPath(); c.arc(M[i][0], M[i][1], 13, 0, TAU); c.stroke();
        nib(c, '#d8302a', 2); sline(c, M[i][0], M[i][1] + 6, M[i][0] + 7, M[i][1] - 6);
      }
    }
    if (flow) dots(c, SL, t, 8, mode === 'more' ? 0.08 : mode === 'dim' ? 0.12 : 0.16);
    else { cfont(c, '800 16px Nunito, sans-serif'); c.fillStyle = '#c82a2a'; c.fillText('no current', 312, 214, 120); }
  }
  /* two branches between a top and a bottom rail, the battery on the left */
  var BR = [318, 370];
  function parallel(c, mode, t) {
    nib(c, WIRE, 4); c.lineJoin = 'round';
    path(c, [250, 104, 370, 104]); path(c, [250, 258, 370, 258]); path(c, [250, 104, 250, 258]);
    cell(c, 250, 181, false);
    var i, on = [true, true];
    if (mode === 'broken') on = [false, true];
    if (mode === 'switch') on = [true, Math.floor(t * 0.8) % 2 === 0];
    for (i = 0; i < 2; i++) {
      var x = BR[i];
      nib(c, WIRE, 4); path(c, [x, 104, x, 258]);
      c.fillStyle = WIRE; circ(c, x, 104, 5); circ(c, x, 258, 5);
      c.fillStyle = '#f4f1e6'; c.fillRect(x - 16, 165, 32, 32);
      bulb(c, x, 181, 14, on[i] ? 1 : 0, mode === 'broken' && i === 0);
      if (mode === 'switch') {
        c.fillStyle = '#f4f1e6'; c.fillRect(x - 6, 118, 12, 30);
        c.fillStyle = WIRE; circ(c, x, 146, 3.5); circ(c, x, 120, 3.5);
        nib(c, WIRE, 3.5); if (on[i]) sline(c, x, 146, x, 120); else sline(c, x, 146, x + 14, 124);
      }
      if (on[i]) dots(c, [250, 258, 250, 104, x, 104, x, 258, 250, 258], t, 7, 0.16);
    }
  }

  /* ---------- the twelve pictures, on the left, each moving with t ---------- */
  function rail(c) { c.fillStyle = 'rgba(255,255,255,0.55)'; GG.dr.qbox(c, 18, 52, 186, 268, 14); c.fill(); }
  var PICS = {
    train: function (c, t) {
      nib(c, '#8a6a4a', 10); c.beginPath(); c.ellipse(PX, PY, 74, 96, 0, 0, TAU); c.stroke();
      nib(c, '#5a4a3a', 2); c.setLineDash([3, 7]); c.beginPath(); c.ellipse(PX, PY, 74, 96, 0, 0, TAU); c.stroke(); c.setLineDash([]);
      var a = t * 0.9, x = PX + Math.cos(a) * 74, y = PY + Math.sin(a) * 96;
      c.save(); c.translate(x, y); c.rotate(Math.atan2(Math.cos(a) * 96, -Math.sin(a) * 74));
      rect(c, '#d8302a', -10, -16, 20, 32); rect(c, '#2a4a8a', -8, -12, 16, 10);
      c.restore();
    },
    row: function (c, t) {
      nib(c, WIRE, 3); sline(c, 24, 160, 196, 160);
      for (var i = 0; i < 3; i++) bulb(c, 52 + i * 58, 160, 20, 0, i === 1);
      cfont(c, '800 16px Nunito, sans-serif'); c.fillStyle = '#5a6478'; c.fillText('all dark', PX, 214, 160);
    },
    dimpair: function (c, t) {
      rail(c); cell(c, PX, 248, true);
      nib(c, WIRE, 3); path(c, [PX - 16, 248, 46, 248, 46, 140, 174, 140, 174, 248, PX + 16, 248]);
      bulb(c, 86, 140, 18, 0.35 + 0.03 * Math.sin(t * 3), false); bulb(c, 134, 140, 18, 0.35 + 0.03 * Math.sin(t * 3 + 1), false);
    },
    string: function (c, t) {
      nib(c, '#3a5a30', 3); c.beginPath(); c.moveTo(20, 110);
      for (var x = 20; x <= 200; x += 10) c.lineTo(x, 110 + Math.sin(x * 0.05) * 22);
      c.stroke();
      var COL = ['#e84a5a', '#f0c030', '#4aa8e8', '#6ac84a'];
      for (var i = 0; i < 8; i++) {
        var bx = 28 + i * 23, by = 110 + Math.sin(bx * 0.05) * 22 + 14, lit = i < 4;
        if (lit) { c.fillStyle = 'rgba(255,240,170,0.45)'; circ(c, bx, by, 13); }
        c.fillStyle = lit ? COL[i % 4] : '#9aa0ae'; ell(c, bx, by, 6, 9);
        if (i === 5) { nib(c, '#d8302a', 2.5); sline(c, bx - 7, by - 7, bx + 7, by + 7); sline(c, bx - 7, by + 7, bx + 7, by - 7); }
      }
      cfont(c, '800 16px Nunito, sans-serif'); c.fillStyle = '#5a6478'; c.fillText('half the string is dark', PX, 230, 180);
    },
    meters: function (c, t) {
      rail(c);
      nib(c, WIRE, 4); c.beginPath(); c.ellipse(PX, PY, 70, 90, 0, 0, TAU); c.stroke();
      var A = [-1.4, 0.6, 2.6], i;
      for (i = 0; i < 3; i++) {
        var x = PX + Math.cos(A[i]) * 70, y = PY + Math.sin(A[i]) * 90;
        c.fillStyle = '#ffffff'; circ(c, x, y, 20); nib(c, WIRE, 2.5); c.beginPath(); c.arc(x, y, 20, 0, TAU); c.stroke();
        var na = -2.2 + 0.9 + Math.sin(t * 2) * 0.05;
        nib(c, '#d8302a', 2.5); sline(c, x, y + 6, x + Math.cos(na) * 14, y + 6 + Math.sin(na) * 14);
        cfont(c, '800 15px Nunito, sans-serif'); c.fillStyle = WIRE; c.fillText('A', x, y + 11, 20);
      }
    },
    more: function (c, t) {
      rail(c); cell(c, PX, 262, true);
      nib(c, WIRE, 3); path(c, [PX - 16, 262, 30, 262, 30, 120, 190, 120, 190, 262, PX + 16, 262]);
      var n = 2 + Math.floor((t * 0.6) % 3);
      for (var i = 0; i < 4; i++) {
        var x = 50 + i * 40;
        if (i < n) bulb(c, x, 120, 13, 0.7 / n, false);
      }
      cfont(c, '800 16px Nunito, sans-serif'); c.fillStyle = '#5a6478'; c.fillText(n + ' bulbs', PX, 190, 120);
    },
    split: function (c, t) {
      nib(c, WIRE, 5); c.lineJoin = 'round';
      path(c, [24, PY, 90, PY]); path(c, [90, PY, 150, 110, 200, 110]); path(c, [90, PY, 150, 254, 200, 254]);
      c.fillStyle = WIRE; circ(c, 90, PY, 8);
      dots(c, [24, PY, 90, PY, 150, 110, 200, 110], t, 6, 0.2); dots(c, [24, PY, 90, PY, 150, 254, 200, 254], t + 0.4, 6, 0.2);
      cfont(c, '800 16px Nunito, sans-serif'); c.fillStyle = '#5a6478'; c.fillText('junction', 52, PY + 34, 100);
    },
    stalks: function (c, t) {
      nib(c, WIRE, 3); sline(c, 30, 260, 190, 260);
      for (var i = 0; i < 3; i++) {
        var x = 50 + i * 60;
        nib(c, WIRE, 3); sline(c, x, 260, x, 160);
        bulb(c, x, 140, 20, i === 1 ? 0 : 0.9 + 0.1 * Math.sin(t * 3 + i), i === 1);
      }
    },
    rooms: function (c, t) {
      c.fillStyle = '#c8a070'; poly(c, [24, 120, PX, 60, 196, 120]);
      rect(c, '#f0e4cc', 32, 120, 156, 170);
      nib(c, '#8a6a4a', 4); sline(c, 110, 120, 110, 290); sline(c, 32, 205, 188, 205);
      var ON = [true, Math.floor(t * 0.7) % 2 === 0, false, true];
      var RM = [[71, 150], [149, 150], [71, 235], [149, 235]];
      for (var i = 0; i < 4; i++) {
        var x = RM[i][0], y = RM[i][1];
        if (ON[i]) { c.fillStyle = 'rgba(255,224,120,0.55)'; c.beginPath(); c.moveTo(x - 6, y - 18); c.lineTo(x - 30, y + 44); c.lineTo(x + 30, y + 44); c.lineTo(x + 6, y - 18); c.fill(); }
        nib(c, '#5a5a6a', 2); sline(c, x, y - 30, x, y - 22);
        c.fillStyle = ON[i] ? GLOW : '#b8bcc8'; c.beginPath(); c.arc(x, y - 16, 8, Math.PI, TAU); c.fill();
      }
    },
    sockets: function (c, t) {
      rect(c, '#e8dcc0', 18, 52, 186, 268);
      for (var i = 0; i < 2; i++) {
        var x = 64 + i * 92, y = 150;
        c.fillStyle = '#ffffff'; GG.dr.qbox(c, x - 30, y - 30, 60, 60, 10); c.fill();
        nib(c, '#a8a090', 2); GG.dr.qbox(c, x - 30, y - 30, 60, 60, 10); c.stroke();
        c.fillStyle = '#3a3a44'; circ(c, x - 9, y, 5); circ(c, x + 9, y, 5);
      }
      /* a lamp plugged into the second one */
      nib(c, '#3a3a44', 4); c.beginPath(); c.moveTo(156, 150); c.quadraticCurveTo(150, 250, 90, 280); c.stroke();
      rect(c, '#3a3a44', 146, 140, 20, 20);
      c.fillStyle = 'rgba(255,224,120,0.5)'; circ(c, 70, 230, 34);
      c.fillStyle = '#e8c070'; poly(c, [50, 250, 90, 250, 80, 220, 60, 220]);
      rect(c, '#8a6a4a', 66, 250, 8, 36); rect(c, '#8a6a4a', 52, 284, 36, 6);
    },
    desk: function (c, t) {
      rect(c, '#b88a5a', 18, 250, 186, 14);
      var ON = [true, Math.floor(t * 0.8) % 2 === 0];
      for (var i = 0; i < 2; i++) {
        var x = 64 + i * 92;
        if (ON[i]) { c.fillStyle = 'rgba(255,224,120,0.5)'; c.beginPath(); c.moveTo(x + 8, 150); c.lineTo(x - 20, 250); c.lineTo(x + 50, 250); c.lineTo(x + 26, 146); c.fill(); }
        nib(c, '#4a5a7a', 5); sline(c, x, 250, x, 170); sline(c, x, 170, x + 20, 140);
        c.fillStyle = '#4a5a7a'; poly(c, [x + 6, 140, x + 34, 136, x + 30, 156]);
        rect(c, '#e8e8ee', x - 18, 236, 18, 12);
        c.fillStyle = ON[i] ? '#3aa84a' : '#c83a3a'; c.fillRect(x - 13, ON[i] ? 238 : 242, 8, 6);
      }
    },
    strip: function (c, t) {
      rect(c, '#e8eef6', 18, 52, 186, 268);
      c.fillStyle = '#f8f8fa'; GG.dr.qbox(c, 30, 200, 160, 44, 10); c.fill();
      nib(c, '#a8b0c0', 2); GG.dr.qbox(c, 30, 200, 160, 44, 10); c.stroke();
      var COL = ['#d8302a', '#2a7ad8', '#3aa84a'];
      for (var i = 0; i < 3; i++) {
        var x = 62 + i * 46;
        c.fillStyle = '#3a3a44'; circ(c, x - 6, 222, 3); circ(c, x + 6, 222, 3);
        rect(c, COL[i], x - 10, 208, 20, 18);
        nib(c, COL[i], 4); c.beginPath(); c.moveTo(x, 208); c.quadraticCurveTo(x + (i - 1) * 30, 150, x + (i - 1) * 50, 90); c.stroke();
        c.fillStyle = 'rgba(255,224,120,' + (0.4 + 0.2 * Math.sin(t * 3 + i)) + ')'; circ(c, x + (i - 1) * 50, 84, 12);
      }
      nib(c, '#3a3a44', 4); c.beginPath(); c.moveTo(30, 222); c.quadraticCurveTo(20, 280, 60, 300); c.stroke();
    }
  };
  var SAYS = { series: 'one single loop', parallel: 'it splits into branches' };

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    c.fillStyle = '#2a2e40'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8ccd8', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(L, TOP, R - L, BOT - TOP); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineCap = 'round';
    var e = play ? ease(clamp((t - 0.3) / 1.2, 0, 1)) : 0;
    back(c);
    PICS[C.look](c, play ? t : 0.8);
    board(c, C, e, t);
    if (play) {
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, SAYS[C.k], 210, 318);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side: a loop for series, a split for parallel */
  function icon(c, id, x, y) {
    c.save();
    c.fillStyle = '#f4f1e6'; c.fillRect(x - 16, y - 16, 32, 32);
    nib(c, '#3a4458', 3); c.lineJoin = 'round';
    if (id === 'series') { c.strokeRect(x - 11, y - 9, 22, 18); c.fillStyle = '#e8a020'; circ(c, x, y - 9, 4); }
    else { path(c, [x - 12, y - 10, x + 12, y - 10]); path(c, [x - 12, y + 10, x + 12, y + 10]); path(c, [x - 12, y - 10, x - 12, y + 10]); path(c, [x, y - 10, x, y + 10]); path(c, [x + 12, y - 10, x + 12, y + 10]); c.fillStyle = '#e8a020'; circ(c, x, y, 4); circ(c, x + 12, y, 4); }
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'How is it wired?', kindOf(C.k).secret, function (e) { GG.dr.keyRows(c, e, KINDS, C.k, icon, 428, 160, 452, 528, 110); });
  }

  /* ------------------------------------------------------------------ */
  var SP = GG.SeriesParallel = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 132, -300, -1180, 5, true, 2); },
    labelOf: function () { return ['WIRES', 'wiring board']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out whether each circuit is series or parallel' : 'Tap to look at today\u2019s circuit cards';
    },

    /* ---------- in the world ---------- */
    /* a pale board on a stand with a little loop of wire and two bulbs.
       Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#6a5a4a'; c.fillRect(-17, -44, 34, 28);
        c.fillStyle = '#f4f1e6'; c.fillRect(-15, -42, 30, 24);
        c.strokeStyle = '#3a4458'; c.lineWidth = 1.5; c.strokeRect(-10, -38, 20, 16);
        c.beginPath(); c.moveTo(0, -38); c.lineTo(0, -22); c.stroke();
        c.fillStyle = '#ffd84a'; c.beginPath(); c.arc(-5, -38, 3, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(5, -38, 3, 0, Math.PI * 2); c.fill();
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'sp-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(SP, {
    key: 'seriesparallel', pre: 'sp', per: PER_DAY, order: order, qs: QS, facts: GG.SERIES_PARALLEL_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'In a series circuit everything is in one single loop. In a parallel circuit the wires split into branches. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it series or parallel?';
    },
    run: 'Watch the circuit\u2026', more: 'And a question about circuits:',
    at: 'the wiring board'
  });
  GG.tableBase(SP, { key: 'seriesparallel', pre: 'sp', hint: 'Near here there is a wiring board. Is each circuit wired in series or in parallel?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
