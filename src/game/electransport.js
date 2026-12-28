/* Guin's Garden - v1.362: Overhead wire, third rail, battery or maglev?

   An electric travel board: on the left of the card, a picture about one
   of four ways electric trains, buses and cars get the power to go: from
   a wire over the track (a pantograph on a train's roof, a trolleybus's
   two poles, the high-speed lines), from an extra rail beside the track
   (shoegear sliding along it, Britain's network of them, 750 volts), from
   a battery carried on board (an electric car plugged in to charge, with
   no exhaust, and the charger inside it) or floating on magnets (a maglev
   train hovering over its track, rubbing only against the air, its magnets
   kept extremely cold); on the right, four little windows, where the
   card's one lights up in gold and comes to life. Each day three cards
   come up, one at a time, out of twelve, and she says which it is. The
   electricity boards have circuits, power stations, the grid and electric
   machines, but none on how electric travel gets its power.
   Checked (December 2026):
   - Network Rail, "Overhead line equipment": overhead line equipment is
     the overhead wires and supporting infrastructure that power electric
     trains; the wires carry electricity at 25,000 volts; overhead line
     masts and trackside posts hold them up.
   - Railway Technology, "Overhead lines vs third rail": a pantograph on top
     of a train connects to the overhead line to draw power onto the train;
     overhead lines are widely used in mainline and high-speed networks;
     the third rail is less suitable for high speed.
   - Wikipedia, "Trolleybus": a trolleybus draws power from two overhead
     wires through trolley poles; two wires and two poles are needed to
     complete the circuit, where a tram uses its track as the return path;
     cities with them include Lyon and Zurich.
   - Network Rail, "Third rail": the conductor rail looks just like an
     ordinary rail, but it carries 750 volts; trains pick up the power with
     metal blocks (shoegear) that slide along its top; Britain has the
     largest third rail network in the world, mostly in the south-east of
     England.
   - US Department of Energy, Alternative Fuels Data Center, "How Do
     All-Electric Cars Work?": a large battery pack powers the electric
     motor; the car must be plugged in to charge; its onboard charger
     changes the AC electricity from outside into DC for the battery; it
     gives out no exhaust from a tailpipe and has no fuel tank.
   - US Department of Energy, "How Maglev Works": magnets make the train
     hover about 5 inches above its guideway, and loops in the guideway
     push and pull it along; its only friction is with the air; its
     superconducting magnets are cooled to extreme temperatures, which
     makes them much stronger; James Powell and Gordon Danby received the
     first patent for a magnetically levitated train design in the late
     1960s.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.electransport = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(34,38,46,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8715;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'ovh', name: 'Overhead wire', short: 'Overhead wire', secret: 'From a wire above' },
    { id: 'trd', name: 'Third rail', short: 'Third rail', secret: 'From a rail beside it' },
    { id: 'bat', name: 'Battery', short: 'Battery', secret: 'Carried on board' },
    { id: 'mag', name: 'Maglev', short: 'Maglev', secret: 'Floating on magnets' }
  ];
  var CARDS = [
    { id: 'panto', k: 'ovh', name: 'Arms on the roof', ask: 'A folding arm on the train\u2019s roof presses up against a wire hanging over the track.',
      says: 'Overhead wire! The folding arm is called a pantograph.' },
    { id: 'trolley', k: 'ovh', name: 'Two poles up', ask: 'A bus with two long poles on its roof runs along under two wires, in cities like Zurich and Lyon.',
      says: 'Overhead wire! A tram can send the power back through its rails, but a bus has none, so it needs a second wire.' },
    { id: 'fast', k: 'ovh', name: 'For the fastest', ask: 'High-speed trains usually take their power this way, from wires held up by masts beside the track.',
      says: 'Overhead wire! In Britain those wires carry 25,000 volts.' },
    { id: 'shoe', k: 'trd', name: 'Shoes that slide', ask: 'Metal blocks on the train slide along the top of an extra rail beside the track.',
      says: 'Third rail! The metal blocks are called shoegear.' },
    { id: 'network', k: 'trd', name: 'Largest network', ask: 'Britain has the largest network of these in the world, mostly in the south-east of England.',
      says: 'Third rail! It is also called a conductor rail.' },
    { id: 'looks', k: 'trd', name: 'Looks like a rail', ask: 'It looks just like an ordinary rail, but it carries 750 volts.',
      says: 'Third rail! It runs beside the two rails the wheels roll on.' },
    { id: 'plug', k: 'bat', name: 'Plug it in', ask: 'A car with a big pack inside it has to be plugged in to fill the pack up again.',
      says: 'Battery! An electric car runs on a large battery pack.' },
    { id: 'tailpipe', k: 'bat', name: 'No exhaust at all', ask: 'This car gives out no exhaust from a tailpipe, and it has no fuel tank.',
      says: 'Battery! Its battery powers an electric motor that turns the wheels.' },
    { id: 'charger', k: 'bat', name: 'Changing the current', ask: 'A charger inside the car changes the electricity from outside into the kind its pack can store.',
      says: 'Battery! The battery keeps it ready for the motor.' },
    { id: 'hover', k: 'mag', name: 'A hovering train', ask: 'Magnets lift the whole train to hover about 5 inches above its track.',
      says: 'Maglev! The word comes from magnetic levitation, which means lifting with magnets.' },
    { id: 'air', k: 'mag', name: 'Only the air', ask: 'As it speeds along, the only thing rubbing against the train is the air.',
      says: 'Maglev! Loops in the track push and pull it along.' },
    { id: 'cold', k: 'mag', name: 'Very cold magnets', ask: 'Its strongest magnets are cooled until they are extremely cold, which makes them far stronger.',
      says: 'Maglev! The super-cold magnets lift it off its track.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'volts', q: 'How many volts do the wires over Britain\u2019s main railway lines carry?',
      opts: ['25,000', '750', '12'], right: 0,
      why: 'The overhead wires on Britain\u2019s main lines carry 25,000 volts.' },
    { id: 'rail', q: 'How many volts does Britain\u2019s third rail carry?',
      opts: ['750', '25,000', '2'], right: 0,
      why: 'The third rail looks like an ordinary rail, but it carries 750 volts.' },
    { id: 'shoegear', q: 'What slides along the third rail to pick up the power?',
      opts: ['Metal blocks called shoegear', 'A folding arm on the roof', 'Rubber wheels'], right: 0,
      why: 'Metal blocks called shoegear slide along the top of the rail.' },
    { id: 'twowires', q: 'Why does a trolleybus need two wires?',
      opts: ['It has no rails to send the power back', 'One wire is a spare', 'To go faster'], right: 0,
      why: 'A tram can send the power back through its rails, but a bus has no rails, so it needs a second wire.' },
    { id: 'height', q: 'About how high does a maglev train hover above its track?',
      opts: ['About 5 inches', 'About 50 metres', 'It never lifts'], right: 0,
      why: 'Magnets lift it about 5 inches above its track.' },
    { id: 'rub', q: 'What is the only thing rubbing against a moving maglev train?',
      opts: ['The air', 'The rails', 'Its wheels'], right: 0,
      why: 'It floats on magnets, so the only rubbing is with the air.' },
    { id: 'charge', q: 'How does an electric car fill its battery up again?',
      opts: ['It is plugged in', 'It is filled with fuel', 'It is left out in the rain'], right: 0,
      why: 'An electric car has to be plugged in to charge its battery.' },
    { id: 'exhaust', q: 'What does an electric car give out from a tailpipe?',
      opts: ['No exhaust at all', 'A little steam', 'Petrol fumes'], right: 0,
      why: 'An electric car gives out no exhaust from a tailpipe.' }
  ];
  GG.ELECTRANSPORT_FACTS = [
    'Many electric trains take their power from a wire over the track, through a folding arm on the roof called a pantograph.',
    'On Britain\u2019s main lines, the wires over the track carry 25,000 volts, held up by masts beside the track.',
    'Overhead wires are the usual way to power high-speed trains.',
    'A trolleybus needs two overhead wires. A tram can send the power back through its rails, but a bus has no rails.',
    'Some trains take their power from an extra rail beside the track, through metal blocks called shoegear that slide along it.',
    'Britain has the largest third rail network in the world, mostly in the south-east of England. Its rail carries 750 volts.',
    'An electric car runs on a large battery pack, which powers an electric motor. It has to be plugged in to charge.',
    'An electric car gives out no exhaust from a tailpipe, and it has no fuel tank.',
    'Magnets lift a maglev train to hover about 5 inches above its track, so the only thing rubbing against it is the air.',
    'The word maglev comes from magnetic levitation, which means lifting with magnets.',
    'James Powell and Gordon Danby were given the first patent for a maglev train design in the late 1960s.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#22262e';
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
  function rr(c, x, y, w, h, r) { GG.roundRect(c, x, y, w, h, r); c.fill(); }
  /* a train seen from the side: x, y its top left, w its length, h its height */
  function train(c, x, y, w, h, col, nose, float) {
    c.fillStyle = col;
    c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + h * 0.18); c.quadraticCurveTo(x, y, x + h * 0.2, y);
    if (nose) { c.lineTo(x + w - h * 1.4, y); c.quadraticCurveTo(x + w, y + h * 0.2, x + w, y + h); }
    else { c.lineTo(x + w - h * 0.2, y); c.quadraticCurveTo(x + w, y, x + w, y + h * 0.18); c.lineTo(x + w, y + h); }
    c.closePath(); c.fill();
    c.fillStyle = '#cfe4f4';
    var n = Math.max(1, Math.floor((w - (nose ? h * 1.4 : 10)) / 22));
    for (var i = 0; i < n; i++) rr(c, x + 8 + i * 22, y + h * 0.22, 14, h * 0.3, 2);
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x + 4, y + h * 0.66, w - 8, 3);
    if (float) { c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(x + 6, y + h - 2, w - 12, 3); return; }
    c.fillStyle = '#2a2a30';
    for (i = 0; i < 2; i++) { circ(c, x + 14 + i * 14, y + h + 3, 5); circ(c, x + w - 16 - i * 14, y + h + 3, 5); }
  }
  function track(c, x0, x1, y) {
    rect(c, '#8a6a4a', x0, y + 2, x1 - x0, 5);
    c.fillStyle = '#6a5038'; for (var x = x0; x < x1; x += 14) c.fillRect(x, y + 1, 7, 8);
    rect(c, '#9aa0a8', x0, y, x1 - x0, 3);
  }
  /* a pantograph: a folding arm from the roof (x, y) up to the wire at wy */
  function pantograph(c, x, y, wy, col) {
    var mid = (y + wy) / 2;
    nib(c, col || '#3a3e46', 3);
    c.beginPath(); c.moveTo(x - 10, y); c.lineTo(x + 8, mid); c.lineTo(x - 4, wy + 3); c.stroke();
    nib(c, col || '#3a3e46', 4); sline(c, x - 14, wy + 3, x + 6, wy + 3);
  }
  function horseshoe(c, x, y, s, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    nib(c, '#d8404a', 12 * s); c.lineCap = 'butt';
    c.beginPath(); c.arc(0, 0, 22 * s, Math.PI, 0, false); c.lineTo(22 * s, 26 * s); c.moveTo(-22 * s, 0); c.lineTo(-22 * s, 26 * s); c.stroke();
    nib(c, '#d8dce4', 12 * s); sline(c, -22 * s, 18 * s, -22 * s, 30 * s); sline(c, 22 * s, 18 * s, 22 * s, 30 * s);
    c.restore();
  }
  function car(c, x, y, col) {
    c.fillStyle = col;
    c.beginPath(); c.moveTo(x, y + 30); c.lineTo(x + 4, y + 16); c.lineTo(x + 30, y + 14); c.lineTo(x + 46, y); c.lineTo(x + 96, y); c.lineTo(x + 118, y + 14); c.lineTo(x + 138, y + 18); c.lineTo(x + 140, y + 30); c.closePath(); c.fill();
    c.fillStyle = '#cfe4f4'; c.beginPath(); c.moveTo(x + 50, y + 5); c.lineTo(x + 70, y + 5); c.lineTo(x + 70, y + 14); c.lineTo(x + 40, y + 14); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x + 76, y + 5); c.lineTo(x + 94, y + 5); c.lineTo(x + 108, y + 14); c.lineTo(x + 76, y + 14); c.closePath(); c.fill();
    c.fillStyle = '#2a2a30'; circ(c, x + 30, y + 31, 11); circ(c, x + 112, y + 31, 11);
    c.fillStyle = '#9aa0a8'; circ(c, x + 30, y + 31, 5); circ(c, x + 112, y + 31, 5);
  }
  function battery(c, x, y, w, h, fill) {
    c.fillStyle = '#f6f0e0'; rr(c, x, y, w, h, 3); c.fillRect(x + w, y + h * 0.3, 4, h * 0.4);
    c.fillStyle = INK; for (var i = 0; i < 5; i++) if (i < fill) c.fillRect(x + 3 + i * (w - 6) / 5, y + 3, (w - 6) / 5 - 2, h - 6);
  }
  function flake(c, x, y, r, col) {
    nib(c, col, Math.max(1, r * 0.14));
    for (var i = 0; i < 6; i++) { var a = i * TAU / 6; sline(c, x, y, x + Math.cos(a) * r, y + Math.sin(a) * r); }
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'panto') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#dceaf4');
      rect(c, '#6a7078', 30, 86, 6, 170); rect(c, '#6a7078', 184, 86, 6, 170);
      rect(c, '#6a7078', 30, 92, 26, 4); rect(c, '#6a7078', 164, 92, 26, 4);
      nib(c, '#2a2e36', 2); sline(c, 18, 104, 202, 104);
      train(c, 40, 178, 150, 54, '#3a7ad8', false);
      pantograph(c, 110, 178, 104);
      track(c, 18, 202, 240);
      tag(c, 'on the roof', 110, 280);
    } else if (id === 'trolley') {
      backdrop(c, 18, 54, 184, 248, '#b8d8ec', '#e4eef4');
      nib(c, '#2a2e36', 2); sline(c, 18, 92, 202, 92); sline(c, 18, 102, 202, 102);
      c.fillStyle = '#e8a030'; rr(c, 34, 170, 152, 66, 8);
      c.fillStyle = '#cfe4f4'; for (i = 0; i < 5; i++) rr(c, 44 + i * 27, 180, 20, 24, 3);
      c.fillStyle = '#ffffff'; c.fillRect(36, 214, 148, 4);
      c.fillStyle = '#2a2a30'; circ(c, 66, 238, 11); circ(c, 158, 238, 11);
      nib(c, '#3a3e46', 3); sline(c, 70, 170, 130, 93); sline(c, 82, 170, 142, 103);
      rect(c, '#9a9488', 18, 249, 184, 53);
      tag(c, 'two long poles', 110, 280);
    } else if (id === 'fast') {
      backdrop(c, 18, 54, 184, 248, '#ecd4a8', '#f4ead0');
      for (i = 0; i < 3; i++) { rect(c, '#6a7078', 30 + i * 70, 84, 5, 120); rect(c, '#6a7078', 30 + i * 70, 88, 20, 3); }
      nib(c, '#2a2e36', 2); sline(c, 18, 100, 202, 100);
      nib(c, 'rgba(255,255,255,0.9)', 3); for (i = 0; i < 4; i++) sline(c, 22, 172 + i * 12, 60 - i * 6, 172 + i * 12);
      train(c, 52, 166, 150, 44, '#f4f4f0', true);
      c.fillStyle = '#d83a4a'; c.fillRect(52, 194, 120, 6);
      pantograph(c, 120, 166, 100);
      track(c, 18, 202, 216);
      tag(c, 'very fast', 110, 280);
    } else if (id === 'shoe') {
      backdrop(c, 18, 54, 184, 248, '#d8dccc', '#c8c4b0');
      c.fillStyle = '#3a7ad8'; rr(c, 24, 66, 172, 70, 6);
      c.fillStyle = '#3a3e46'; c.fillRect(40, 136, 140, 20);
      c.fillStyle = '#2a2a30'; circ(c, 70, 172, 22); circ(c, 150, 172, 22); c.fillStyle = '#9aa0a8'; circ(c, 70, 172, 8); circ(c, 150, 172, 8);
      rect(c, '#9aa0a8', 18, 194, 184, 8);
      rect(c, '#8a6a4a', 18, 202, 184, 14);
      /* the extra rail, on white blocks, lower down, and the shoe touching it */
      for (i = 0; i < 3; i++) rect(c, '#f4f2ec', 36 + i * 64, 246, 18, 16);
      rect(c, '#b8bcc4', 18, 238, 184, 8);
      rect(c, '#5a5e66', 104, 156, 6, 76); c.fillStyle = '#d8b048'; rr(c, 92, 230, 30, 9, 2);
      tag(c, 'metal blocks', 110, 282);
    } else if (id === 'network') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#9ac87a');
      c.fillStyle = '#8ab86a'; c.fillRect(18, 150, 184, 152);
      /* the track running away into the distance */
      c.fillStyle = '#8a6a4a'; c.beginPath(); c.moveTo(104, 150); c.lineTo(116, 150); c.lineTo(190, 302); c.lineTo(30, 302); c.closePath(); c.fill();
      nib(c, '#c8ccd4', 4); sline(c, 106, 150, 52, 302); sline(c, 114, 150, 168, 302);
      nib(c, '#e8e0c0', 5); sline(c, 118, 150, 196, 302);
      c.fillStyle = '#f4f2ec'; for (i = 1; i < 6; i++) { var f = i / 6, ty = 150 + f * 152; c.fillRect(118 + f * 78 - 4, ty, 8, 4); }
      tag(c, 'south-east England', 110, 82);
    } else if (id === 'looks') {
      backdrop(c, 18, 54, 184, 248, '#d8dccc', '#c8c4b0');
      for (i = 0; i < 6; i++) rect(c, '#8a6a4a', 18 + i * 32, 210, 20, 22);
      for (i = 0; i < 3; i++) { var rx = 50 + i * 60; if (i === 2) { rect(c, '#f4f2ec', rx - 8, 186, 22, 18); rx += 0; } rect(c, '#b8bcc4', rx - 6, i === 2 ? 170 : 186, 12, 24 - (i === 2 ? -4 : 0)); rect(c, '#9aa0a8', rx - 10, i === 2 ? 166 : 182, 20, 7); }
      tag(c, '750 volts', 110, 100);
      tag(c, 'like the others', 110, 282);
    } else if (id === 'plug') {
      backdrop(c, 18, 54, 184, 248, '#c8e4f4', '#e8f2f8');
      rect(c, '#9a9488', 18, 252, 184, 50);
      c.fillStyle = '#5a6a7a'; rr(c, 164, 150, 26, 102, 4); c.fillStyle = '#5ad07a'; rr(c, 170, 160, 14, 10, 2);
      car(c, 22, 214, '#e8584a');
      nib(c, '#2a2a30', 3); c.beginPath(); c.moveTo(150, 226); c.quadraticCurveTo(160, 250, 177, 196); c.stroke();
      tag(c, 'plugged in', 110, 90);
    } else if (id === 'tailpipe') {
      backdrop(c, 18, 54, 184, 248, '#c8e4f4', '#e8f2f8');
      rect(c, '#9a9488', 18, 252, 184, 50);
      /* the back of the car, seen from behind */
      c.fillStyle = '#4aa86a'; rr(c, 46, 150, 128, 84, 14);
      c.fillStyle = '#cfe4f4'; rr(c, 60, 160, 100, 30, 6);
      c.fillStyle = '#e8584a'; rr(c, 52, 200, 18, 10, 3); rr(c, 150, 200, 18, 10, 3);
      c.fillStyle = '#f4f2ec'; rr(c, 92, 212, 36, 12, 2);
      c.fillStyle = '#2a2a30'; c.fillRect(56, 234, 20, 18); c.fillRect(144, 234, 20, 18);
      c.fillStyle = '#ffd23f'; circ(c, 36, 250, 5); c.fillStyle = '#ff5a6e'; circ(c, 190, 248, 5);
      tag(c, 'nothing comes out', 110, 90);
    } else if (id === 'charger') {
      backdrop(c, 18, 54, 184, 248, '#f4ead0', '#f8f2e4');
      /* a wall socket, a cable and the pack inside the car */
      c.fillStyle = '#f4f2ec'; rr(c, 30, 90, 50, 50, 6); c.fillStyle = INK; c.fillRect(44, 106, 5, 14); c.fillRect(61, 106, 5, 14);
      nib(c, '#2a2a30', 4); c.beginPath(); c.moveTo(55, 140); c.quadraticCurveTo(60, 200, 120, 190); c.stroke();
      nib(c, '#e8a030', 3); c.beginPath(); for (i = 0; i <= 30; i++) { var xx = 92 + i * 2.4; if (i) c.lineTo(xx, 120 + Math.sin(i * 0.6) * 8); else c.moveTo(xx, 120); } c.stroke();
      nib(c, '#3a7ad8', 3); sline(c, 120, 232, 190, 232);
      c.fillStyle = '#5a6a7a'; rr(c, 116, 176, 40, 30, 4);
      battery(c, 132, 246, 52, 26, 4);
      tag(c, 'from outside', 110, 282);
    } else if (id === 'hover') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#dceaf4');
      rect(c, '#b8b4a8', 18, 210, 184, 22); rect(c, '#9a9488', 60, 232, 26, 70); rect(c, '#9a9488', 140, 232, 26, 70);
      train(c, 24, 150, 172, 44, '#f4f4f0', true, true);
      c.fillStyle = '#3a7ad8'; c.fillRect(24, 178, 140, 5);
      c.fillStyle = '#f4f4f0'; c.fillRect(24, 186, 160, 8);
      nib(c, GOLD, 3); for (i = 0; i < 4; i++) { var ax = 50 + i * 38; sline(c, ax, 208, ax, 198); sline(c, ax - 4, 202, ax, 198); sline(c, ax + 4, 202, ax, 198); }
      tag(c, 'a small gap', 110, 90);
    } else if (id === 'air') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#dceaf4');
      rect(c, '#b8b4a8', 18, 212, 184, 22);
      train(c, 60, 150, 142, 44, '#f4f4f0', true, true);
      c.fillStyle = '#f4f4f0'; c.fillRect(60, 186, 142, 10);
      nib(c, 'rgba(255,255,255,0.95)', 3);
      for (i = 0; i < 4; i++) { var yy = 120 + i * 24; c.beginPath(); c.moveTo(22, yy); c.quadraticCurveTo(40, yy - 8, 54, yy); c.quadraticCurveTo(62, yy + 6, 56, yy + 8); c.stroke(); }
      tag(c, 'speeding along', 110, 282);
    } else if (id === 'cold') {
      backdrop(c, 18, 54, 184, 248, '#2a4a7a', '#4a6a9a');
      horseshoe(c, 110, 150, 2.1, 0);
      c.fillStyle = 'rgba(255,255,255,0.5)'; for (i = 0; i < 6; i++) ell(c, 64 + i * 18, 108 - Math.abs(i - 2.5) * 6, 8, 3);
      flake(c, 48, 230, 12, '#f4faff'); flake(c, 172, 222, 10, '#f4faff'); flake(c, 112, 250, 8, '#f4faff'); flake(c, 60, 84, 8, '#f4faff'); flake(c, 168, 80, 9, '#f4faff');
      tag(c, 'extremely cold', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#22262e';
  var IX = { ovh: 238, trd: 284, bat: 330, mag: 376 }, IY = 86;
  var WX = { ovh: 222, trd: 310, bat: 222, mag: 310 }, WY = { ovh: 140, trd: 140, bat: 206, mag: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var tt = lit ? t : 0, i;
    if (k === 'ovh') {
      backdrop(c, x, y, WW, WH, '#a8d0ec', '#dceaf4');
      nib(c, '#2a2e36', 1.4); sline(c, x, y + 10, x + WW, y + 10);
      var tx = x - 60 + ((tt * 30) % (WW + 70));
      if (!lit) tx = x + 10;
      train(c, tx, y + 32, 56, 18, '#3a7ad8', false);
      pantograph(c, tx + 28, y + 32, y + 10);
      rect(c, '#9aa0a8', x, y + 54, WW, 2);
    } else if (k === 'trd') {
      backdrop(c, x, y, WW, WH, '#d8dccc', '#c8c4b0');
      var off = lit ? (tt * 40) % 20 : 0;
      for (i = -1; i < 6; i++) rect(c, '#f4f2ec', x + i * 20 - off + 4, y + 46, 8, 8);
      rect(c, '#b8bcc4', x, y + 40, WW, 6);
      rect(c, '#5a5e66', x + WW / 2 - 2, y + 8, 4, 28); c.fillStyle = '#d8b048'; rr(c, x + WW / 2 - 10, y + 34, 20, 6, 1.5);
      if (lit) { c.fillStyle = 'rgba(255,216,74,0.6)'; for (i = 0; i < 3; i++) circ(c, x + WW / 2 - 14 - i * 8 - (tt * 30) % 8, y + 38, 1.4); }
    } else if (k === 'bat') {
      backdrop(c, x, y, WW, WH, '#f4ead0', '#f8f2e4');
      var n = lit ? Math.min(5, Math.floor((tt % 4) / 0.6)) : 2;
      battery(c, x + 16, y + 18, 48, 26, n);
    } else {
      backdrop(c, x, y, WW, WH, '#a8d0ec', '#dceaf4');
      rect(c, '#b8b4a8', x, y + 48, WW, 14);
      var lift = lit ? 4 + Math.sin(tt * 3) * 2 : 0;
      train(c, x + 4, y + 22 - lift, 76, 18, '#f4f4f0', true, true);
      c.fillStyle = '#f4f4f0'; c.fillRect(x + 4, y + 38 - lift, 70, 4);
    }
    c.restore();
  }
  var SAY = { ovh: 'a wire over the track', trd: 'an extra rail beside', bat: 'stored on board', mag: 'lifted by magnets' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-electransport', BG, 0.6, function (e2) {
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

  /* the key at the side: a little sign for each */
  function sign(c, k, x, y) {
    c.fillStyle = '#f6f0e0'; circ(c, x, y, 15);
    c.lineCap = 'round';
    if (k === 'ovh') { nib(c, INK, 2); sline(c, x - 10, y - 8, x + 10, y - 8); c.beginPath(); c.moveTo(x - 6, y + 9); c.lineTo(x + 5, y); c.lineTo(x - 2, y - 7); c.stroke(); }
    else if (k === 'trd') { nib(c, INK, 2); sline(c, x - 8, y - 9, x - 8, y + 9); sline(c, x, y - 9, x, y + 9); nib(c, INK, 3.6); sline(c, x + 8, y - 9, x + 8, y + 9); }
    else if (k === 'bat') { nib(c, INK, 2); c.strokeRect(x - 10, y - 6, 18, 12); c.fillStyle = INK; c.fillRect(x + 8, y - 3, 3, 6); c.fillRect(x - 7, y - 3, 5, 6); c.fillRect(x - 1, y - 3, 5, 6); }
    else { nib(c, INK, 3); c.beginPath(); c.arc(x, y - 1, 7, Math.PI, 0, false); c.lineTo(x + 7, y + 8); c.moveTo(x - 7, y - 1); c.lineTo(x - 7, y + 8); c.stroke(); }
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('How does it go?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.ElecTransport = GG.dr.kit('electransport', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'electransport', pre: 'qh', per: PER_DAY, order: order, qs: QS, facts: GG.ELECTRANSPORT_FACTS, next: 'nextCard',
    intro: 'Here are four ways electric trains, buses and cars get the power to go.',
    q: 'How does it go?',
    run: 'Off to find out\u2026', more: 'And a question about electric travel:',
    at: 'the electric travel board'
  });
  GG.tableBase(SET, { label: ['ELECTRIC TRAVEL', 'electric travel board'], prompt: ['Tap to look at four ways electric travel gets its power', 'Tap to look at today\u2019s electric travel cards'], spot: [289, 1180, -300, 14, true, 2], key: 'electransport', pre: 'qh', hint: 'Near here there is an electric travel board. Is each card about an overhead wire, a third rail, a battery or a maglev?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a pantograph and its wire. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#22262e'; c.fillRect(-18, -50, 36, 34);
      c.lineCap = 'round'; nib(c, '#ffd84a', 1.6); sline(c, -14, -44, 14, -44); nib(c, '#ffd84a', 2.2); c.beginPath(); c.moveTo(-6, -22); c.lineTo(5, -32); c.lineTo(-2, -42); c.stroke();
      c.fillStyle = '#ffd84a'; c.fillRect(-12, -24, 24, 4);
    }], draw: ['qh-stage', GG.dr.scene(SET, 'screen-electransport', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
