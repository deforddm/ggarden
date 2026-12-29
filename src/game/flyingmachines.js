/* Guin's Garden - v1.414: Balloon, airship, glider or helicopter?

   A flying machines board, four ways people fly: on the left of the card,
   a picture of something about one of them: the hot-air balloon (its big
   bag, the envelope, holds air warmed by a propane burner, lighter than
   the cooler air outside; on 21 November 1783, over Paris, the first
   people flew free in one; it cannot really be steered, so its pilot goes
   higher or lower to find a wind going the right way), the airship (it
   floats on a gas lighter than air, but has engines and can be steered;
   in 1852 Henri Giffard flew 27 km in one with a steam engine; blimps
   keep their shape only by the pressure of the gas inside; air bags
   inside, ballonets, are filled to go down and emptied to go up), the
   glider (no engine; towed up by a plane or a winch; it climbs in rising
   warm air, thermals; in the 1890s Otto Lilienthal flew ones he built,
   steering by swinging his body) or the helicopter (spinning rotors give
   it lift; it can hover and fly forwards, backwards and sideways; a tail
   rotor stops its body turning; its name, made up in 1861, comes from
   Greek words for spiral and wing); on the right, four little windows,
   where the card's one lights up in gold and comes to life: the balloon
   rises as warm air shimmers inside it, the airship floats along with its
   propeller turning, the glider circles up in a thermal, and the
   helicopter's rotor spins as it lifts straight up and hovers. Each day
   three cards come up, one at a time, out of twelve, and she says which
   it is. The forces boards have lift, weight, thrust and drag, but none
   on these flying machines.
   Checked (December 2026):
   - Wikipedia, Hot air balloon: a lighter-than-air aircraft; a bag, the
     envelope, holds heated air, less dense than the colder air outside; a
     wicker basket or gondola carries the passengers and a burner, usually
     fed with liquid propane from tanks; the first untethered crewed flight
     was in Paris on 21 November 1783, by Pilatre de Rozier and the Marquis
     d'Arlandes, in a Montgolfier brothers' balloon; precise steering is not
     possible, but pilots go up or down to catch winds going other ways; the
     first successful human-carrying flight technology; Vijaypat Singhania
     flew one to 21,027 m on 26 November 2005.
   - Wikipedia, Airship: a lighter-than-air aircraft that flies under its
     own power, steered with fins and rudders; helium has been the usual gas
     since the 1960s; ballonets, air bags inside, are filled to lower lift
     and emptied to raise it; non-rigid airships, blimps, keep their shape
     by the pressure of the gas inside; in 1852 Henri Giffard flew 27 km in
     a steam-powered airship, the first engine-powered flight by a person;
     used today for advertising, tourism, camera platforms and surveys.
   - Wikipedia, Glider (sailplane): an aircraft with no engine; launched by
     aerotow, a powered plane pulling it on a rope, or by a winch; it climbs
     in thermals and other rising air and can stay up for hours; long, thin
     wings; open-class sailplanes reach glide ratios of about 60:1; they can
     fly hundreds or even thousands of kilometres in a day; in the 1890s
     Otto Lilienthal built gliders steered by weight shift; sailplane is
     the usual word in North America.
   - Wikipedia, Helicopter: lift and thrust from spinning rotors; it can
     take off and land straight up and down, hover, and fly forwards,
     backwards and sideways; a tail rotor stops the body from spinning; the
     name was made up in 1861 by Gustave de Ponton d'Amecourt, from the Greek
     for spiral and wing; Leonardo da Vinci drew an aerial screw in the early
     1480s; Igor Sikorsky's VS-300 of 1939 was the first practical single
     lifting-rotor design; used as air ambulances that reach places ground
     vehicles cannot.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.flyingmachines = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,44,64,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10275;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'bal', name: 'Hot-air balloon', short: 'Balloon', secret: 'A basket underneath' },
    { id: 'air', name: 'Airship', short: 'Airship', secret: 'Filled with helium' },
    { id: 'gli', name: 'Glider', short: 'Glider', secret: 'Long, thin wings' },
    { id: 'hel', name: 'Helicopter', short: 'Helicopter', secret: 'Lifts straight up' }
  ];
  var CARDS = [
    { id: 'first83', k: 'bal', name: 'First people to fly', ask: 'On 21 November 1783, two men rode in one over Paris, the first time people flew without being tied to the ground.',
      says: 'Hot-air balloon! It was made by the Montgolfier brothers.' },
    { id: 'envelope', k: 'bal', name: 'Called an envelope', ask: 'Its big cloth bag is called the envelope, and the air inside it is warmed by a burner.',
      says: 'Hot-air balloon! Warm air is lighter than the cooler air around it, so up it goes.' },
    { id: 'wind', k: 'bal', name: 'Goes with the wind', ask: 'It cannot really be steered, so its pilot goes higher or lower to find a wind going the right way.',
      says: 'Hot-air balloon! Winds can blow different ways at different heights.' },
    { id: 'steam', k: 'air', name: 'A steam engine', ask: 'In 1852, Henri Giffard flew 27 km in one with a steam engine, the first time a person flew with an engine.',
      says: 'Airship! It floats like a balloon, but its engines push it along.' },
    { id: 'blimp', k: 'air', name: 'Called a blimp', ask: 'The soft kind keeps its shape only by the push of the gas inside it, and is called a blimp.',
      says: 'Airship! Other kinds have a stiff frame inside, with bags of gas in it.' },
    { id: 'bags', k: 'air', name: 'Air bags inside', ask: 'Air bags inside it, called ballonets, are pumped full to go down and let out to go up.',
      says: 'Airship! Fins and a rudder on its tail let the pilot steer it.' },
    { id: 'towed', k: 'gli', name: 'Towed up on a rope', ask: 'It has no engine at all, so a plane pulls it into the sky on a long rope, or a winch pulls it up.',
      says: 'Glider! Once it lets go of the rope, it flies on its own.' },
    { id: 'thermal', k: 'gli', name: 'Circling in thermals', ask: 'It climbs by circling in thermals, columns of rising warm air, and can stay up for hours.',
      says: 'Glider! On a good day, it can fly hundreds of kilometres.' },
    { id: 'swing', k: 'gli', name: 'Steered by swinging', ask: 'In the 1890s, Otto Lilienthal flew ones he had built himself, steering by swinging his body.',
      says: 'Glider! Later ones are steered with moving parts on their wings and tail.' },
    { id: 'hover', k: 'hel', name: 'Flies backwards', ask: 'It can hover in one spot, and fly forwards, backwards and sideways.',
      says: 'Helicopter! Its spinning rotor gives it lift.' },
    { id: 'tail', k: 'hel', name: 'A rotor on its tail', ask: 'A small rotor spinning on its tail stops its body from turning round and round.',
      says: 'Helicopter! Without it, the big rotor would make the body spin the other way.' },
    { id: 'spiral', k: 'hel', name: 'Spiral and wing', ask: 'Its name was made up in 1861, from Greek words meaning spiral and wing.',
      says: 'Helicopter! Its rotor blades are like long thin wings going round.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'cityq', q: 'In which city did people first fly free, in 1783?',
      opts: ['Paris', 'London', 'Rome'], right: 0,
      why: 'On 21 November 1783, two men flew in a hot-air balloon over Paris.' },
    { id: 'riseq', q: 'Why does a hot-air balloon go up?',
      opts: ['Warm air is lighter than cool air', 'Its basket is filled with feathers', 'The wind blows it upwards'], right: 0,
      why: 'Warm air is less dense than cooler air, so a bag full of it rises.' },
    { id: 'gasq', q: 'Which gas fills most airships today?',
      opts: ['Helium', 'Oxygen', 'Steam'], right: 0,
      why: 'Since the 1960s, most airships have been filled with helium.' },
    { id: 'steerq', q: 'What does an airship have that a hot-air balloon does not?',
      opts: ['Engines and a rudder to steer', 'A wicker basket for people', 'Room for people to ride'], right: 0,
      why: 'An airship flies under its own power, and fins and a rudder let it be steered.' },
    { id: 'climbq', q: 'How does a glider climb higher?',
      opts: ['In rising warm air', 'By flapping its wings', 'With a small engine'], right: 0,
      why: 'A glider climbs in thermals and other rising air.' },
    { id: 'nameq', q: 'What is a glider often called in North America?',
      opts: ['A sailplane', 'A paper plane', 'A kite'], right: 0,
      why: 'In North America, gliders are often called sailplanes.' },
    { id: 'hoverq', q: 'Which of these can a helicopter do?',
      opts: ['Hover in one spot', 'Float on helium', 'Fly into space'], right: 0,
      why: 'A helicopter can hover, and fly forwards, backwards and sideways.' },
    { id: 'screwq', q: 'Who drew an aerial screw, a bit like a helicopter, in the 1480s?',
      opts: ['Leonardo da Vinci', 'Isaac Newton', 'William Shakespeare'], right: 0,
      why: 'In the early 1480s, Leonardo da Vinci sketched an aerial screw for flying straight up.' }
  ];
  GG.FLYINGMACHINES_FACTS = [
    'The burner of a hot-air balloon runs on propane, kept in tanks.',
    'The basket of a hot-air balloon is often made of wicker.',
    'In 2005, Vijaypat Singhania flew a hot-air balloon to a record 21,027 metres high.',
    'Since the 1960s, most airships have been filled with helium.',
    'An airship with a stiff frame inside is called a rigid airship.',
    'Today airships are used for advertising, tours, filming from the air and surveys.',
    'A glider can be launched by a powered plane pulling it on a rope, which is called an aerotow.',
    'Gliders can fly hundreds or even thousands of kilometres in a day when the weather is right.',
    'The best gliders go about 60 metres forward for every metre they sink.',
    'Igor Sikorsky\u2019s VS-300 of 1939 was the first practical helicopter with one lifting rotor.',
    'Helicopters can take off and land going straight up and down.',
    'Air ambulance helicopters can reach places that ground vehicles cannot.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#8ec8f0', SKY1 = '#d4ecfa', GRASS = '#7cbf5a', GRASSD = '#5a9a42', WICKER = '#b4874a', WICKERD = '#8a6232',
    SILVER = '#d4d8e0', SILVERD = '#8a909c', RED = '#d84a4a', WHITE = '#f6f6f2';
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
  function cloud(c, x, y, s) { c.fillStyle = 'rgba(255,255,255,0.9)'; ell(c, x, y, 16 * s, 7 * s); ell(c, x - 9 * s, y + 2 * s, 9 * s, 5 * s); ell(c, x + 10 * s, y + 1 * s, 10 * s, 6 * s); ell(c, x + 2 * s, y - 4 * s, 9 * s, 6 * s); }
  function ground(c, x, y, w, h) { c.fillStyle = GRASS; c.fillRect(x, y, w, h); c.fillStyle = GRASSD; c.fillRect(x, y, w, 3); }
  /* an arrow along a straight line, with a little head */
  function arrow(c, x0, y0, x1, y1, col, wd) {
    nib(c, col, wd || 3); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0), L = 7 + (wd || 3);
    c.fillStyle = col; poly(c, [[x1 + Math.cos(a) * 3, y1 + Math.sin(a) * 3], [x1 - Math.cos(a - 0.5) * L, y1 - Math.sin(a - 0.5) * L], [x1 - Math.cos(a + 0.5) * L, y1 - Math.sin(a + 0.5) * L]]); c.fill();
  }
  /* a hot-air balloon with its top at (x, y), s big: a round envelope in stripes, ropes and a wicker basket */
  function balloon(c, x, y, s, cols) {
    cols = cols || ['#e84a4a', '#ffd84a'];
    var cy = y + 26 * s, r = 26 * s;
    c.save(); c.beginPath(); c.arc(x, cy, r, Math.PI * 0.82, Math.PI * 2.18); c.lineTo(x + 7 * s, cy + 40 * s); c.lineTo(x - 7 * s, cy + 40 * s); c.closePath(); c.clip();
    for (var i = -3; i <= 3; i++) { c.fillStyle = cols[(i + 4) % cols.length]; c.fillRect(x + i * 8 * s - 4 * s, y - 2, 8 * s, 70 * s); }
    c.restore();
    nib(c, 'rgba(0,0,0,0.25)', 1 * s); c.beginPath(); c.arc(x, cy, r, Math.PI * 0.82, Math.PI * 2.18); c.lineTo(x + 7 * s, cy + 40 * s); c.lineTo(x - 7 * s, cy + 40 * s); c.closePath(); c.stroke();
    nib(c, '#6a5032', 1 * s); sline(c, x - 7 * s, cy + 40 * s, x - 6 * s, cy + 47 * s); sline(c, x + 7 * s, cy + 40 * s, x + 6 * s, cy + 47 * s);
    c.fillStyle = WICKER; c.fillRect(x - 7 * s, cy + 47 * s, 14 * s, 9 * s);
    nib(c, WICKERD, 0.8 * s); for (var j = 1; j < 3; j++) sline(c, x - 7 * s, cy + (47 + j * 3) * s, x + 7 * s, cy + (47 + j * 3) * s);
  }
  /* an airship centred at (x, y), s big, facing right: a long grey-white body, fins, a cabin and a propeller (turned by a) */
  function airship(c, x, y, s, a) {
    c.fillStyle = SILVERD; poly(c, [[x - 40 * s, y], [x - 50 * s, y - 13 * s], [x - 44 * s, y - 13 * s], [x - 32 * s, y - 3 * s]]); c.fill();
    poly(c, [[x - 40 * s, y], [x - 50 * s, y + 13 * s], [x - 44 * s, y + 13 * s], [x - 32 * s, y + 3 * s]]); c.fill();
    c.fillStyle = SILVER; ell(c, x, y, 44 * s, 13 * s);
    c.fillStyle = '#eef0f4'; ell(c, x + 4 * s, y - 4 * s, 34 * s, 5 * s);
    c.fillStyle = '#5a6272'; c.fillRect(x - 8 * s, y + 12 * s, 18 * s, 6 * s);
    c.fillStyle = '#bfe0f4'; for (var i = 0; i < 3; i++) c.fillRect(x - 6 * s + i * 5.5 * s, y + 13.5 * s, 3.5 * s, 2.5 * s);
    nib(c, '#5a6272', 1.2 * s); sline(c, x - 8 * s, y + 15 * s, x - 13 * s, y + 15 * s);
    var k = Math.abs(Math.cos(a || 0));
    c.fillStyle = '#4a4e58'; c.fillRect(x - 14.5 * s, y + 15 * s - 6 * s * k, 1.6 * s, 12 * s * k + 0.5);
  }
  /* a glider centred at (x, y), s big, seen from above and a little behind, banked by a: long thin wings, a slim body and a tail */
  function glider(c, x, y, s, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = WHITE; poly(c, [[-46 * s, -1.5 * s], [46 * s, -1.5 * s], [46 * s, 1.5 * s], [-46 * s, 1.5 * s]]); c.fill();
    c.fillStyle = RED; c.fillRect(-46 * s, -1.5 * s, 4 * s, 3 * s); c.fillRect(42 * s, -1.5 * s, 4 * s, 3 * s);
    c.fillStyle = WHITE; ell(c, 0, 3 * s, 3.2 * s, 9 * s);
    c.fillStyle = '#8ec8f0'; ell(c, 0, -2 * s, 2.2 * s, 3.6 * s);
    c.fillStyle = WHITE; c.fillRect(-1 * s, 10 * s, 2 * s, 14 * s); c.fillRect(-10 * s, 22 * s, 20 * s, 2.2 * s);
    nib(c, 'rgba(0,0,0,0.2)', 0.8 * s); c.strokeRect(-46 * s, -1.5 * s, 92 * s, 3 * s);
    c.restore();
  }
  /* a glider side on, at (x, y), s big, nose to the right */
  function gliderSide(c, x, y, s) {
    c.fillStyle = WHITE; poly(c, [[x + 22 * s, y], [x + 14 * s, y - 4 * s], [x - 20 * s, y - 2 * s], [x - 24 * s, y - 12 * s], [x - 28 * s, y - 12 * s], [x - 26 * s, y + 1 * s], [x + 14 * s, y + 3 * s]]); c.fill();
    c.fillStyle = '#8ec8f0'; ell(c, x + 13 * s, y - 3 * s, 5 * s, 2.4 * s, -0.15);
    c.fillStyle = '#e8eaee'; poly(c, [[x - 2 * s, y - 2 * s], [x + 4 * s, y - 2 * s], [x + 2 * s, y + 1 * s], [x - 4 * s, y + 1 * s]]); c.fill();
    nib(c, 'rgba(0,0,0,0.25)', 0.8 * s); sline(c, x - 36 * s, y - 1 * s, x + 30 * s, y - 3 * s);
    c.fillStyle = RED; c.fillRect(x - 28 * s, y - 12 * s, 4 * s, 3 * s);
  }
  /* a little plane side on, at (x, y), s big, nose to the right, with its propeller turned by a */
  function towplane(c, x, y, s, a) {
    c.fillStyle = '#3a6ad8'; poly(c, [[x + 16 * s, y - 2 * s], [x + 10 * s, y - 6 * s], [x - 14 * s, y - 4 * s], [x - 18 * s, y - 11 * s], [x - 21 * s, y - 11 * s], [x - 20 * s, y + 2 * s], [x + 14 * s, y + 3 * s]]); c.fill();
    c.fillStyle = '#bfe0f4'; c.fillRect(x + 2 * s, y - 5 * s, 6 * s, 3 * s);
    c.fillStyle = '#2a4aa0'; c.fillRect(x - 6 * s, y - 1 * s, 16 * s, 2.4 * s);
    var k = Math.abs(Math.cos(a || 0));
    c.fillStyle = '#4a4e58'; c.fillRect(x + 16 * s, y - 6 * s * k, 1.6 * s, 12 * s * k + 0.5);
  }
  /* a helicopter centred at (x, y), s big, facing right; its main rotor turned by a, its tail rotor by a too */
  function heli(c, x, y, s, a, tailHi) {
    a = a || 0;
    c.fillStyle = '#e8b832'; c.fillRect(x - 32 * s, y - 3 * s, 24 * s, 4 * s);
    c.fillStyle = '#e8b832'; poly(c, [[x - 34 * s, y - 2 * s], [x - 30 * s, y - 12 * s], [x - 27 * s, y - 12 * s], [x - 28 * s, y - 1 * s]]); c.fill();
    c.fillStyle = '#e8b832'; ell(c, x, y, 13 * s, 10 * s);
    c.fillStyle = '#bfe0f4'; c.beginPath(); c.ellipse(x + 3 * s, y - 1 * s, 9 * s, 7.5 * s, 0, -Math.PI * 0.5, Math.PI * 0.35); c.lineTo(x + 3 * s, y - 1 * s); c.closePath(); c.fill();
    nib(c, '#4a4e58', 1.4 * s); sline(c, x - 8 * s, y + 13 * s, x + 10 * s, y + 13 * s); sline(c, x - 4 * s, y + 9 * s, x - 5 * s, y + 13 * s); sline(c, x + 5 * s, y + 9 * s, x + 6 * s, y + 13 * s);
    c.fillStyle = '#4a4e58'; c.fillRect(x - 1 * s, y - 14 * s, 2 * s, 5 * s);
    /* the main rotor, seen side on: its two blades shorten and lengthen as it turns */
    var k = Math.cos(a), L = 30 * s;
    nib(c, '#3a3e48', 2 * s); sline(c, x - L * Math.abs(k), y - 14 * s, x + L * Math.abs(k), y - 14 * s);
    nib(c, 'rgba(58,62,72,0.25)', 2 * s); sline(c, x - L, y - 14 * s, x + L, y - 14 * s);
    /* the tail rotor, seen face on: a little turning cross */
    /* the tail rotor, seen face on: a pale disc where it spins, with one blade showing */
    var tx = x - 31 * s, ty = y - 11 * s, tr = 6 * s;
    c.fillStyle = tailHi ? 'rgba(255,216,74,0.55)' : 'rgba(58,62,72,0.18)'; circ(c, tx, ty, tr);
    nib(c, '#3a3e48', 1.4 * s); sline(c, tx - Math.cos(a * 1.7) * tr, ty - Math.sin(a * 1.7) * tr, tx + Math.cos(a * 1.7) * tr, ty + Math.sin(a * 1.7) * tr);
    c.fillStyle = '#3a3e48'; circ(c, tx, ty, 1.2 * s);
  }
  /* a wavy line of warm air going up, from (x, y), h tall, wobbled by t */
  function warm(c, x, y, h, t, col) {
    nib(c, col || 'rgba(255,170,90,0.75)', 2); c.beginPath();
    for (var i = 0; i <= 10; i++) { var yy = y - h * i / 10, xx = x + Math.sin(i * 0.9 + (t || 0) * 3) * 3; if (i) c.lineTo(xx, yy); else c.moveTo(xx, yy); }
    c.stroke();
  }
  /* a man hanging under a bird-like glider of cloth and willow, as in the 1890s, at (x, y), s big */
  function batwing(c, x, y, s) {
    c.fillStyle = '#f0e6cc'; poly(c, [[x, y - 2 * s], [x - 34 * s, y - 10 * s], [x - 40 * s, y - 2 * s], [x - 30 * s, y + 2 * s], [x - 20 * s, y], [x - 10 * s, y + 3 * s], [x, y + 2 * s], [x + 10 * s, y + 3 * s], [x + 20 * s, y], [x + 30 * s, y + 2 * s], [x + 40 * s, y - 2 * s], [x + 34 * s, y - 10 * s]]); c.fill();
    nib(c, '#8a6232', 0.9 * s); for (var i = -3; i <= 3; i++) sline(c, x, y - 2 * s, x + i * 11 * s, y + (Math.abs(i) === 3 ? -6 : 1) * s);
    c.fillStyle = '#f0e6cc'; poly(c, [[x - 2 * s, y + 2 * s], [x + 2 * s, y + 2 * s], [x + 1 * s, y + 18 * s], [x - 1 * s, y + 18 * s]]); c.fill();
    poly(c, [[x - 7 * s, y + 18 * s], [x + 7 * s, y + 18 * s], [x, y + 13 * s]]); c.fill();
    /* the man, holding on underneath */
    c.fillStyle = '#4a3a2a'; c.fillRect(x - 2.4 * s, y + 3 * s, 4.8 * s, 9 * s);
    c.fillStyle = '#d8a07a'; circ(c, x, y + 1 * s, 2.6 * s);
    nib(c, '#3a3a4a', 1.6 * s); sline(c, x - 1 * s, y + 12 * s, x - 3 * s, y + 20 * s); sline(c, x + 1 * s, y + 12 * s, x + 4 * s, y + 19 * s);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'first83') {
      sky(c, 18, 54, 184, 248); cloud(c, 160, 110, 1);
      /* the rooftops of a city far below */
      c.fillStyle = '#9aa8b8'; for (var i = 0; i < 9; i++) { var bx = 18 + i * 22, bh = 20 + (i * 7) % 18; c.fillRect(bx, 300 - bh, 20, bh); poly(c, [[bx, 300 - bh], [bx + 10, 290 - bh], [bx + 20, 300 - bh]]); c.fill(); }
      c.fillStyle = '#6a7888'; for (var j = 0; j < 9; j++) { var wx2 = 22 + j * 22; c.fillRect(wx2, 296 - (20 + (j * 7) % 18) + 6, 4, 4); c.fillRect(wx2 + 8, 296 - (20 + (j * 7) % 18) + 6, 4, 4); }
      balloon(c, 104, 96, 1.7, ['#2a4aa0', '#3a5ab8']);
      /* gold decorations round its middle */
      c.save(); c.beginPath(); c.arc(104, 140, 44, Math.PI * 0.82, Math.PI * 2.18); c.lineTo(116, 208); c.lineTo(92, 208); c.closePath(); c.clip();
      c.fillStyle = GOLD; c.fillRect(40, 150, 130, 6); c.fillRect(40, 116, 130, 3); c.restore();
      box(c, '1783', 56, 88, 70);
      tag(c, 'first people to fly', 110, 282);
    } else if (id === 'envelope') {
      sky(c, 18, 54, 184, 248);
      balloon(c, 110, 74, 2.5);
      /* warm air rising inside it */
      warm(c, 96, 196, 70, 0); warm(c, 110, 200, 80, 0.7); warm(c, 124, 196, 70, 1.4);
      arrow(c, 110, 150, 110, 112, 'rgba(255,255,255,0.9)', 3);
      tag(c, 'called an envelope', 110, 282);
    } else if (id === 'wind') {
      sky(c, 18, 54, 184, 248); ground(c, 18, 262, 184, 40);
      /* two winds blowing different ways at two heights */
      arrow(c, 40, 96, 120, 96, '#ffffff', 3); arrow(c, 40, 110, 104, 110, '#ffffff', 3);
      arrow(c, 180, 196, 100, 196, '#ffffff', 3); arrow(c, 180, 210, 116, 210, '#ffffff', 3);
      balloon(c, 150, 70, 1.2, ['#e8902a', '#ffd84a']);
      nib(c, 'rgba(255,255,255,0.8)', 2); c.setLineDash([4, 5]); sline(c, 150, 148, 70, 180); c.setLineDash([]);
      balloon(c, 66, 168, 0.9, ['#e8902a', '#ffd84a']);
      tag(c, 'goes with the wind', 110, 282);
    } else if (id === 'steam') {
      sky(c, 18, 54, 184, 248); ground(c, 18, 262, 184, 40);
      /* a long pointed airship of the 1850s, with a little steam engine hanging under it */
      c.fillStyle = '#e8dcc0'; c.beginPath(); c.moveTo(24, 150); c.quadraticCurveTo(110, 118, 196, 150); c.quadraticCurveTo(110, 182, 24, 150); c.fill();
      nib(c, '#8a7a5a', 1); c.beginPath(); c.moveTo(24, 150); c.quadraticCurveTo(110, 118, 196, 150); c.quadraticCurveTo(110, 182, 24, 150); c.stroke();
      nib(c, '#6a5032', 1); [70, 100, 130, 160].forEach(function (rx) { sline(c, rx, 164, 100 + (rx - 115) * 0.4, 196); });
      nib(c, '#6a5032', 2); sline(c, 70, 196, 150, 196);
      c.fillStyle = '#5a4a3a'; c.fillRect(96, 186, 14, 12);
      /* its chimney points down, and the steam puffs out below */
      nib(c, '#5a4a3a', 3); sline(c, 103, 198, 96, 208);
      c.fillStyle = 'rgba(255,255,255,0.9)'; circ(c, 92, 213, 5); circ(c, 84, 220, 6); circ(c, 74, 226, 5);
      c.fillStyle = '#4a4e58'; c.fillRect(152, 186, 2, 18);
      c.fillStyle = '#8a7a5a'; poly(c, [[60, 196], [52, 186], [52, 206]]); c.fill();
      box(c, '1852', 60, 86, 70); box(c, '27 km', 158, 86, 76);
      tag(c, 'a steam engine', 110, 282);
    } else if (id === 'blimp') {
      sky(c, 18, 54, 184, 248); cloud(c, 60, 100, 1.1);
      airship(c, 116, 170, 1.7, 0.4);
      /* the gas inside pushing out on every side */
      [[0, -1], [0, 1], [1, 0], [-1, 0], [0.7, -0.7], [-0.7, -0.7]].forEach(function (d) { arrow(c, 116 + d[0] * 18, 168 + d[1] * 5, 116 + d[0] * 52, 168 + d[1] * 15, 'rgba(58,106,216,0.85)', 2.5); });
      tag(c, 'called a blimp', 110, 282);
    } else if (id === 'bags') {
      sky(c, 18, 54, 184, 248);
      /* an airship cut open along its side to show two air bags inside */
      airship(c, 116, 150, 1.6, 1.1);
      /* a window cut in its side, showing the gas and, along the bottom, two air bags */
      c.save(); c.beginPath(); c.ellipse(116, 150, 60, 16, 0, 0, TAU); c.clip();
      c.fillStyle = '#e6f0f8'; c.fillRect(52, 132, 130, 36);
      c.fillStyle = '#7ab8e8'; GG.roundRect(c, 66, 152, 40, 12, 5); c.fill(); GG.roundRect(c, 126, 152, 40, 12, 5); c.fill();
      nib(c, '#3a6ad8', 1.4); GG.roundRect(c, 66, 152, 40, 12, 5); c.stroke(); GG.roundRect(c, 126, 152, 40, 12, 5); c.stroke();
      c.restore();
      nib(c, '#8a909c', 1.4); c.setLineDash([4, 3]); c.beginPath(); c.ellipse(116, 150, 60, 16, 0, 0, TAU); c.stroke(); c.setLineDash([]);
      /* air pumped in from below */
      arrow(c, 86, 214, 86, 172, '#ffffff', 2.5); arrow(c, 146, 214, 146, 172, '#ffffff', 2.5);
      tag(c, 'air bags inside', 110, 282);
    } else if (id === 'towed') {
      sky(c, 18, 54, 184, 248); cloud(c, 150, 90, 0.9); ground(c, 18, 270, 184, 32);
      towplane(c, 160, 120, 1.6, 0.8);
      nib(c, '#ffffff', 1.4); c.beginPath(); c.moveTo(126, 122); c.quadraticCurveTo(100, 150, 78, 178); c.stroke();
      gliderSide(c, 60, 186, 1.4);
      tag(c, 'towed up on a rope', 110, 282);
    } else if (id === 'thermal') {
      sky(c, 18, 54, 184, 248); ground(c, 18, 262, 184, 40);
      c.fillStyle = '#c8a050'; c.fillRect(70, 262, 80, 40);
      c.fillStyle = '#ffe98a'; circ(c, 40, 80, 14);
      /* warm air rising off the sunny field, and the glider's path circling up in it */
      warm(c, 90, 258, 120, 0.2); warm(c, 110, 260, 140, 0.9); warm(c, 130, 258, 120, 1.6);
      nib(c, 'rgba(255,255,255,0.8)', 2); c.setLineDash([4, 5]);
      c.beginPath(); for (var k = 0; k <= 60; k++) { var a = k * 0.33, px = 110 + Math.cos(a) * 40, py = 230 - k * 1.6 + Math.sin(a) * 9; if (k) c.lineTo(px, py); else c.moveTo(px, py); } c.stroke(); c.setLineDash([]);
      glider(c, 128, 126, 0.95, -0.25);
      tag(c, 'circling in thermals', 110, 282);
    } else if (id === 'swing') {
      sky(c, 18, 54, 184, 248);
      /* a grassy hill, and a man of the 1890s hanging under his glider */
      c.fillStyle = GRASS; c.beginPath(); c.moveTo(18, 302); c.lineTo(18, 200); c.quadraticCurveTo(60, 190, 110, 250); c.quadraticCurveTo(150, 290, 202, 296); c.lineTo(202, 302); c.fill();
      batwing(c, 130, 150, 1.8);
      arrow(c, 120, 200, 104, 200, '#ffffff', 2.5); arrow(c, 140, 200, 156, 200, '#ffffff', 2.5);
      box(c, '1890s', 60, 86, 80);
      tag(c, 'steered by swinging', 110, 282);
    } else if (id === 'hover') {
      sky(c, 18, 54, 184, 248); ground(c, 18, 262, 184, 40);
      heli(c, 110, 166, 1.8, 0.3);
      arrow(c, 160, 166, 192, 166, '#ffffff', 3); arrow(c, 60, 166, 28, 166, '#ffffff', 3);
      arrow(c, 110, 210, 110, 244, '#ffffff', 3); arrow(c, 110, 122, 110, 88, '#ffffff', 3);
      tag(c, 'flies backwards', 110, 282);
    } else if (id === 'tail') {
      sky(c, 18, 54, 184, 248); cloud(c, 160, 90, 0.9);
      heli(c, 134, 170, 2.2, 0.5, true);
      /* the turn the big rotor would give the body, and the tail rotor's push against it */
      nib(c, 'rgba(255,255,255,0.9)', 2.5); c.beginPath(); c.arc(134, 172, 30, Math.PI * 0.2, Math.PI * 0.8); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.9)'; poly(c, [[110, 196], [104, 186], [118, 188]]); c.fill();
      arrow(c, 64, 112, 64, 86, GOLD, 3);
      tag(c, 'a rotor on its tail', 110, 282);
    } else if (id === 'spiral') {
      backdrop(c, 18, 54, 184, 248, '#f4ecd8', '#e4d8bc');
      /* a spiral and a wing, side by side, the two words its name was made from */
      nib(c, '#3a6ad8', 4); c.beginPath(); for (var q = 0; q <= 60; q++) { var r = 3 + q * 0.62, ang = q * 0.36; var sx = 66 + Math.cos(ang) * r, sy = 170 + Math.sin(ang) * r; if (q) c.lineTo(sx, sy); else c.moveTo(sx, sy); } c.stroke();
      words(c, '+', 110, 170, 30, INK);
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(130, 186); c.quadraticCurveTo(150, 138, 196, 140); c.quadraticCurveTo(170, 160, 168, 186); c.closePath(); c.fill();
      nib(c, '#b4a078', 1.4); c.beginPath(); c.moveTo(130, 186); c.quadraticCurveTo(150, 138, 196, 140); c.quadraticCurveTo(170, 160, 168, 186); c.closePath(); c.stroke();
      for (var f = 0; f < 4; f++) sline(c, 140 + f * 8, 184, 150 + f * 11, 152 - f * 2);
      box(c, '1861', 110, 90, 70);
      tag(c, 'spiral and wing', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#24384a';
  var IX = { bal: 238, air: 284, gli: 330, hel: 376 }, IY = 86;
  var WX = { bal: 222, air: 310, gli: 222, hel: 310 }, WY = { bal: 140, air: 140, gli: 206, hel: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* how high the balloon has risen, f of the way through its go: up, then a pause at the top */
  function rise(f) { f = clamp(+f || 0, 0, 1); return ease(clamp(f / 0.8, 0, 1)); }
  /* where the glider is on its climb, t seconds in: round and round, a little higher each time */
  function circling(t) { var a = (+t || 0) * 1.6; if (!isFinite(a)) a = 0; return { a: a, up: (((+t || 0) % 4) + 4) % 4 / 4 }; }
  /* the helicopter's height: up off the ground, then hovering */
  function lift(f) { f = clamp(+f || 0, 0, 1); return ease(clamp((f - 0.1) / 0.5, 0, 1)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, tt = lit ? (+t || 0) : 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    sky(c, x, y, WW, WH);
    if (k === 'bal') {
      ground(c, x, y + WH - 8, WW, 8);
      var up = lit ? rise(f) : 0.5;
      cloud(c, x + 66, y + 14, 0.45);
      warm(c, x + 42, y + 34 - up * 18, 8, tt, 'rgba(255,170,90,0.9)');
      balloon(c, x + 42, y + 20 - up * 18, 0.42);
    } else if (k === 'air') {
      cloud(c, x + 20, y + 16, 0.5);
      var ax = lit ? 44 + Math.sin(tt * 0.6) * 8 : 44, ay = lit ? Math.sin(tt * 1.1) * 2 : 0;
      airship(c, x + ax, y + 32 + ay, 0.62, tt * 14);
    } else if (k === 'gli') {
      ground(c, x, y + WH - 6, WW, 6);
      if (lit) { warm(c, x + 36, y + WH - 6, 40, tt); warm(c, x + 48, y + WH - 6, 46, tt + 0.6); }
      var C = lit ? circling(tt) : { a: 0.6, up: 0.5 };
      glider(c, x + 42 + Math.cos(C.a) * 22, y + 44 - C.up * 22 + Math.sin(C.a) * 5, 0.42, Math.cos(C.a) * 0.3);
    } else {
      ground(c, x, y + WH - 10, WW, 10);
      var h = lit ? lift(f) : 0;
      heli(c, x + 44, y + WH - 21 - h * 22, 0.62, tt * 20);
    }
    c.restore();
  }
  var SAY = { bal: 'up with warm air', air: 'floating along', gli: 'circling in a thermal', hel: 'hovering in place' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-flyingmachines', BG, 0.6, function (e2) {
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
    sky(c, x - 15, y - 15, 30, 30);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'bal') balloon(c, x, y - 12, 0.3);
    else if (k === 'air') airship(c, x + 3, y - 1, 0.28, 0.5);
    else if (k === 'gli') glider(c, x, y - 1, 0.3, -0.2);
    else heli(c, x + 3, y + 2, 0.42, 0.6);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which flyer is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.FlyingMachines = GG.dr.kit('flyingmachines', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.rise = rise; SET.circling = circling; SET.lift = lift;
  GG.pickTable(SET, {
    key: 'flyingmachines', pre: 'vv', per: PER_DAY, order: order, qs: QS, facts: GG.FLYINGMACHINES_FACTS, next: 'nextCard',
    intro: 'Hot-air balloons, airships, gliders and helicopters are four ways people fly, each in its own way.',
    q: 'Which flyer is it?',
    run: 'Off to find out\u2026', more: 'And a question about flying machines:',
    at: 'the flying machines board'
  });
  GG.tableBase(SET, { label: ['FLYING MACHINES', 'flying machines board'], prompt: ['Tap to look at flying machines', 'Tap to look at today\u2019s flying cards'], spot: [341, 300, -1180, 14, true, 2], key: 'flyingmachines', pre: 'vv', hint: 'Near here there is a flying machines board. Is each card about a hot-air balloon, an airship, a glider or a helicopter?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a balloon on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      sky(c, -15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      balloon(c, 0, -46, 0.4);
    }], draw: ['vv-stage', GG.dr.scene(SET, 'screen-flyingmachines', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
