/* Guin's Garden - v1.143: Which force is it?

   A table with a force finder: a little board with a picture on it. Each
   day three pictures show, one at a time, each with something moving,
   falling or slowing down: an apple dropping, a ball thrown high, rain, a
   parachute, a bike ride, two pieces of paper, a swimmer, a sailing boat,
   running in a pool, bike brakes, rubbing hands and an icy path. She says
   which force is at work (gravity, friction, air resistance or water
   resistance), then watches it play, with the force drawn as an arrow and
   the way the thing moves drawn as a dashed one.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Introduction to gravity": gravity
     is an invisible pulling force that makes unsupported objects fall
     towards Earth; unsupported means not held up by anything; according to
     stories, a falling apple helped Isaac Newton understand gravity; all
     objects have gravitational pull; big objects have a stronger
     gravitational pull than small objects.
   - Oak, "Friction: plan": friction is the force between two surfaces that
     are moving, or trying to move, across each other; it always acts in
     the opposite direction to the movement of an object; a common
     misconception is that friction is always unhelpful (it is used for
     braking and turning); an object has more friction on a rough surface
     than on a smooth one.
   - Oak, "What are contact forces?": friction causes heat.
   - Oak, "Air resistance: do and review": air resistance is a type of
     frictional force between the air and the surface of a moving object;
     it slows moving objects down; a greater surface area increases air
     resistance; a misconception is that it only works vertically;
     engineers want as much air resistance as possible for an aeroplane
     landing and as little as possible for one taking off; aeroplanes are
     long and thin to minimise air resistance.
   - Oak, "Water resistance: do and review": water resistance is a type of
     friction force between water and the surface of an object; a greater
     surface area increases it; a submarine moving through the sea has
     water resistance, a flying helicopter air resistance and car tyres on
     a road friction; air and water resistance are both types of friction
     that act in the opposite direction; runners sometimes train with
     parachutes to increase air resistance so they have to work harder.
   - Wellcome Explorify, "Forces: tackle the tricky bits": unsupported
     objects fall towards the centre of the Earth, pulled down by gravity;
     the Moon's weaker pull is why astronauts walking on the Moon could
     jump higher than on Earth; on an icy path there is less grip and our
     feet slip; smooth surfaces tend to have less friction than rough ones;
     air resistance and water resistance act in the opposite direction to
     the movement.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.forcekind = { days, right (days with all three right),
   best, day, got (that day's answers: picture id -> force id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the light box */
  var WAIT = 2145;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var FORCES = [
    { id: 'gravity', name: 'Gravity' },
    { id: 'friction', name: 'Friction' },
    { id: 'air', name: 'Air resistance' },
    { id: 'water', name: 'Water resistance' }
  ];
  var PICS = [
    { id: 'apple', name: 'A falling apple', force: 'gravity',
      ask: 'An apple comes loose from its branch and drops to the ground.', q: 'Which force pulls it down?',
      says: 'Gravity! It is an invisible pulling force that makes things fall towards Earth when nothing holds them up. A story says a falling apple helped Isaac Newton understand gravity.' },
    { id: 'ball', name: 'A thrown ball', force: 'gravity',
      ask: 'You throw a ball high into the air.', q: 'Which force brings it back down?',
      says: 'Gravity! Once the ball leaves your hand, nothing holds it up, so gravity pulls it back down towards Earth.' },
    { id: 'rain', name: 'Rain', force: 'gravity',
      ask: 'Raindrops fall from a grey cloud.', q: 'Which force pulls them down?',
      says: 'Gravity! Nothing holds the raindrops up, so gravity pulls them down towards Earth.' },
    { id: 'chute', name: 'A parachute', force: 'air',
      ask: 'A toy on a parachute drifts slowly down.', q: 'Which force slows it down?',
      says: 'Air resistance! The big parachute has a large surface area, so there is a lot of air resistance on it, pushing the opposite way to its movement. Air resistance is the kind of friction that comes from the air.' },
    { id: 'bike', name: 'A bike ride', force: 'air',
      ask: 'You ride your bike fast along a path on a still day.', q: 'Which force pushes back on your body?',
      says: 'Air resistance! It acts between the air and you, in the opposite direction to the way you are moving. Air resistance is the kind of friction that comes from the air.' },
    { id: 'paper', name: 'Two pieces of paper', force: 'air',
      ask: 'You drop a flat sheet of paper and a scrunched-up ball of paper. The flat sheet floats down slowly.', q: 'Which force slows the flat sheet so much more?',
      says: 'Air resistance! The flat sheet has a much bigger surface area, so there is more air resistance on it. Air resistance is the kind of friction that comes from the air.' },
    { id: 'swim', name: 'A swimmer', force: 'water',
      ask: 'A swimmer pushes forward through the water.', q: 'Which force slows the swimmer down?',
      says: 'Water resistance! It acts between the water and the surface of the swimmer, the opposite way to the movement. Water resistance is the kind of friction that comes from water.' },
    { id: 'boat', name: 'A sailing boat', force: 'water',
      ask: 'A sailing boat moves across a lake.', q: 'Which force pushes back on the part of the boat under the water?',
      says: 'Water resistance! It acts between the water and the surface of the boat, the opposite way to its movement. Water resistance is the kind of friction that comes from water.' },
    { id: 'pool', name: 'Running in a pool', force: 'water',
      ask: 'You try to run across the shallow end of a swimming pool. It is much harder than running on land.', q: 'Which force makes it so hard?',
      says: 'Water resistance! As you push through the water, it pushes back on your body, the opposite way to your movement. Water resistance is the kind of friction that comes from water.' },
    { id: 'brake', name: 'Bike brakes', force: 'friction',
      ask: 'You squeeze your bike brakes, and the brake pads press on the wheel.', q: 'Which force slows the wheel down?',
      says: 'Friction! It acts between the pads and the wheel, the opposite way to its movement. Friction is very useful for brakes.' },
    { id: 'hands', name: 'Rubbing hands', force: 'friction',
      ask: 'On a cold day, you rub your hands together fast.', q: 'Which force makes them feel warm?',
      says: 'Friction! It acts between your hands as they rub, and friction makes heat.' },
    { id: 'ice', name: 'An icy path', force: 'friction',
      ask: 'On an icy path your shoes slip, but on a rough path they grip.', q: 'Which force is much smaller on the smooth ice?',
      says: 'Friction! Smooth surfaces have less friction than rough ones, so on ice there is less grip and feet slip.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'moon', q: 'Why could astronauts jump higher on the Moon than on Earth?',
      opts: ['The Moon\u2019s gravity is weaker than Earth\u2019s', 'There is no gravity at all on the Moon', 'Their space boots were extra springy'], right: 0,
      why: 'The Moon has less mass than Earth, so its gravitational pull is weaker. There is still gravity on the Moon.' },
    { id: 'pull', q: 'Do all objects have a gravitational pull?',
      opts: ['Yes, and bigger objects pull more strongly', 'No, only planets and moons have one', 'No, only things made of heavy metal have one'], right: 0,
      why: 'All objects have a gravitational pull. Big objects pull more strongly than small ones.' },
    { id: 'helpful', q: 'Is friction always unhelpful?',
      opts: ['No, brakes use it to stop a bike', 'Yes, it only ever gets in the way', 'Yes, unless the weather is very cold'], right: 0,
      why: 'Friction is not always unhelpful. Brakes use friction to slow down and stop.' },
    { id: 'dir', q: 'Which way does air resistance push on a moving thing?',
      opts: ['The opposite way to its movement', 'The very same way that it is moving', 'Only ever straight upwards'], right: 0,
      why: 'Air resistance acts in the opposite direction to a thing\u2019s movement, whichever way it moves.' },
    { id: 'plane', q: 'Why are aeroplanes long and thin?',
      opts: ['To keep the air resistance on them low', 'To make the air resistance on them bigger', 'So that gravity pulls on them harder'], right: 0,
      why: 'A long, thin shape keeps air resistance low.' },
    { id: 'landing', q: 'When does an aeroplane need lots of air resistance?',
      opts: ['When it is coming in to land', 'When it is taking off', 'When it is waiting at the gate'], right: 0,
      why: 'Engineers want lots of air resistance to slow an aeroplane as it lands, and as little as possible as it takes off.' },
    { id: 'sub', q: 'Which of these has water resistance acting on it?',
      opts: ['A submarine moving through the sea', 'A helicopter flying through the sky', 'Car tyres rolling along a road'], right: 0,
      why: 'Water resistance acts on things moving through water, like a submarine. A flying helicopter has air resistance on it, and tyres on a road have friction.' },
    { id: 'runners', q: 'Why do some runners train with a small parachute behind them?',
      opts: ['It adds air resistance, so they work harder', 'It stops them from falling over', 'It pulls them along a bit faster'], right: 0,
      why: 'The parachute adds air resistance, so the runners have to work harder.' }
  ];

  GG.FORCEKIND_FACTS = [
    'Gravity is an invisible pulling force that makes things fall towards Earth when nothing holds them up.',
    'All objects have a gravitational pull, and big objects pull more strongly than small ones. The Moon\u2019s pull is weaker than Earth\u2019s, so astronauts there could jump higher.',
    'Friction is the force between two surfaces that are moving, or trying to move, across each other. It always acts in the opposite direction to the movement.',
    'Rough surfaces make more friction than smooth ones, which is why feet slip on ice. Friction also makes heat.',
    'Friction is not always a nuisance: brakes use it to slow and stop a bike.',
    'Air resistance and water resistance are kinds of friction. They act between the air or water and the surface of a moving thing, the opposite way to its movement.',
    'The bigger the surface area of a moving thing, the more air resistance or water resistance there is on it. Aeroplanes are long and thin to keep air resistance low.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function picOf(id) { for (var i = 0; i < PICS.length; i++) if (PICS[i].id === id) return PICS[i]; return null; }
  function forceOf(id) { for (var i = 0; i < FORCES.length; i++) if (FORCES[i].id === id) return FORCES[i]; return FORCES[0]; }
  /* today's three: never all the same force */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('forcekind-order', PICS.length) : PICS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = PICS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.force === T.force; })) continue;
      out.push(T);
    }
    return out;
  }

  var GROUND = 330;
  function sky(c) {
    var g = c.createLinearGradient(0, 0, 0, GROUND); g.addColorStop(0, '#9fd4f0'); g.addColorStop(1, '#dff2fb');
    c.fillStyle = g; c.fillRect(0, 0, CW, GROUND);
    c.fillStyle = '#7cc05a'; c.fillRect(0, GROUND, CW, CH - GROUND);
    c.fillStyle = '#6aae4a'; c.fillRect(0, GROUND, CW, 4);
  }
  function label(c, text, x, y, col) {
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(text).width + 14;
    x = clamp(x, w / 2 + 4, CW - w / 2 - 4);
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = col || '#5a3a10'; c.fillText(text, x, y);
  }
  /* the force: a thick yellow arrow from a to b, grown as far as f, with its name */
  function arrow(c, a, b, f, name, lx, ly) {
    if (f <= 0) return;
    var x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f, ang = Math.atan2(b[1] - a[1], b[0] - a[0]), k;
    for (k = 0; k < 2; k++) {
      c.strokeStyle = k ? '#ffcf3a' : '#5a3a10'; c.lineWidth = k ? 6 : 10; c.lineCap = 'round';
      c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(x - Math.cos(ang) * 8, y - Math.sin(ang) * 8); c.stroke();
      c.fillStyle = k ? '#ffcf3a' : '#5a3a10'; var s = k ? 15 : 19;
      c.beginPath(); c.moveTo(x + Math.cos(ang) * (k ? 0 : 3), y + Math.sin(ang) * (k ? 0 : 3));
      c.lineTo(x + Math.cos(ang + 2.6) * s, y + Math.sin(ang + 2.6) * s); c.lineTo(x + Math.cos(ang - 2.6) * s, y + Math.sin(ang - 2.6) * s); c.closePath(); c.fill();
    }
    c.lineCap = 'butt';
    if (f > 0.6 && name) label(c, name, lx, ly);
  }
  /* the way it moves: a thin dashed white arrow */
  function moving(c, a, b, f) {
    if (f <= 0) return;
    var x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f, ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 3; c.setLineDash([8, 6]);
    c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(x, y); c.stroke(); c.setLineDash([]);
    c.fillStyle = 'rgba(255,255,255,0.95)'; c.beginPath(); c.moveTo(x + Math.cos(ang) * 4, y + Math.sin(ang) * 4);
    c.lineTo(x + Math.cos(ang + 2.6) * 11, y + Math.sin(ang + 2.6) * 11); c.lineTo(x + Math.cos(ang - 2.6) * 11, y + Math.sin(ang - 2.6) * 11); c.closePath(); c.fill();
    if (f > 0.6) {
      c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = 'rgba(40,50,60,0.75)'; c.fillText('moving', (a[0] + b[0]) / 2 + (Math.abs(b[0] - a[0]) < 10 ? 32 : 0), (a[1] + b[1]) / 2 + (Math.abs(b[0] - a[0]) < 10 ? 0 : -14));
    }
  }
  /* a child, standing, from the feet up */
  function child(c, x, y, armUp) {
    c.fillStyle = '#3a4a8a'; c.fillRect(x - 10, y - 40, 8, 40); c.fillRect(x + 2, y - 40, 8, 40);
    c.fillStyle = '#e8584a'; c.fillRect(x - 13, y - 82, 26, 44);
    c.strokeStyle = '#f0c8a0'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 11, y - 76); c.lineTo(x - 22, y - 46); c.stroke();
    c.beginPath(); c.moveTo(x + 11, y - 76); if (armUp) c.lineTo(x + 26, y - 104); else c.lineTo(x + 22, y - 46); c.stroke();
    c.lineCap = 'butt';
    c.fillStyle = '#f0c8a0'; ell(c, x, y - 98, 15, 16);
    c.fillStyle = '#6a4428'; c.beginPath(); c.arc(x, y - 100, 16, Math.PI * 1.05, Math.PI * 1.95); c.fill();
  }
  function wheel(c, x, y, r, ang) {
    var i;
    c.strokeStyle = '#2a2a2a'; c.lineWidth = Math.max(3, r * 0.12); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
    c.strokeStyle = '#9aa0a8'; c.lineWidth = 1.5;
    for (i = 0; i < 8; i++) { var a = ang + i * TAU / 8; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92); c.stroke(); }
    c.fillStyle = '#5a5a5a'; ell(c, x, y, r * 0.1, r * 0.1);
  }

  /* each picture at time f (0 to 1); show: draw the arrows */
  function scene(c, P, f, show, t) {
    var i, x, y, g = show ? ease((f - 0.35) / 0.4) : 0, mv = show ? ease(f / 0.4) : 0;
    if (P.id === 'apple') {
      sky(c);
      c.fillStyle = '#8a5a34'; c.fillRect(150, 170, 32, 162);
      c.fillStyle = '#4f9a3a'; ell(c, 166, 130, 86, 72); ell(c, 100, 170, 52, 44); ell(c, 236, 170, 56, 46);
      c.fillStyle = '#5fae48'; ell(c, 150, 110, 40, 28);
      var pa = Math.min(f / 0.8, 1); y = 186 + 70 * pa * pa; x = 250;
      c.fillStyle = '#d8382a'; ell(c, x, y, 13, 13); c.fillStyle = '#5a3a1a'; c.fillRect(x - 1, y - 18, 3, 7);
      c.fillStyle = '#4f9a3a'; ell(c, x + 6, y - 16, 6, 3, -0.5);
      arrow(c, [x, y + 18], [x, y + 88], g, 'gravity', x + 56, y + 64);
      moving(c, [x + 120, y - 10], [x + 120, y + 40], mv);
    } else if (P.id === 'ball') {
      sky(c);
      child(c, 220, GROUND, f < 0.15);
      var p = Math.min(f / 0.85, 1) * 0.8;
      x = 248 + 160 * p; y = 226 + 80 * p - 4 * 190 * p * (1 - p);
      c.fillStyle = '#3a8ae0'; ell(c, x, y, 14, 14); c.fillStyle = '#ffffff'; ell(c, x - 4, y - 5, 4, 3);
      arrow(c, [x, y + 20], [x, y + 90], g, 'gravity', x + 72, y + 60);
      moving(c, [x - 36, y - 46], [x - 18, y + 4], mv * (p > 0.5 ? 1 : 0));
    } else if (P.id === 'rain') {
      sky(c);
      c.fillStyle = '#6a7484'; ell(c, 170, 80, 90, 38); ell(c, 260, 70, 100, 46); ell(c, 360, 84, 90, 36);
      c.fillStyle = '#7a8494'; ell(c, 250, 56, 70, 30);
      c.fillStyle = '#3a8ae0';
      for (i = 0; i < 12; i++) {
        x = 120 + i * 26; y = 120 + ((f * 420 + i * 61) % 200);
        c.beginPath(); c.moveTo(x, y - 9); c.quadraticCurveTo(x + 5, y + 2, x, y + 5); c.quadraticCurveTo(x - 5, y + 2, x, y - 9); c.fill();
      }
      arrow(c, [460, 150], [460, 250], g, 'gravity', 460, 278);
      moving(c, [520, 150], [520, 220], mv);
    } else if (P.id === 'chute') {
      sky(c);
      x = 300 + 14 * Math.sin(f * 5); y = 80 + 150 * f;
      c.fillStyle = '#e8584a'; c.beginPath(); c.arc(x, y, 70, Math.PI, TAU); c.closePath(); c.fill();
      c.fillStyle = '#ffffff'; for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x, y); c.arc(x, y, 70, Math.PI + (1 + i * 2) * Math.PI / 7, Math.PI + (2 + i * 2) * Math.PI / 7); c.closePath(); c.fill(); }
      c.strokeStyle = '#5a5a5a'; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(x - 68, y); c.lineTo(x, y + 60); c.lineTo(x + 68, y); c.moveTo(x - 24, y); c.lineTo(x, y + 60); c.lineTo(x + 24, y); c.stroke();
      c.fillStyle = '#3a9a5a'; c.fillRect(x - 9, y + 60, 18, 22); c.fillStyle = '#f0c8a0'; ell(c, x, y + 56, 8, 8);
      arrow(c, [x, y - 78], [x, y - 150], g, 'air resistance', x + 100, y - 120);
      moving(c, [x + 110, y - 10], [x + 110, y + 50], mv);
    } else if (P.id === 'bike') {
      sky(c);
      c.fillStyle = '#c8b890'; c.fillRect(0, GROUND, CW, 16);
      x = 90 + 240 * f; y = GROUND;
      var a = f * 14;
      wheel(c, x - 36, y - 28, 28, a); wheel(c, x + 44, y - 28, 28, a);
      c.strokeStyle = '#3a8ae0'; c.lineWidth = 5;
      c.beginPath(); c.moveTo(x - 36, y - 28); c.lineTo(x - 4, y - 70); c.lineTo(x + 34, y - 70); c.lineTo(x + 44, y - 28); c.moveTo(x - 4, y - 70); c.lineTo(x + 6, y - 28); c.lineTo(x - 36, y - 28); c.moveTo(x + 34, y - 70); c.lineTo(x + 30, y - 88); c.stroke();
      c.fillStyle = '#3a4a8a'; c.save(); c.translate(x - 2, y - 76); c.rotate(0.5); c.fillRect(-4, 0, 9, 40); c.restore();
      c.fillStyle = '#e8584a'; c.save(); c.translate(x - 6, y - 76); c.rotate(0.45); c.fillRect(-10, -48, 22, 50); c.restore();
      c.strokeStyle = '#f0c8a0'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 10, y - 114); c.lineTo(x + 30, y - 90); c.stroke(); c.lineCap = 'butt';
      c.fillStyle = '#f0c8a0'; ell(c, x + 22, y - 134, 15, 16);
      c.fillStyle = '#6a4428'; c.beginPath(); c.arc(x + 22, y - 136, 16, Math.PI * 1.05, Math.PI * 1.95); c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 2; for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x - 70 - i * 14, y - 110 + i * 26); c.lineTo(x - 110 - i * 14, y - 110 + i * 26); c.stroke(); }
      arrow(c, [x + 150, y - 120], [x + 58, y - 120], g, 'air resistance', x + 110, y - 156);
      moving(c, [x - 30, y + 30], [x + 50, y + 30], mv);
    } else if (P.id === 'paper') {
      sky(c);
      x = 190 + 26 * Math.sin(f * 7); y = 90 + 130 * f;
      c.save(); c.translate(x, y); c.rotate(0.25 * Math.sin(f * 7));
      c.fillStyle = '#ffffff'; c.fillRect(-46, -5, 92, 10); c.fillStyle = '#c8ccd4'; c.fillRect(-46, 3, 92, 2); c.strokeStyle = '#8a909a'; c.lineWidth = 1.5; c.strokeRect(-46, -5, 92, 10); c.restore();
      var bf = Math.min(1, Math.pow(f / 0.45, 2)); y = 90 + (GROUND - 14 - 90) * bf;
      c.fillStyle = '#8a909a'; ell(c, 420, y, 16, 16); c.fillStyle = '#f4f4f0'; ell(c, 420, y, 14, 14); c.strokeStyle = '#a8acb4'; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(412, y - 6); c.lineTo(420, y + 2); c.lineTo(428, y - 4); c.moveTo(414, y + 6); c.lineTo(424, y + 8); c.stroke();
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(40,50,60,0.8)';
      c.fillText('flat sheet', 190, GROUND + 34); c.fillText('scrunched ball', 420, GROUND + 34);
      var sy = 90 + 130 * f;
      arrow(c, [x, sy - 14], [x, sy - 84], g, 'air resistance', x + 104, sy - 60);
    } else if (P.id === 'swim') {
      c.fillStyle = '#9fd4f0'; c.fillRect(0, 0, CW, 150);
      c.fillStyle = '#4aa8e0'; c.fillRect(0, 150, CW, CH - 150);
      c.fillStyle = '#7cc4ec'; for (i = 0; i < 8; i++) ell(c, (i * 90 + f * 60) % 640 - 20, 152, 30, 4);
      x = 110 + 220 * f; y = 190;
      c.fillStyle = '#3a4a8a'; c.fillRect(x - 70, y - 6, 30, 12);
      c.fillStyle = '#e8584a'; c.fillRect(x - 44, y - 10, 56, 20);
      c.strokeStyle = '#f0c8a0'; c.lineWidth = 7; c.lineCap = 'round';
      var s = Math.sin(t * 6);
      c.beginPath(); c.moveTo(x + 6, y - 6); c.lineTo(x + 34 + 10 * s, y - 20 - 12 * s); c.stroke();
      c.beginPath(); c.moveTo(x - 76, y); c.lineTo(x - 100, y + 6 * s); c.stroke(); c.lineCap = 'butt';
      c.fillStyle = '#f0c8a0'; ell(c, x + 26, y - 2, 13, 12); c.fillStyle = '#f8d040'; c.beginPath(); c.arc(x + 26, y - 4, 13, Math.PI * 1.1, Math.PI * 2.1); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.7)'; ell(c, x - 104, y - 2, 10, 5); ell(c, x + 50, y - 16, 6, 4);
      arrow(c, [x + 150, y + 40], [x + 60, y + 40], g, 'water resistance', x + 110, y + 76);
      moving(c, [x - 60, y + 70], [x + 20, y + 70], mv);
    } else if (P.id === 'boat') {
      c.fillStyle = '#9fd4f0'; c.fillRect(0, 0, CW, 260);
      c.fillStyle = '#3a8ad0'; c.fillRect(0, 260, CW, CH - 260);
      x = 110 + 220 * f; y = 262;
      c.fillStyle = '#7a5030'; c.beginPath(); c.moveTo(x - 80, y - 20); c.lineTo(x + 90, y - 20); c.lineTo(x + 60, y + 22); c.lineTo(x - 70, y + 22); c.closePath(); c.fill();
      c.fillStyle = '#5a3820'; c.fillRect(x - 3, y - 150, 6, 130);
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x + 3, y - 146); c.lineTo(x + 72, y - 30); c.lineTo(x + 3, y - 30); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(x - 3, y - 130); c.lineTo(x - 60, y - 30); c.lineTo(x - 3, y - 30); c.closePath(); c.fill();
      c.fillStyle = 'rgba(58,138,208,0.55)'; c.fillRect(0, 262, CW, 40);
      c.fillStyle = 'rgba(255,255,255,0.75)'; for (i = 0; i < 3; i++) ell(c, x - 96 - i * 26, 262, 14 - i * 3, 3);
      arrow(c, [x + 170, y + 12], [x + 82, y + 12], g, 'water resistance', x + 150, y + 52);
      moving(c, [x - 60, y - 176], [x + 20, y - 176], mv);
    } else if (P.id === 'pool') {
      c.fillStyle = '#e8eef2'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#d0dae2'; for (i = 0; i < 12; i++) c.fillRect(i * 52, 0, 2, 200);
      x = 220 + 80 * f; y = 330;
      child(c, x, y, false);
      c.fillStyle = 'rgba(74,168,224,0.82)'; c.fillRect(0, 252, CW, CH - 252);
      c.fillStyle = 'rgba(255,255,255,0.6)'; ell(c, x + 20, 252, 18, 3); ell(c, x - 22, 252, 14, 3); ell(c, x + 50, 254, 8, 2);
      arrow(c, [x + 140, 284], [x + 28, 284], g, 'water resistance', x + 100, 320);
      moving(c, [x - 40, 210], [x + 40, 210], mv);
    } else if (P.id === 'brake') {
      sky(c);
      var d = 1 - (1 - f) * (1 - f); x = 190 + 150 * d; y = GROUND - 86;
      wheel(c, x, y, 86, d * 1.75);
      c.strokeStyle = '#7a7f88'; c.lineWidth = 7; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y - 112); c.lineTo(x + 50, y - 128); c.stroke();
      c.fillStyle = '#3a3a3a'; c.fillRect(x - 16, y - 98, 10, 20); c.fillRect(x + 10, y - 98, 10, 20);
      c.fillStyle = '#e8584a'; c.fillRect(x - 6, y - 100, 16, 6);
      arrow(c, [x + 116, y - 88], [x + 22, y - 88], g, 'friction', x + 190, y - 88);
      moving(c, [x - 60, GROUND + 30], [x + 20, GROUND + 30], mv);
    } else if (P.id === 'hands') {
      c.fillStyle = '#e8e0f0'; c.fillRect(0, 0, CW, CH);
      var u = 18 * Math.sin(t * 14);
      c.fillStyle = '#f0c8a0';
      c.beginPath(); c.moveTo(296, 330 + u); c.lineTo(296, 120 + u); c.quadraticCurveTo(250, 90 + u, 230, 150 + u); c.lineTo(230, 330 + u); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(304, 330 - u); c.lineTo(304, 120 - u); c.quadraticCurveTo(350, 90 - u, 370, 150 - u); c.lineTo(370, 330 - u); c.closePath(); c.fill();
      c.fillStyle = '#d8a880'; ell(c, 226, 220 + u, 14, 40); ell(c, 374, 220 - u, 14, 40);
      c.fillStyle = '#5a8ad8'; c.fillRect(224, 320 + u, 74, 60); c.fillRect(302, 320 - u, 74, 60);
      var h = show ? ease(f / 0.6) : 0.3;
      c.strokeStyle = 'rgba(232,88,58,' + (0.3 + 0.6 * h) + ')'; c.lineWidth = 3;
      for (i = 0; i < 3; i++) { var hx = 270 + i * 30, hy = 96 - ((t * 30 + i * 14) % 30); c.beginPath(); c.moveTo(hx, hy + 24); c.quadraticCurveTo(hx - 8, hy + 12, hx, hy); c.quadraticCurveTo(hx + 8, hy - 12, hx, hy - 24); c.stroke(); }
      arrow(c, [190, 170], [190, 280], g, 'friction', 110, 300);
      moving(c, [140, 270], [140, 180], mv);
    } else if (P.id === 'ice') {
      sky(c);
      c.fillStyle = '#9a7a58'; c.fillRect(0, GROUND, 130, 30);
      c.fillStyle = '#7a5a3a'; for (i = 0; i < 16; i++) ell(c, 8 + (i * 37) % 120, GROUND + 6 + (i * 13) % 20, 3, 2);
      c.fillStyle = '#cfeefc'; c.fillRect(130, GROUND, CW - 130, 30); c.fillStyle = 'rgba(255,255,255,0.8)'; c.fillRect(150, GROUND + 6, 140, 3); c.fillRect(340, GROUND + 14, 160, 3);
      x = 170 + 250 * ease(f); y = GROUND;
      c.save(); c.translate(x, y); c.rotate(-0.12 * Math.sin(f * 9));
      c.fillStyle = '#7a4a2a'; c.fillRect(-26, -44, 30, 40); c.beginPath(); c.moveTo(-26, -10); c.lineTo(36, -10); c.quadraticCurveTo(44, -2, 36, 0); c.lineTo(-26, 0); c.closePath(); c.fill();
      c.fillStyle = '#3a2a1a'; c.fillRect(-28, -2, 66, 4);
      c.restore();
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(40,50,60,0.8)';
      c.fillText('rough path', 65, GROUND + 50); c.fillText('smooth ice', 380, GROUND + 50);
      arrow(c, [x - 30, y - 24], [x - 62, y - 24], g, 'only a little friction', x - 40, y - 64);
      moving(c, [x - 40, y - 100], [x + 40, y - 100], mv);
    }
    if (!show) { c.fillStyle = '#e09a10'; c.font = '800 54px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 548, 120); }
  }

  /* ------------------------------------------------------------------ */
  var FK = GG.ForceKind = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, forcekind: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    PICS: PICS, FORCES: FORCES, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 70, -1180, 300, 4, true, 2); },
    labelOf: function () { return ['WHICH', 'force finder']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the force finder' : 'Tap to look at today\u2019s force finder';
    },

    /* ---------- in the world ---------- */
    /* a table with a little board on it: a falling ball and a yellow arrow. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 50;
      cv.width = 52 * S; cv.height = 54 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        c.fillStyle = '#8a6440'; c.fillRect(-15, -40, 30, 26);
        c.fillStyle = '#dff2fb'; c.fillRect(-13, -38, 26, 22);
        c.fillStyle = '#7cc05a'; c.fillRect(-13, -20, 26, 4);
        c.fillStyle = '#d8382a'; ell(c, -4, -32, 2.5, 2.5);
        c.fillStyle = '#ffcf3a'; c.fillRect(4.5, -35, 3, 9); c.beginPath(); c.moveTo(2, -27); c.lineTo(10, -27); c.lineTo(6, -21); c.closePath(); c.fill();
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('fk-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var P = v.run || (v.stage === 'guess' ? this.nextPic() : null), t = -1;
      if (!P && v.last) P = picOf(v.last);
      if (!P) P = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === P.id) t = RUN;
      var f = t < 0 ? 0.3 : t / RUN, G = this.got();
      c.save(); scene(c, P, f, t >= 0, now / 1000); c.restore();
      if (t >= RUN) {
        var ok = G[P.id] === P.force;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(380, 42, 210, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 17px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(forceOf(P.force).name + (ok ? '  \u2713' : '  \u2717'), 485, 59, 200);
      }
      /* the three pictures along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === P ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 10 : ox, 19, dn ? 160 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.force; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(FK, {
    key: 'forcekind', pre: 'fk', per: PER_DAY, order: order, qs: QS, facts: GG.FORCEKIND_FACTS, next: 'nextPic',
    right: function (P) { return P.force; },
    choices: function () { return FORCES.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, P) {
      return (n === 1 ? 'Forces are pushes and pulls. Gravity pulls things down. Friction acts where two surfaces rub, and air resistance and water resistance are the kinds of friction from air and water. Pick the best name each time. ' : '') +
        'Picture ' + n + ' of 3: ' + P.ask + ' ' + P.q;
    },
    run: 'Watch the force\u2026', more: 'And a question about forces:',
    rest: 'Those were today\u2019s three pictures. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three pictures for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the force finder: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(FK, { key: 'forcekind', pre: 'fk', hint: 'Near here there is a force finder. Which force is at work in each picture?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
